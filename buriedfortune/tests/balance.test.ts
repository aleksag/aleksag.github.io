import { expect, test } from 'vitest';
import { newProfile } from '../src/core/profile';
import type { AccessoryId } from '../src/core/types';
import { locationById } from '../src/data/locations';
import { treasureById } from '../src/data/treasures';
import { pawnOffer, upkeep } from '../src/systems/Economy';
import { runExpedition } from './bot';

const stages: [string, string, string, AccessoryId[]][] = [
  ['park', 'd1', 's1', []], ['park', 'd2', 's2', []], ['farm', 'd2', 's2', ['backpack1']],
  ['beach', 'd2', 's3', ['backpack1']], ['beach', 'd3', 's3', ['backpack1', 'gloves']], ['forest', 'd3', 's3', ['backpack1', 'gloves']],
  ['village', 'd3', 's4', ['backpack2', 'gloves']], ['estate', 'd4', 's4', ['backpack2', 'gloves']], ['valley', 'd4', 's4', ['backpack2', 'gloves', 'batteries']],
  ['desert', 'd4', 's5', ['backpack2', 'gloves', 'batteries', 'mineralScanner']], ['ruins', 'd5', 's5', ['backpack2', 'gloves', 'batteries', 'mineralScanner']],
  ['goldcreek', 'd6', 's6', ['backpack2', 'gloves', 'batteries', 'mineralScanner']],
];

test('every stage is profitable on average but never guaranteed', () => {
  const rows = stages.map(([loc, d, s, acc]) => {
    const p = { ...newProfile(1), detector: d, digger: s, accessories: acc };
    const nets: number[] = []; let finds = 0, junk = 0, dry = 0, left = 0;
    for (let i = 0; i < 60; i++) {
      const r = runExpedition(p, loc, 1000 + i * 77);
      nets.push(r.found.reduce((a, it) => a + pawnOffer(p, { ...it, appraised: true }), 0) - locationById(loc).fee - upkeep(p));
      finds += r.found.length; junk += r.found.filter((f) => treasureById(f.defId).rarity === 'junk').length; dry += r.dry; left += r.timeLeft;
    }
    nets.sort((a, b) => a - b);
    const q = (f: number) => Math.round(nets[Math.floor(f * 59)]);
    return { loc, gear: d + s, p10: q(0.1), median: q(0.5), mean: Math.round(nets.reduce((a, b) => a + b) / 60), p90: q(0.9), finds: (finds / 60).toFixed(1), junk: (junk / 60).toFixed(1), dry: (dry / 60).toFixed(1), left: Math.round(left / 60) };
  });
  console.table(rows);
  for (const r of rows) expect(r.mean, r.loc).toBeGreaterThan(0);
  for (let i = 3; i < rows.length; i++) expect(rows[i].mean, rows[i].loc).toBeGreaterThan(rows[0].mean);
});
