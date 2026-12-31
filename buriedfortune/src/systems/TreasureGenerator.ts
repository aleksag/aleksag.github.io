import type { FoundItem, LocationDef, LootTag, Rarity, TreasureDef } from '../core/types';
import { Rng, clamp } from '../core/rng';
import { METALS, TREASURES, treasureById } from '../data/treasures';
import type { TerrainData } from '../world/TerrainData';

/** A buried object: an item plus where it lies and how it confuses detectors. */
export interface Buried {
  item: FoundItem;
  def: TreasureDef;
  x: number; y: number;
  /** -1..1, direction in which cheap detectors misplace this signal. */
  bias: number;
  collected: boolean;
}
export interface HotRock { x: number; y: number; size: number; bias: number; seed: number }
export interface HotSpot { x: number; half: number }
export interface Deposit { buried: Buried[]; hotRocks: HotRock[]; hotSpots: HotSpot[] }

export const TRUCK_X = 4.2;
const FIRST_X = 10;

export function rollRarity(loc: LocationDef, rng: Rng, rich: boolean): Rarity {
  const boost: Record<Rarity, number> = rich
    ? { junk: 0.65, common: 0.95, uncommon: 1.3, rare: 1.8, legendary: 2.2 }
    : { junk: 1.15, common: 1.05, uncommon: 0.9, rare: 0.6, legendary: 0.45 };
  return rng.weighted((Object.keys(loc.rarity) as Rarity[]).map((r) => [r, loc.rarity[r] * boost[r]] as const));
}

export function pickDef(loc: LocationDef, rarity: Rarity, rng: Rng): TreasureDef {
  const weights = TREASURES.filter((d) => d.rarity === rarity).map((d) => {
    const fit = d.tags.reduce((a, t) => Math.max(a, loc.tags[t as LootTag] ?? 0), 0);
    return [d, fit * (d.weightFactor ?? 1)] as const;
  }).filter((e) => e[1] > 0);
  return weights.length ? rng.weighted(weights) : pickDef(loc, 'common', rng);
}

let uidCounter = 0;
export function makeItem(def: TreasureDef, loc: LocationDef, rng: Rng, day: number): FoundItem {
  const wear = loc.corrosion * METALS[def.metal].corrodes * rng.range(0.4, 1.3) + rng.range(0, 0.18);
  return {
    uid: `${day}-${(uidCounter++).toString(36)}-${Math.floor(rng.next() * 1e6).toString(36)}`,
    defId: def.id,
    condition: clamp(1 - wear, 0.22, 1),
    baseValue: Math.round(rng.range(def.value[0], def.value[1]) * (def.rarity === 'junk' ? 1 : loc.provenance)),
    estimateSeed: rng.next(),
    appraised: def.rarity === 'junk',
    restored: false,
    foundAt: loc.id,
    day,
  };
}

export function generateDeposit(loc: LocationDef, terrain: TerrainData, seed: number, day: number, tutorial = false): Deposit {
  const rng = new Rng(seed);
  const W = terrain.width;
  const hotSpots: HotSpot[] = [];
  const spots = rng.int(2, 4);
  for (let i = 0; i < spots; i++) {
    const seg = (W - 26) / spots;
    hotSpots.push({ x: 20 + seg * (i + rng.range(0.15, 0.85)), half: rng.range(3, 5.5) });
  }
  const buried: Buried[] = [];
  const free = (x: number, y: number, r: number) => buried.every((b) => Math.hypot(b.x - x, b.y - y) > b.def.size + r + 0.35);
  const place = (def: TreasureDef, x: number, depth: number, bias = rng.range(-1, 1)) => {
    x = clamp(x, FIRST_X, W - 3);
    const y = terrain.originalAt(x) - Math.max(depth, def.size + 0.08);
    if (!free(x, y, def.size)) return false;
    buried.push({ item: makeItem(def, loc, rng, day), def, x, y, bias, collected: false });
    return true;
  };
  const depthOf = (d: TreasureDef) => rng.range(d.depth[0], d.depth[1]) * loc.depthScale;

  if (tutorial) {
    // The first two finds teach the loop: one shallow and forgiving, one that pays for an upgrade.
    place(treasureById('silvercoin'), 15.5, 0.55, 0.25);
    place(treasureById('wristwatch'), 24, 0.75, -0.4);
  }

  const count = Math.round((W / 10) * loc.density * rng.range(0.9, 1.12));
  for (let i = 0; i < count; i++) {
    const rich = rng.chance(0.5);
    for (let attempt = 0; attempt < 6; attempt++) {
      const spot = rng.pick(hotSpots);
      const x = rich ? spot.x + rng.range(-1, 1) * spot.half : rng.range(FIRST_X + (tutorial ? 18 : 0), W - 3);
      const def = pickDef(loc, rollRarity(loc, rng, rich), rng);
      if (!place(def, x, depthOf(def))) continue;
      if (def.rarity === 'legendary') {
        // Legends leave a trail: shallow period clues scattered around the spot.
        const clue = pickDef(loc, 'uncommon', rng);
        for (let c = 0; c < 3; c++) place(c ? pickDef(loc, 'common', rng) : clue, x + rng.range(-2.6, 2.6), rng.range(0.4, 1.4));
      }
      break;
    }
  }

  const hotRocks: HotRock[] = [];
  const rocks = Math.round((W / 10) * loc.mineralization * 1.9);
  for (let i = 0; i < rocks; i++) {
    const x = rng.range(FIRST_X + 2, W - 3);
    if (tutorial && x < 30) continue;
    hotRocks.push({ x, y: terrain.originalAt(x) - rng.range(0.3, 1.4), size: rng.range(0.12, 0.3), bias: rng.range(-1, 1), seed: rng.next() * 100 });
  }
  return { buried, hotRocks, hotSpots };
}
