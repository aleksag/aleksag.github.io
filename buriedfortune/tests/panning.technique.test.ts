import { expect, test } from 'vitest';
import { Rng } from '../src/core/rng';
import { PANS } from '../src/data/panning';
import { PanLoad } from '../src/systems/Panning';
import { AVERAGE, EXPERT, HASTY, ROUGH, washPan, type Hands } from './panbot';

const kept = (h: Hands, pan = 0, n = 12) => { let a = 0; for (let s = 1; s <= n; s++) { const l = new PanLoad(PANS[pan], 4, null, s); washPan(l, h, new Rng(s)); a += l.taken; } return a / (4 * n); };

test('technique decides how much gold is kept', () => {
  const expert = kept(EXPERT), average = kept(AVERAGE), hasty = kept(HASTY), rough = kept(ROUGH); console.log({ expert, average, hasty, rough });
  expect(expert).toBeGreaterThan(0.78); expect(average).toBeGreaterThan(0.5); expect(average).toBeLessThan(0.82); expect(average).toBeLessThan(expert); expect(hasty).toBeLessThan(0.45); expect(rough).toBeLessThan(0.6);
}, 60000);
test('steep washing loses more than gentle washing', () => { expect(kept({ ...EXPERT, tilt: 0.85 }, 0, 10)).toBeLessThan(kept(EXPERT, 0, 10) - 0.1); }, 60000);
