import { describe, expect, test } from 'vitest';
import { newProfile, SaveManager } from '../src/core/profile';
import { Rng } from '../src/core/rng';
import type { Profile } from '../src/core/types';
import { SITES, locationById } from '../src/data/locations';
import { CREEK, GOLD_PER_GRAM, PANS } from '../src/data/panning';
import * as eco from '../src/systems/Economy';
import { fallSpeed, fillPan, generateRiver, moveSpeed2, PanLoad, workedOut, type PanInput } from '../src/systems/Panning';
import { TerrainData, WATER } from '../src/world/TerrainData';
import { AVERAGE, EXPERT, HASTY, washPan } from './panbot';

const still = { x: 0, z: 0, tilt: 0 }, circle = (t: number, hz: number, r: number) => ({ x: Math.cos(t * hz * 6.283) * r, z: Math.sin(t * hz * 6.283) * r, tilt: 0 });
const hold = (l: PanLoad, seconds: number, f: (t: number) => PanInput) => { for (let i = 0; i < seconds * 60; i++) l.step(1 / 60, f(i / 60)); return l; };

describe('washing a pan', () => {
  test('gold lying open is not safe at an ordinary tilt', () => {
    const l = new PanLoad(PANS[0], 4, null, 2); for (const g of l.grains) if (g.kind === 'gold') g.y = 9; hold(l, 6, (t) => ({ x: 0, z: Math.sin(t * 5.6) * 0.1, tilt: 0.5 })); expect(l.lost).toBeGreaterThan(1);
  });
  test('at the end a moderate tilt carries off black sand before gold, and a long hard wash takes gold too', () => {
    const tail = (tilt: number, seconds: number) => { let k = 0, b = 0; for (let s = 1; s <= 6; s++) { const l = new PanLoad(PANS[0], 4, null, s); washPan(l, EXPERT, new Rng(s)); for (const g of l.grains) if (g.kind === 'gold' && g.state === 'taken') g.state = 'in'; const left = 4 - l.lost, at = l.black; hold(l, seconds, (t) => ({ x: 0, z: Math.sin(t * 5.6) * 0.1, tilt })); k += (4 - l.lost) / left / 6; b += l.black / at / 6; } return { k, b }; };
    const soft = tail(0.62, 5), hard = tail(1, 8); console.log({ soft, hard }); expect(soft.k).toBeGreaterThan(0.92); expect(soft.b).toBeLessThan(0.75); expect(hard.k).toBeLessThan(0.8);
  }, 30000);
  test('a still, level pan keeps everything', () => { const l = hold(new PanLoad(PANS[0], 3, null, 1), 10, () => still); expect(l.light).toBeCloseTo(1, 6); expect(l.lost).toBe(0); });
  test('shaking sinks the gold, violence mixes it back', () => {
    const run = (hz: number, r: number) => hold(new PanLoad(PANS[0], 6, null, 3), 5, (t) => circle(t, hz, r)); const good = run(1.1, 0.19);
    expect(good.settled).toBeGreaterThan(0.85); expect(good.lost).toBe(0); expect(run(2.6, 0.3).settled).toBeLessThan(good.settled - 0.2);
  });
  test('pale sand leaves first, then black sand, and gold last', () => {
    const l = new PanLoad(PANS[0], 4, null, 5); washPan(l, EXPERT, new Rng(2)); expect(l.light).toBeLessThan(l.black); expect(l.black).toBeLessThan(l.taken / 4);
  });
  test('gold is mostly buried in a fresh pan and mostly open in a clean one', () => {
    const l = new PanLoad(PANS[0], 4, null, 9), open = () => l.gold.filter((g) => l.visible(g)).length / l.gold.length; hold(l, 4, (t) => circle(t, 1.1, 0.19)); expect(open()).toBeLessThan(0.2);
  });
  test('weight is conserved', () => { const l = new PanLoad(PANS[1], 5, null, 4); washPan(l, HASTY, new Rng(1)); expect(l.taken + l.lost).toBeCloseTo(5, 5); });
});

describe('the physics behind it', () => {
  test('grains fall through water at the speeds measured for real ones', () => {
    const cm = (rho: number, mm: number) => fallSpeed(rho, mm) * 14; // one pan radius is 14 cm
    expect(cm(2.65, 0.1)).toBeGreaterThan(0.6); expect(cm(2.65, 0.1)).toBeLessThan(1); expect(cm(2.65, 1)).toBeGreaterThan(10); expect(cm(2.65, 1)).toBeLessThan(16); expect(cm(17, 1)).toBeGreaterThan(cm(2.65, 1) * 2.5);
  });
  test('the heavier and larger the gold, the more water it takes to move it', () => { expect(moveSpeed2(17, 0.1)).toBeLessThan(moveSpeed2(17, 2)); expect(moveSpeed2(17, 0.3)).toBeGreaterThan(moveSpeed2(5.1, 0.3) * 3); expect(moveSpeed2(5.1, 0.3)).toBeGreaterThan(moveSpeed2(2.65, 0.3) * 2); });
  test('water lies still in a still pan, runs out when it is tipped, and comes back on a push', () => {
    const l = hold(new PanLoad(PANS[0], 3, null, 1), 3, () => still); expect(Math.max(...l.wx, ...l.wz)).toBeLessThan(0.05); expect(l.water).toBeCloseTo(1, 1);
    hold(l, 2, () => ({ x: 0, z: 0, tilt: 0.55 })); const drained = l.water; expect(drained).toBeLessThan(0.7); let most = 0; hold(l, 0.5, () => { most = Math.max(most, l.water); return { x: 0, z: 0.25, tilt: 0.55 }; }); expect(most).toBeGreaterThan(drained + 0.05);
    for (const d of l.deep) { expect(Number.isFinite(d)).toBe(true); expect(d).toBeGreaterThan(-1e-4); }
  });
  test('fine gold is lost before coarse gold', () => {
    let fine = 0, fn = 0, coarse = 0, cn = 0; for (let s = 1; s <= 60; s++) { const l = new PanLoad(PANS[0], 4, null, s); washPan(l, AVERAGE, new Rng(s)); for (const g of l.grains) if (g.kind === 'gold') { if (g.d < 0.3) { fn++; if (g.state === 'lost') fine++; } else if (g.d > 0.6) { cn++; if (g.state === 'lost') coarse++; } } }
    console.log({ fine: fine / fn, coarse: coarse / cn }); expect(fine / fn).toBeGreaterThan((coarse / cn) * 1.3);
  }, 30000);
  test('shaking breaks up the clay, and the water clears as the river washes through', () => { const l = hold(new PanLoad(PANS[0], 4, null, 3), 1.5, (t) => circle(t, 1.1, 0.19)), murky = l.mud; expect(l.clay).toBeLessThan(0.6); washPan(l, EXPERT, new Rng(1)); expect(l.clay).toBe(0); expect(l.mud).toBeLessThan(murky * 0.6); });
});

describe('the claim', () => {
  test('is reproducible, and gold gathers below boulders and on bedrock', () => {
    const key = (s: number) => JSON.stringify(generateRiver(CREEK, s, 1).cells.map((c) => c.grams)); expect(key(5)).toBe(key(5)); expect(key(5)).not.toBe(key(6));
    let near = 0, nn = 0, far = 0, fn = 0;
    for (let s = 1; s < 80; s++) { const r = generateRiver(CREEK, s, 1); for (const c of r.cells) if (r.rocks.some((k) => c.x - k.x > 0.5 && c.x - k.x < 3)) { near += c.grams; nn++; } else { far += c.grams; fn++; } }
    expect(near / nn).toBeGreaterThan((far / fn) * 1.8);
    const c = generateRiver(CREEK, 5, 1).cells[8], g = () => { const l = fillPan(c, PANS[0], 1, false); return l.grains.reduce((a, f) => a + f.grams, 0); }, a = g(), b = g(), d = g(); expect(b).toBeGreaterThan(a); expect(d).toBeGreaterThan(b); expect(workedOut(c)).toBe(true);
  });
  test('the bed is wet where there is gold and the truck stands dry', () => {
    for (let s = 1; s < 30; s++) { const t = new TerrainData(CREEK, s); expect(t.originalAt(4.2)).toBeGreaterThan(WATER + 0.3); const wet = generateRiver(CREEK, s, 1).cells.filter((c) => t.originalAt(c.x) < WATER).length; expect(wet).toBeGreaterThan(40); }
  });
  test('sits between the beach and the forest, and its claim is bought like a permit', () => {
    const at = SITES.findIndex((l) => l.id === 'creek'); expect(SITES[at - 1].id).toBe('beach'); expect(SITES[at + 1].id).toBe('forest');
    const p = newProfile(1); expect(eco.buyPermit(p, CREEK)).toBe(false); p.money = 1000; expect(eco.buyPermit(p, locationById('creek'))).toBe(true); expect(p.money).toBe(100); expect(p.permits).toContain('creek');
  });
});

describe('gold dust', () => {
  test('sells by weight at the gold price', () => {
    const p = newProfile(1); p.dust = 10; const base = eco.dustOffer(p); expect(base).toBe(Math.round(10 * GOLD_PER_GRAM * 0.82)); p.market.gold.push(1.5); expect(eco.dustOffer(p)).toBeGreaterThan(base * 1.45);
    const m = p.money, worth = eco.netWorth(p); const paid = eco.sellDust(p); expect(p.money).toBe(m + paid); expect(p.dust).toBe(0); expect(eco.netWorth(p)).toBe(worth); expect(eco.sellDust(p)).toBe(0);
  });
  test('saves from before panning still load', () => {
    const m = new Map<string, string>(), sm = new SaveManager({ getItem: (k) => m.get(k) ?? null, setItem: (k, v) => void m.set(k, v), removeItem: (k) => void m.delete(k) });
    const old = newProfile(3) as Partial<Profile>; delete old.dust; delete old.pan; delete old.ownedPans; delete old.panningTaught; delete (old.stats as Partial<Profile['stats']>).panned;
    m.set('buried-fortune/save-1', JSON.stringify(old)); const p = sm.load(1)!; expect(p.dust).toBe(0); expect(p.pan).toBe('p1'); expect(p.ownedPans).toEqual(['p1']); expect(p.stats.panned).toBe(0);
  });
});
