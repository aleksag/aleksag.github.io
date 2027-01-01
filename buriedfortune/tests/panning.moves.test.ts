import { describe, expect, test } from 'vitest';
import { PANNING, PANS } from '../src/data/panning';
import { PanLoad, type Technique } from '../src/systems/Panning';

type Move = (t: number) => [number, number];
const swirl: Move = (t) => [Math.cos(t * 6.9) * 0.19, Math.sin(t * 6.9) * 0.19], shake: Move = (t) => [Math.sin(t * 6.9) * 0.19, 0], rock: Move = (t) => [0, Math.sin(t * 5.6) * 0.1], rest: Move = () => [0, 0];
const SEEDS = [1, 2, 3, 4, 5, 6];
const fresh = (seed: number) => new PanLoad(PANS[0], 4, null, seed);
function work(p: PanLoad, move: Move, seconds: number, tilt = 0, tap = false) {
  const seen = new Map<Technique, number>();
  for (let i = 0; i < seconds * 60; i++) { if (tap && i % 18 === 0) p.tap(); const [x, z] = move(i / 60); p.step(1 / 60, { x, z, tilt }); seen.set(p.technique, (seen.get(p.technique) ?? 0) + 1); }
  return [...seen].sort((a, b) => b[1] - a[1])[0][0];
}
const mean = (f: (seed: number) => number) => SEEDS.reduce((a, s) => a + f(s), 0) / SEEDS.length;
const open = (p: PanLoad) => p.gold.reduce((a, g) => a + (p.visible(g) ? g.grams : 0), 0);
/** Swirled, washed down until little pale sand is left, and shaken once more. */
function washed(seed: number) { const p = fresh(seed); work(p, swirl, 3); for (let i = 0; i < 12 && p.light > 0.3; i++) work(p, rock, 0.8, 0.54); work(p, shake, 1); return p; }

describe('panning techniques', () => {
  test('each movement is recognised for what it is', () => {
    expect(work(fresh(1), swirl, 2)).toBe('swirl'); expect(work(fresh(1), shake, 2)).toBe('shake'); expect(work(fresh(1), rest, 2)).toBe('still');
    expect(work(fresh(1), rock, 2, 0.54)).toBe('push'); expect(work(fresh(1), rock, 3, PANNING.lean)).toBe('fan');
    const p = fresh(1); p.tap(); p.step(1 / 60, { x: 0, z: 0, tilt: 0 }); expect(p.technique).toBe('tap');
  });
  test('swirling breaks up clay faster than shaking', () => {
    expect(mean((s) => { const p = fresh(s); work(p, swirl, 2); return p.clay; })).toBeLessThan(mean((s) => { const p = fresh(s); work(p, shake, 2); return p.clay; }) - 0.25);
  });
  test('shaking from side to side and tapping both sink the gold in a level pan, and lose none', () => {
    const idle = mean((s) => { const p = fresh(s); work(p, rest, 2); return p.settled; });
    for (const [move, tap] of [[shake, false], [rest, true]] as const) { let lost = 0; expect(mean((s) => { const p = fresh(s); work(p, move, 2, 0, tap); lost += p.lost; return p.settled; })).toBeGreaterThan(idle + 0.3); expect(lost).toBe(0); }
  });
  test('pushing the tipped pan to and fro washes off more than holding it there', () => {
    const left = (m: Move) => mean((s) => { const p = fresh(s); work(p, swirl, 3); work(p, m, 3, 0.54); return p.light; });
    expect(left(rock)).toBeLessThan(left(rest) - 0.05);
  });
  test('fanning uncovers gold without losing any or washing sand away', () => {
    let before = 0, after = 0;
    for (const s of SEEDS) { const p = washed(s), lost = p.lost, light = p.light; before += open(p); work(p, rock, 4, PANNING.lean); after += open(p); expect(p.lost).toBe(lost); expect(p.light).toBeGreaterThan(light - 0.05); }
    expect(after).toBeGreaterThan(before * 1.2);
  });
});
