import type { DiggerDef } from '../core/types';
import { clamp } from '../core/rng';
import { BALANCE } from '../data/balance';
import type { CarveResult, TerrainData } from '../world/TerrainData';
import type { Buried } from './TreasureGenerator';

export interface StrokeResult extends CarveResult { x: number; depth: number; damaged: Buried[]; tooDeep: boolean }

export const strokeDuration = (tool: DiggerDef, stamina: number) =>
  tool.strokeTime * (tool.stamina > 0 && stamina < 4 ? BALANCE.stamina.exhaustedSlowdown : 1);

/** One stroke of a digging tool. Pure simulation: callers handle time, stamina, sound and particles. */
export function digStroke(terrain: TerrainData, buried: readonly Buried[], x: number, tool: DiggerDef, rand: () => number): StrokeResult {
  const depth = terrain.depthAt(x);
  const tooDeep = depth > tool.maxDepth;
  const power = (tool.bite / (1 + depth * BALANCE.depthResistance)) * (tooDeep ? BALANCE.beyondMaxDepthFactor : 1);
  const carved = terrain.carve(x, tool.radius, power, tool.rockPower, tool.rootPower);
  const damaged: Buried[] = [];
  for (const b of buried) {
    if (b.collected || Math.abs(b.x - x) > tool.radius * 0.7 + b.def.size * 0.4) continue;
    const contact = terrain.heightAt(b.x) < b.y + b.def.size * 0.8;
    if (contact && tool.roughness > 0 && rand() < 0.35 + tool.roughness * 0.6) {
      b.item.condition = clamp(b.item.condition * (1 - tool.roughness * (0.1 + rand() * 0.3)), 0.12, 1);
      damaged.push(b);
    }
  }
  return { ...carved, x, depth, damaged, tooDeep };
}

/** 0 = fully buried, 1 = fully clear of the soil. */
export function exposure(terrain: TerrainData, b: Buried): number {
  return clamp((b.y + b.def.size - terrain.heightAt(b.x)) / (2 * b.def.size));
}

/** Objects undermined by digging drop to the new floor. */
export function dropUndermined(terrain: TerrainData, buried: readonly Buried[], dt: number) {
  for (const b of buried) {
    if (b.collected) continue;
    const floor = terrain.heightAt(b.x) + b.def.size * 0.75;
    if (b.y > floor) b.y = Math.max(floor, b.y - 5 * dt);
  }
}
export const COLLECT_EXPOSURE = 0.42;
