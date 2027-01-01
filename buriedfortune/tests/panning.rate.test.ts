import { expect, test } from 'vitest';
import { Rng } from '../src/core/rng';
import { PANS } from '../src/data/panning';
import { PanLoad } from '../src/systems/Panning';
import { AVERAGE, EXPERT, LAZY, washPan, type Hands } from './panbot';

const kept = (h: Hands, pan = 0, n = 12) => { let a = 0; for (let s = 1; s <= n; s++) { const l = new PanLoad(PANS[pan], 4, null, s); washPan(l, h, new Rng(s)); a += l.taken; } return a / (4 * n); };

test('washing without shaking first is a bad deal at any tilt', () => {
  const rate = (h: Hands) => { let g = 0, t = 0; for (let s = 1; s <= 8; s++) { const l = new PanLoad(PANS[0], 4, null, s); t += washPan(l, h, new Rng(s)) + 3.3; g += l.taken; } return (60 * g) / t; };
  const proper = rate(EXPERT); for (const tilt of [0.45, 0.5, 0.55, 0.65]) expect(rate({ ...LAZY, tilt })).toBeLessThan(proper * 0.8);
}, 60000);
test('riffles catch gold that a smooth pan lets go', () => { const p1 = kept(AVERAGE, 0), p2 = kept(AVERAGE, 1), p3 = kept(AVERAGE, 2); console.log({ p1, p2, p3 }); expect(p2).toBeGreaterThan(p1); expect(p3).toBeGreaterThan(p2 - 0.03); }, 60000);
