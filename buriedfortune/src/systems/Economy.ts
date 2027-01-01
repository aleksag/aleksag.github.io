import type { AccessoryId, Category, FoundItem, LocationDef, Profile } from '../core/types';
import { clamp, lerp } from '../core/rng';
import { BALANCE as B } from '../data/balance';
import { ACCESSORIES, DETECTORS, DIGGERS, BASE_CAPACITY, detectorById, diggerById } from '../data/equipment';
import { SITES } from '../data/locations';
import { GOLD_PER_GRAM, PANS, panById } from '../data/panning';
import { CATEGORIES, MUSEUM_SETS, treasureById } from '../data/treasures';

type Rand = () => number;
const CATS = Object.keys(CATEGORIES) as Category[];

export const has = (p: Profile, id: AccessoryId) => p.accessories.includes(id);
export const capacity = (p: Profile) => (has(p, 'backpack2') ? 20 : has(p, 'backpack1') ? 12 : BASE_CAPACITY);
export const slotsUsed = (items: readonly FoundItem[]) => items.reduce((a, i) => a + treasureById(i.defId).slots, 0);

// --- Valuation -------------------------------------------------------------
export const marketRate = (p: Profile, c: Category) => p.market[c][p.market[c].length - 1];

/** What the object is really worth today. Only shown to the player once appraised. */
export function trueValue(p: Profile, item: FoundItem): number {
  const def = treasureById(item.defId);
  return Math.max(1, Math.round(item.baseValue * (0.3 + 0.7 * item.condition) * marketRate(p, def.category)));
}

export function estimate(p: Profile, item: FoundItem): [number, number] {
  const v = trueValue(p, item);
  if (item.appraised) return [v, v];
  const centre = v * lerp(0.75, 1.2, item.estimateSeed);
  const nice = (n: number) => { const step = n > 1000 ? 100 : n > 200 ? 10 : n > 40 ? 5 : 1; return Math.max(1, Math.round(n / step) * step); };
  return [nice(centre * 0.7), nice(centre * 1.35)];
}

export function pawnOffer(p: Profile, item: FoundItem): number {
  if (item.appraised) return Math.max(1, Math.round(trueValue(p, item) * B.pawnRate));
  const [lo, hi] = estimate(p, item);
  return Math.max(1, Math.round(((lo + hi) / 2) * B.pawnUnappraisedRate));
}

export const appraisalFee = (p: Profile, item: FoundItem) => Math.max(B.appraisalFeeMin, Math.round(estimate(p, item)[1] * B.appraisalFeeRate));
export const restoreCost = (p: Profile, item: FoundItem) => Math.max(B.restoreCostMin, Math.round(estimate(p, item)[1] * B.restoreCostRate));

// --- Money -----------------------------------------------------------------
export function transact(p: Profile, label: string, amount: number) {
  p.money = Math.max(0, p.money + amount);
  if (amount > 0) p.stats.earned += amount; else p.stats.spent -= amount;
  p.ledger.unshift({ day: p.day, label, amount });
  if (p.ledger.length > 60) p.ledger.length = 60;
}

/** River gold is weighed, not appraised: the price is the day's gold price and nothing else. */
export const dustOffer = (p: Profile) => Math.round(p.dust * GOLD_PER_GRAM * marketRate(p, 'gold') * B.pawnRate);
export function sellDust(p: Profile): number {
  const price = dustOffer(p);
  if (price <= 0) return 0;
  transact(p, `Sold ${p.dust.toFixed(1)} g of gold dust`, price); p.dust = 0;
  return price;
}

const take = (p: Profile, uid: string) => {
  const i = p.stash.findIndex((s) => s.uid === uid && !treasureById(s.defId).story);
  return i < 0 ? null : p.stash.splice(i, 1)[0];
};

export function sell(p: Profile, uid: string): number {
  const item = take(p, uid);
  if (!item) return 0;
  const price = pawnOffer(p, item);
  transact(p, `Sold ${treasureById(item.defId).name}`, price);
  return price;
}

export function sellAll(p: Profile, filter: (i: FoundItem) => boolean): number {
  const items = p.stash.filter((i) => filter(i) && !treasureById(i.defId).story);
  const total = items.reduce((a, i) => a + pawnOffer(p, i), 0);
  p.stash = p.stash.filter((i) => !items.includes(i));
  if (items.length) transact(p, `Sold ${items.length} item${items.length > 1 ? 's' : ''}`, total);
  return total;
}

export function appraise(p: Profile, uid: string): boolean {
  const item = p.stash.find((i) => i.uid === uid);
  if (!item || item.appraised) return false;
  const fee = appraisalFee(p, item);
  if (p.money < fee) return false;
  transact(p, `Appraised ${treasureById(item.defId).name}`, -fee);
  item.appraised = true;
  return true;
}

/** Restoring is a gamble without the kit: bare hands and vinegar can ruin an antique. */
export function restore(p: Profile, uid: string, rand: Rand = Math.random): number | null {
  const item = p.stash.find((i) => i.uid === uid);
  if (!item || item.restored) return null;
  const cost = restoreCost(p, item);
  if (p.money < cost) return null;
  transact(p, `Restored ${treasureById(item.defId).name}`, -cost);
  const before = item.condition;
  item.condition = clamp(before + (has(p, 'cleaningKit') ? lerp(0.16, 0.32, rand()) : lerp(-0.14, 0.24, rand())), 0.1, 1);
  item.restored = true;
  return item.condition - before;
}

export const canAuction = (item: FoundItem) => item.appraised && ['rare', 'legendary'].includes(treasureById(item.defId).rarity);
export function consign(p: Profile, uid: string): boolean {
  const found = p.stash.find((i) => i.uid === uid);
  if (!found || !canAuction(found) || treasureById(found.defId).story) return false;
  take(p, uid);
  p.auctions.push({ item: found, reserve: trueValue(p, found), settlesOn: p.day + 1 });
  return true;
}

export function donate(p: Profile, uid: string): boolean {
  const item = p.stash.find((i) => i.uid === uid);
  if (!item || treasureById(item.defId).story || p.museum.includes(item.defId)) return false;
  take(p, uid);
  p.museum.push(item.defId);
  return true;
}
export function claimSets(p: Profile) {
  const done = MUSEUM_SETS.filter((s) => !p.setsClaimed.includes(s.id) && s.items.every((i) => p.museum.includes(i)));
  for (const s of done) { p.setsClaimed.push(s.id); transact(p, `Museum grant: ${s.name}`, s.reward); }
  return done;
}

// --- Shops -----------------------------------------------------------------
export function buyDetector(p: Profile, id: string): boolean {
  const d = detectorById(id);
  if (p.ownedDetectors.includes(id) || p.money < d.price) return false;
  transact(p, `Bought ${d.name}`, -d.price); p.ownedDetectors.push(id); p.detector = id; return true;
}
export function buyDigger(p: Profile, id: string): boolean {
  const d = diggerById(id);
  if (p.ownedDiggers.includes(id) || p.money < d.price) return false;
  transact(p, `Bought ${d.name}`, -d.price); p.ownedDiggers.push(id); p.digger = id; return true;
}
export function buyPan(p: Profile, id: string): boolean {
  const d = panById(id);
  if (p.ownedPans.includes(id) || p.money < d.price) return false;
  transact(p, `Bought ${d.name}`, -d.price); p.ownedPans.push(id); p.pan = id; return true;
}
export function buyAccessory(p: Profile, id: AccessoryId): boolean {
  const a = ACCESSORIES.find((x) => x.id === id)!;
  if (has(p, id) || p.money < a.price || (a.requires && !has(p, a.requires))) return false;
  transact(p, `Bought ${a.name}`, -a.price); p.accessories.push(id); return true;
}
export function buyPermit(p: Profile, loc: LocationDef): boolean {
  if (p.permits.includes(loc.id) || p.money < loc.permit) return false;
  transact(p, `${loc.theme.river ? 'Claim' : 'Permit'}: ${loc.name}`, -loc.permit); p.permits.push(loc.id); return true;
}
export const upkeep = (p: Profile) => detectorById(p.detector).upkeep + diggerById(p.digger).upkeep;

export function netWorth(p: Profile): number {
  const gear = [...DETECTORS.filter((d) => p.ownedDetectors.includes(d.id)), ...DIGGERS.filter((d) => p.ownedDiggers.includes(d.id)), ...ACCESSORIES.filter((a) => has(p, a.id)), ...PANS.filter((d) => p.ownedPans.includes(d.id))]
    .reduce((a, d) => a + d.price * 0.5, 0);
  const land = SITES.filter((l) => p.permits.includes(l.id)).reduce((a, l) => a + l.permit, 0);
  const goods = dustOffer(p) + p.stash.reduce((a, i) => a + pawnOffer(p, i), 0) + p.auctions.reduce((a, l) => a + l.reserve, 0);
  return Math.round(p.money + gear + land + goods);
}

// --- The passage of time -----------------------------------------------------
const NEWS: { cat: Category; push: number; text: string }[] = [
  { cat: 'gold', push: 0.34, text: 'Two banks close. Gold buyers are paying more.' },
  { cat: 'gold', push: -0.26, text: 'New mine opens overseas. Gold prices fall.' },
  { cat: 'coins', push: 0.32, text: 'Coin fair in town this week. Collectors are buying.' },
  { cat: 'coins', push: -0.24, text: 'Forged coins found at auction. Buyers hold back.' },
  { cat: 'jewelry', push: 0.32, text: 'Wedding season begins. Jewelry prices rise.' },
  { cat: 'jewelry', push: -0.24, text: 'Jewellers report a slow month. Prices drop.' },
  { cat: 'relics', push: 0.36, text: 'Record crowds at the Roman exhibition. Relics in demand.' },
  { cat: 'relics', push: -0.26, text: 'Museums cut their budgets. Relic prices fall.' },
  { cat: 'curios', push: 0.4, text: 'Antique fair doubles in size. Curios sell well.' },
  { cat: 'junk', push: 0.6, text: 'Steelworks short of scrap. Prices up.' },
];

export interface DayReport { sales: { item: FoundItem; price: number; fee: number }[] }

export function advanceDay(p: Profile, rand: Rand = Math.random): DayReport {
  p.day += 1;
  const news = rand() < 0.55 ? NEWS[Math.floor(rand() * NEWS.length)] : null;
  p.headline = news?.text ?? 'Little change at the market today.';
  for (const c of CATS) {
    const last = marketRate(p, c);
    const next = last + (1 - last) * 0.22 + (rand() - 0.5) * 0.2 + (news?.cat === c ? news.push : 0);
    p.market[c].push(Math.round(clamp(next, B.marketMin, B.marketMax) * 100) / 100);
    if (p.market[c].length > B.marketHistory) p.market[c].shift();
  }
  const sales: DayReport['sales'] = [];
  p.auctions = p.auctions.filter((lot) => {
    if (lot.settlesOn > p.day) return true;
    // Two rolls: usually near the estimate, now and then a bidding war.
    const roll = Math.pow(rand(), 1.35);
    const price = Math.round(lot.reserve * lerp(B.auctionRange[0], B.auctionRange[1], roll));
    const fee = Math.round(price * B.auctionFeeRate);
    transact(p, `Auction: ${treasureById(lot.item.defId).name}`, price - fee);
    sales.push({ item: lot.item, price, fee });
    return false;
  });
  return { sales };
}
