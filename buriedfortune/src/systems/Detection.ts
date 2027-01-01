import type { DetectorDef } from '../core/types';
import { clamp, noise1 } from '../core/rng';
import { METALS } from '../data/treasures';
import type { Buried, HotRock } from './TreasureGenerator';

export interface Reading {
  /** 0..1 after noise. Anything under `THRESHOLD` is silent. */
  strength: number;
  /** Displayed target ID, if the detector has one. */
  id: number | null;
  tone: 'low' | 'mid' | 'high' | 'flat';
  label: string;
  depth: number | null;
  size: 'small' | 'medium' | 'large' | null;
  /** True when a Mineral Scanner has unmasked a hot rock. */
  flaggedFalse: boolean;
  /** An iron target was heard but filtered out. */
  rejected: boolean;
}

export interface SenseContext {
  detector: DetectorDef;
  mineralization: number;
  discriminate: boolean;
  mineralScanner: boolean;
  time: number;
}

export const THRESHOLD = 0.13;
const IRON_ID = 26;

/** Raw response of one target, before noise. Exported for tests and the ground scan. */
export function response(coilX: number, coilY: number, x: number, y: number, size: number, metalId: number, bias: number, det: DetectorDef, mineralization: number) {
  const depth = Math.max(0.02, coilY - y);
  const conductivity = 0.85 + 0.3 * (metalId / 99);
  const groundLoss = 1 - 0.55 * mineralization * (1 - det.groundBalance);
  const range = det.maxDepth * (0.76 + 1.6 * size) * conductivity * groundLoss;
  if (depth >= range) return 0;
  // The field widens with depth, so deep targets sound broad and vague.
  const reach = det.radius * (0.64 + 0.14 * depth) + size;
  const apparentX = x + det.pinpointError * bias * Math.min(1, depth / 1.1);
  const lateral = Math.exp(-1.6 * ((coilX - apparentX) / reach) ** 2);
  const falloff = 1 - Math.pow(depth / range, 1.8);
  return lateral * (0.3 + 0.7 * falloff);
}

export function guessMetal(id: number): string {
  if (id < 14) return 'Iron';
  if (id < IRON_ID) return 'Steel';
  if (id < 43) return 'Foil or nickel';
  if (id < 52) return 'Gold range';
  if (id < 60) return 'Lead';
  if (id < 72) return 'Bronze';
  if (id < 84) return 'Copper';
  return 'Silver';
}

export function sense(coilX: number, coilY: number, buried: readonly Buried[], hotRocks: readonly HotRock[], ctx: SenseContext): Reading {
  const { detector: det, mineralization, time } = ctx;
  let best = 0, target: Buried | null = null, rock: HotRock | null = null, rejected = false;
  for (const b of buried) {
    if (b.collected || b.def.silent || Math.abs(b.x - coilX) > 5) continue;
    const metalId = METALS[b.def.metal].id;
    const s = response(coilX, coilY, b.x, b.y, b.def.size, metalId, b.bias, det, mineralization);
    if (ctx.discriminate && metalId < IRON_ID) { if (s > THRESHOLD) rejected = true; continue; }
    if (s > best) { best = s; target = b; }
  }
  for (const r of hotRocks) {
    if (Math.abs(r.x - coilX) > 4) continue;
    const s = response(coilX, coilY, r.x, r.y, r.size, 40, r.bias, det, 0) * (1 - det.groundBalance) * 1.05;
    if (s > best) { best = s; target = null; rock = r; }
  }

  // Mineralised ground hums; cheap electronics wobble.
  const hum = mineralization * (1 - det.groundBalance) * 0.36 * Math.max(0, noise1(coilX * 1.7 + time * 0.25, 3));
  const wobble = (1 - det.stability) * 0.34 * noise1(time * 5.3, 7);
  let strength = best > 0.02 ? best + wobble * (0.35 + best) : Math.max(0, hum + wobble * 0.32);
  // A hot rock crackles instead of holding a steady tone, which is the tell for a careful listener.
  if (rock) strength *= 0.62 + 0.38 * noise1(time * 11, rock.seed);
  strength = clamp(strength);

  const empty: Reading = { strength: strength < THRESHOLD ? 0 : strength, id: null, tone: 'flat', label: rejected ? 'Iron ignored' : '', depth: null, size: null, flaggedFalse: false, rejected };
  if (strength < THRESHOLD) return empty;
  if (!target && !rock) return { ...empty, label: 'Ground noise' };
  if (rock && ctx.mineralScanner) return { ...empty, label: 'False signal', flaggedFalse: true, strength: strength * 0.5 };

  const trueId = target ? METALS[target.def.metal].id : 48 + 46 * noise1(time * 6, rock!.seed + 1);
  const jitter = (det.idError ?? 12) * noise1(time * 2.6, 11) * (1.5 - strength);
  const shownId = Math.round(clamp(trueId + jitter, 1, 99));
  const tone: Reading['tone'] = det.tones === 1 ? 'flat' : shownId < IRON_ID ? 'low' : det.tones === 2 || shownId >= 60 ? 'high' : 'mid';
  const id = det.idError === null ? null : shownId;
  const depth = det.showsDepth && target ? Math.max(0.1, (coilY - target.y) * (1 + noise1(time * 0.8, 21) * (1 - det.stability) * 1.6)) : null;
  const s = target?.def.size ?? 0;
  return {
    strength, id, tone,
    label: id !== null ? guessMetal(shownId) : det.tones > 1 ? (shownId < IRON_ID ? 'Iron tone' : 'Non-iron tone') : 'Metal?',
    depth, size: det.showsSize && target ? (s < 0.2 ? 'small' : s < 0.34 ? 'medium' : 'large') : null,
    flaggedFalse: false, rejected,
  };
}

/** Seconds between beeps for a given strength. */
export const beepInterval = (s: number) => 0.075 + 0.85 * Math.pow(1 - s, 1.7);
