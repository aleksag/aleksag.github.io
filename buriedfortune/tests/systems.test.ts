import { describe, expect, test } from 'vitest';
import { newProfile, SaveManager } from '../src/core/profile';
import { Rng } from '../src/core/rng';
import type { FoundItem } from '../src/core/types';
import { DETECTORS, DIGGERS } from '../src/data/equipment';
import { LOCATIONS, SITES, locationById } from '../src/data/locations';
import { MUSEUM_SETS, TREASURES, treasureById } from '../src/data/treasures';
import { response, sense } from '../src/systems/Detection';
import * as eco from '../src/systems/Economy';
import { digStroke, dropUndermined, exposure } from '../src/systems/Excavation';
import { Player } from '../src/systems/Player';
import { generateDeposit, type Buried } from '../src/systems/TreasureGenerator';
import { TerrainData } from '../src/world/TerrainData';

const park = locationById('park');
const item = (defId: string, o: Partial<FoundItem> = {}): FoundItem => ({ uid: Math.random().toString(36), defId, condition: 1, baseValue: 1000, estimateSeed: 0.5, appraised: true, restored: false, foundAt: 'park', day: 1, ...o });
const buriedAt = (defId: string, x: number, y: number): Buried => ({ item: item(defId), def: treasureById(defId), x, y, bias: 0.5, collected: false });
const ctx = (tier: number, o = {}) => ({ detector: DETECTORS[tier - 1], mineralization: 0, discriminate: false, mineralScanner: false, time: 1, ...o });

describe('detection', () => {
  test('signal rises as the coil approaches and fades with depth', () => {
    const at = (dx: number, depth: number, t = 0) => response(10 + dx, 0, 10, -depth, 0.15, 47, 0, DETECTORS[t], 0);
    expect(at(0, 0.6)).toBeGreaterThan(at(0.5, 0.6)); expect(at(0.5, 0.6)).toBeGreaterThan(at(1.2, 0.6));
    expect(at(0, 0.4)).toBeGreaterThan(at(0, 1.2)); expect(at(0, 2.5)).toBe(0); expect(at(0, 2.5, 3)).toBeGreaterThan(0.3);
  });
  test('discrimination silences iron, including valuable iron', () => {
    const sword = [buriedAt('kingsword', 10, -1)];
    expect(sense(10, 0, sword, [], ctx(4)).strength).toBeGreaterThan(0.4);
    const r = sense(10, 0, sword, [], ctx(4, { discriminate: true })); expect(r.strength).toBe(0); expect(r.rejected).toBe(true);
  });
  test('mineralised soil hurts a cheap detector more than a good one', () => {
    const loss = (t: number) => response(10, 0, 10, -1, 0.15, 47, 0, DETECTORS[t], 0.9) / response(10, 0, 10, -1, 0.15, 47, 0, DETECTORS[t], 0);
    expect(loss(0)).toBeLessThan(loss(3));
  });
  test('target ID separates gold from silver on a digital detector', () => {
    const id = (d: string) => sense(10, 0, [buriedAt(d, 10, -0.6)], [], ctx(3)).id!;
    expect(id('silvercoin') - id('goldring')).toBeGreaterThan(20); expect(sense(10, 0, [buriedAt('goldring', 10, -0.6)], [], ctx(1)).id).toBeNull();
  });
});

describe('excavation', () => {
  const dig = (t: TerrainData, x: number, n: number, tier: number, b: Buried[] = []) => { for (let i = 0; i < n; i++) { digStroke(t, b, x, DIGGERS[tier - 1], () => 0.5); for (let k = 0; k < 5; k++) t.settle(4); } };
  test('digging lowers the ground, only locally, and uncovers what lies there', () => {
    const t = new TerrainData(park, 1), b = buriedAt('silvercoin', 20, t.originalAt(20) - 0.7);
    expect(exposure(t, b)).toBe(0); dig(t, 20, 12, 1, [b]); expect(exposure(t, b)).toBeGreaterThan(0.42);
    expect(t.depthAt(24)).toBeCloseTo(0, 5);
  });
  test('digging beside a target does not reveal it', () => {
    const t = new TerrainData(park, 1), b = buriedAt('silvercoin', 20, t.originalAt(20) - 1); dig(t, 22, 14, 2, [b]); expect(exposure(t, b)).toBe(0);
  });
  test('tools slow to a crawl past their practical depth', () => {
    const t = new TerrainData(park, 1); dig(t, 20, 60, 1); expect(t.depthAt(20)).toBeGreaterThan(1.2); expect(t.depthAt(20)).toBeLessThan(1.9);
  });
  test('sand slumps into a much wider hole than soil', () => {
    const width = (id: string) => { const t = new TerrainData(locationById(id), 1); dig(t, 50, 14, 3); return Array.from(t.h).filter((h, i) => t.h0[i] - h > 0.1).length; };
    expect(width('beach')).toBeGreaterThan(width('estate') * 1.3);
  });
  test('rocks stop digging until broken', () => {
    const t = new TerrainData(park, 1), y = t.originalAt(20) - 0.6;
    t.obstacles.push({ kind: 'rock', x: 20, y, rx: 0.6, ry: 0.4, hp: 6, maxHp: 6, alive: true, seed: 1 });
    dig(t, 20, 8, 1); expect(t.heightAt(20)).toBeGreaterThanOrEqual(y + 0.35); dig(t, 20, 30, 3); expect(t.obstacles[0].alive).toBe(false); expect(t.heightAt(20)).toBeLessThan(y);
  });
  test('the trowel never damages a find; the auger does', () => {
    const run = (tier: number) => { const t = new TerrainData(park, 1), b = buriedAt('helmet', 20, t.originalAt(20) - 0.6); dig(t, 20, 14, tier, [b]); return b.item.condition; };
    expect(run(1)).toBe(1); expect(run(5)).toBeLessThan(0.9);
  });
  test('undermined finds fall to the floor', () => { const t = new TerrainData(park, 1), b = buriedAt('silvercoin', 20, t.originalAt(20) - 0.3); dig(t, 20, 12, 2); dropUndermined(t, [b], 5); expect(b.y).toBeCloseTo(t.heightAt(20) + b.def.size * 0.75, 3); });
  test('the player can always climb out of the deepest pit', () => {
    for (const id of ['park', 'desert', 'goldcreek']) {
      const t = new TerrainData(locationById(id), 1); dig(t, 40, 260, 6); const p = new Player(40, t); expect(t.depthAt(40)).toBeGreaterThan(4);
      for (let i = 0; i < 60 * 14; i++) p.update(1 / 60, 1, 1, 1.9);
      expect(p.x, id).toBeGreaterThan(46);
    }
  });
});

describe('treasure generation', () => {
  test('is reproducible from a seed and always buried', () => {
    for (const loc of LOCATIONS) {
      const gen = (s: number) => { const t = new TerrainData(loc, s); return { t, d: generateDeposit(loc, t, s, 1) }; };
      const a = gen(77), b = gen(77), key = (g: typeof a) => g.d.buried.map((x) => `${x.def.id}${x.x.toFixed(3)}`).join();
      expect(key(a)).toBe(key(b)); expect(key(gen(78))).not.toBe(key(a)); expect(a.d.buried.length).toBeGreaterThan(20);
      for (const x of a.d.buried) { expect(exposure(a.t, x)).toBe(0); expect(x.x).toBeLessThan(a.t.width); }
    }
  });
  test('pricier land holds more valuable ground', () => {
    const avg = (id: string) => { let v = 0; for (let s = 1; s <= 60; s++) { const l = locationById(id); v += generateDeposit(l, new TerrainData(l, s), s, 1).buried.reduce((a, b) => a + b.item.baseValue, 0); } return v; };
    const order = LOCATIONS.map((l) => avg(l.id)); expect(order[9]).toBeGreaterThan(order[5]); expect(order[5]).toBeGreaterThan(order[1]); expect(order[1]).toBeGreaterThan(order[0]);
  });
  test('the first expedition always holds the two tutorial finds', () => {
    for (let s = 1; s < 40; s++) { const ids = generateDeposit(park, new TerrainData(park, s), s, 1, true).buried.slice(0, 2).map((b) => b.def.id); expect(ids).toEqual(['silvercoin', 'wristwatch']); }
  });
});

describe('economy', () => {
  test('sell, buy and upgrade', () => {
    const p = newProfile(1), it = item('goldring'); p.stash.push(it);
    expect(eco.buyDetector(p, 'd2')).toBe(false); const paid = eco.sell(p, it.uid); expect(paid).toBe(820); expect(p.stash).toHaveLength(0); expect(eco.sell(p, it.uid)).toBe(0);
    expect(eco.buyDetector(p, 'd2')).toBe(true); expect(p.detector).toBe('d2'); expect(p.money).toBe(40 + 820 - 240); expect(eco.buyDetector(p, 'd2')).toBe(false);
  });
  test('auction pays out once, within range', () => {
    const p = newProfile(1), it = item('goldring'); p.stash.push(it); expect(eco.consign(p, it.uid)).toBe(true);
    const rng = new Rng(4), r = eco.advanceDay(p, () => rng.next()); expect(r.sales).toHaveLength(1); expect(r.sales[0].price).toBeGreaterThanOrEqual(700); expect(r.sales[0].price).toBeLessThanOrEqual(1750); expect(eco.advanceDay(p).sales).toHaveLength(0);
  });
  test('markets stay in bounds over a long game', () => { const p = newProfile(1), rng = new Rng(9); for (let i = 0; i < 400; i++) eco.advanceDay(p, () => rng.next()); for (const h of Object.values(p.market)) { expect(h.length).toBeLessThanOrEqual(14); for (const v of h) { expect(v).toBeGreaterThanOrEqual(0.6); expect(v).toBeLessThanOrEqual(1.7); } } });
  test('museum sets reference real items and pay once', () => {
    for (const s of MUSEUM_SETS) s.items.forEach(treasureById);
    const p = newProfile(1); for (const id of MUSEUM_SETS[0].items) { const i = item(id); p.stash.push(i); eco.donate(p, i.uid); }
    expect(eco.claimSets(p)).toHaveLength(1); expect(eco.claimSets(p)).toHaveLength(0); expect(p.money).toBe(540);
  });
  test('a broke player can always keep playing', () => { const p = newProfile(1); p.money = 0; expect(park.fee).toBe(0); expect(p.permits).toContain('park'); eco.transact(p, 'x', -50); expect(p.money).toBe(0); });
  test('every treasure can be found somewhere', () => { for (const t of TREASURES) expect(SITES.some((l) => l.rarity[t.rarity] > 0 && t.tags.some((g) => (l.tags[g] ?? 0) > 0)), t.id).toBe(true); });
});

describe('saves', () => {
  const store = () => { const m = new Map<string, string>(); return { m, getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) }; };
  test('round trip, and corrupt data reads as empty', () => {
    const s = store(), sm = new SaveManager(s), p = newProfile(5); p.money = 1234; p.stash.push(item('goldring')); sm.save(2, p); expect(sm.load(2)).toEqual(p); expect(sm.load(1)).toBeNull();
    s.m.set('buried-fortune/save-1', '{oops'); expect(sm.load(1)).toBeNull(); s.m.set('buried-fortune/save-1', '{"version":99}'); expect(sm.load(1)).toBeNull();
  });
});
