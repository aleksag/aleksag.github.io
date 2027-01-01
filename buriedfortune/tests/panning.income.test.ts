import { expect, test } from 'vitest';
import { EXPERT, HASTY, LAZY, income } from './panbot';

test('proper technique pays more than haste or skipping the shake', () => { const best = income('p1', 's1', [], EXPERT, 6).dust; expect(best).toBeGreaterThan(income('p1', 's1', [], HASTY, 6).dust * 1.1); expect(best).toBeGreaterThan(income('p1', 's1', [], LAZY, 6).dust * 1.5); }, 90000);
