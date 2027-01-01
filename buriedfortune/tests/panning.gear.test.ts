import { expect, test } from 'vitest';
import { income } from './panbot';

test('better gear pays more', () => { const tin = income('p1', 's3', []).dust, riffled = income('p2', 's3', ['sieve']).dust, best = income('p3', 's4', ['sieve']).dust; expect(riffled).toBeGreaterThan(tin); expect(best).toBeGreaterThan(riffled); }, 90000);
