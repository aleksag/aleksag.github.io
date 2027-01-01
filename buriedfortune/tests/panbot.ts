/** Headless panner with human-like hands: shake level, tip and rock, level again, repeat. */
import { Rng } from '../src/core/rng';
import { newProfile } from '../src/core/profile';
import type { AccessoryId, FoundItem, Profile } from '../src/core/types';
import { BALANCE } from '../src/data/balance';
import { diggerById } from '../src/data/equipment';
import { CREEK, GOLD_PER_GRAM, PANNING, panById } from '../src/data/panning';
import { has } from '../src/systems/Economy';
import { fillPan, generateRiver, scoopTime, workedOut, type PanLoad } from '../src/systems/Panning';

export interface Hands { /** Seconds of shaking before washing, first and later. */ shake: number; again: number; /** Seconds of washing between shakes. */ wash: number; /** Turns per second and reach of the shake. */ hz: number; reach: number; /** Rocking while tipped. */ rockHz: number; rock: number; tilt: number }
export const EXPERT: Hands = { shake: 3, again: 1, wash: 2.6, hz: 1.1, reach: 0.19, rockHz: 0.9, rock: 0.1, tilt: 0.54 };
export const AVERAGE: Hands = { shake: 2.4, again: 0.9, wash: 3.6, hz: 1.2, reach: 0.2, rockHz: 1, rock: 0.14, tilt: 0.65 };
export const HASTY: Hands = { shake: 0.5, again: 0, wash: 30, hz: 1.2, reach: 0.2, rockHz: 1.2, rock: 0.2, tilt: 0.85 };
export const ROUGH: Hands = { shake: 3, again: 1.5, wash: 3, hz: 2.4, reach: 0.28, rockHz: 1.8, rock: 0.25, tilt: 0.75 };

/** Skips the shaking altogether and just rocks a tipped pan. */
export const LAZY: Hands = { ...EXPERT, shake: 0, again: 0, wash: 60, tilt: 0.5 };

export function washPan(load: PanLoad, h: Hands, rng: Rng, budget = 70) {
  let t = 0, phase = 0, left = h.shake, a = 0; const dt = 1 / 30;
  while (!load.clean && t < budget) {
    left -= dt; if (left <= 0) { phase = h.again ? 1 - phase : 1; left = (phase ? h.wash : h.again) * rng.range(0.8, 1.2); }
    a += 6.283 * (phase ? h.rockHz : h.hz) * dt;
    load.step(dt, phase ? { x: 0, z: Math.sin(a) * h.rock, tilt: h.tilt } : { x: Math.cos(a) * h.reach, z: Math.sin(a) * h.reach, tilt: 0 }); t += dt;
  }
  const kept = load.gold.length; for (const f of load.gold) f.state = 'taken';
  return t + 1.2 + kept * 0.25;
}

export function runCreek(p: Profile, seed: number, hands = AVERAGE) {
  const river = generateRiver(CREEK, seed, p.day), rng = new Rng(seed + 5), pan = panById(p.pan), tool = diggerById(p.digger), W = PANNING.cell;
  let time = CREEK.duration + (has(p, 'batteries') ? BALANCE.lanternSeconds : 0), x = 7, dust = 0, lost = 0, pans = 0; const items: FoundItem[] = [];
  const work = (i: number) => {
    const c = river.cells[i]; time -= Math.abs(c.x - x) / BALANCE.player.speed + scoopTime(tool) + 1; x = c.x;
    const load = fillPan(c, pan, seed * 31 + pans, has(p, 'sieve')); time -= washPan(load, hands, rng); if (time < 0) return 0;
    pans++; dust += load.taken; lost += load.lost; for (const f of load.grains) if (f.item && f.state === 'taken') items.push(f.item); c.results.push(load.taken); return load.taken;
  };
  // Walk downstream, sample behind every boulder and on black sand, and work the good spots down to bedrock.
  for (let i = 0; i < river.cells.length && time > 0; i++) {
    const c = river.cells[i], clue = river.rocks.some((r) => c.x - r.x > 0.6 && c.x - r.x < 2.6) || river.blackSand.some((b) => Math.abs(b.x - c.x) < W / 2 && b.amount > 0.6);
    if (!clue) continue;
    if (work(i) > 0.9 * pan.load) { while (!workedOut(c) && time > 0) work(i); } else i++;
  }
  return { dust, lost, items, pans, time };
}

/** Net income over a few days with the same gear and hands. */
export function income(pan: string, digger: string, accessories: AccessoryId[], hands = AVERAGE, days = 7) {
  const p = { ...newProfile(1), pan, digger, accessories }, nets: number[] = []; let pans = 0, dust = 0, lost = 0;
  for (let i = 0; i < days; i++) { const r = runCreek(p, 500 + i * 13, hands); nets.push((r.dust * GOLD_PER_GRAM + r.items.reduce((a, it) => a + it.baseValue * (0.3 + 0.7 * it.condition), 0)) * 0.82 - CREEK.fee); pans += r.pans; dust += r.dust; lost += r.lost; }
  const row = { gear: `${pan} ${digger} ${accessories.join()}`, mean: Math.round(nets.reduce((a, b) => a + b) / days), min: Math.round(Math.min(...nets)), max: Math.round(Math.max(...nets)), pans: +(pans / days).toFixed(1), dust: +(dust / days).toFixed(1), lost: +(lost / days).toFixed(1) };
  console.log(JSON.stringify(row)); return { net: row.mean, dust: row.dust };
}
