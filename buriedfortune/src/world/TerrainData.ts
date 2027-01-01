import type { LocationDef } from '../core/types';
import { Rng, clamp, noise1, smooth } from '../core/rng';

/** Something harder than soil. Soil cannot be removed beneath it until it is broken. */
export interface Obstacle {
  kind: 'rock' | 'root';
  x: number; y: number; rx: number; ry: number;
  hp: number; maxHp: number; alive: boolean; seed: number;
  /** A cut stone that no tool can break. */
  slab?: boolean;
}

export interface CarveResult { removed: number; hit: Obstacle | null; broke: Obstacle | null; layer: number }

export const CELL = 0.1;
export const WORLD_BOTTOM = -9.5;
/** Height of the river surface. The truck stands on the bank at 0. */
export const WATER = -0.4;
/** The river bed along the front: pools, shallows and the odd gravel bar, with dry bank at both ends. */
export const riverBed = (x: number, width: number, s: number) => {
  const bed = WATER - (0.36 + 0.16 * noise1(x * 0.13, s) + 0.07 * noise1(x * 0.41, s + 5)) + 0.02 * noise1(x * 1.7, s + 9);
  const wet = smooth(9, 12.2, x) * smooth(0, 4, width - x);
  return bed * wet + 0.03 * noise1(x * 0.9, s + 9) * (1 - wet);
};

/**
 * Simulation side of the terrain: fine columns of soil with a smooth surface height each.
 * Knows nothing about rendering; the mesh reads `h`, `h0` and the dirty range.
 */
export class TerrainData {
  readonly n: number;
  readonly h: Float32Array;
  readonly h0: Float32Array;
  readonly obstacles: Obstacle[] = [];
  dirtyMin = Infinity;
  dirtyMax = -Infinity;
  private activeMin = Infinity;
  private activeMax = -Infinity;

  constructor(readonly loc: LocationDef, seed: number) {
    this.n = Math.round(loc.width / CELL) + 1;
    this.h = new Float32Array(this.n);
    this.h0 = new Float32Array(this.n);
    const s = seed % 1000;
    for (let i = 0; i < this.n; i++) {
      const x = i * CELL;
      const flat = clamp((x - 7) / 8) * clamp((loc.width - x) / 4);
      const y = (noise1(x * 0.07, s) * 1.1 + noise1(x * 0.19, s + 5) * 0.45) * loc.roughness * flat + noise1(x * 0.9, s + 9) * 0.03;
      this.h[i] = this.h0[i] = loc.theme.river ? riverBed(x, loc.width, s) : y;
    }
  }

  get width() { return (this.n - 1) * CELL; }

  private sample(a: Float32Array, x: number) {
    const f = clamp(x / CELL, 0, this.n - 1.001), i = Math.floor(f), t = f - i;
    return a[i] * (1 - t) + a[i + 1] * t;
  }
  heightAt(x: number) { return this.sample(this.h, x); }
  originalAt(x: number) { return this.sample(this.h0, x); }
  depthAt(x: number) { return this.originalAt(x) - this.heightAt(x); }

  /** Height a pair of boots would rest at: the average under the feet. */
  footingAt(x: number) {
    return (this.heightAt(x - 0.16) + this.heightAt(x) * 2 + this.heightAt(x + 0.16)) / 4;
  }

  layerIndex(depth: number) {
    const i = this.loc.layers.findIndex((l) => depth < l.until);
    return i < 0 ? this.loc.layers.length - 1 : i;
  }

  populateObstacles(rng: Rng, blocked: (x: number, y: number, r: number) => boolean) {
    const add = (kind: Obstacle['kind'], perTen: number) => {
      const count = Math.round((this.width / 10) * perTen);
      for (let k = 0; k < count; k++) {
        const x = rng.range(10, this.width - 2);
        const rock = kind === 'rock';
        const rx = rock ? rng.range(0.24, 0.62) : rng.range(0.45, 1.1);
        const ry = rock ? rx * rng.range(0.6, 0.9) : rng.range(0.07, 0.13);
        const depth = rock ? rng.range(0.5, 5.4) : rng.range(0.25, 1.5);
        const y = this.originalAt(x) - depth;
        if (blocked(x, y, Math.max(rx, ry) + 0.12)) continue;
        if (this.obstacles.some((o) => Math.hypot(o.x - x, (o.y - y) * 1.4) < o.rx + rx)) continue;
        const hp = rock ? 3 + rx * 9 : 2.5 + rx * 2.5;
        this.obstacles.push({ kind, x, y, rx, ry, hp, maxHp: hp, alive: true, seed: rng.next() });
      }
    };
    add('rock', this.loc.rocks);
    add('root', this.loc.roots);
  }

  private obstacleTop(o: Obstacle, x: number) {
    const u = (x - o.x) / o.rx;
    return Math.abs(u) >= 1 ? -Infinity : o.y + o.ry * Math.sqrt(1 - u * u);
  }

  /** Remove one bite of soil centred on x. `power` already includes tool and depth effects. */
  carve(x: number, radius: number, power: number, rockPower: number, rootPower: number): CarveResult {
    const i0 = Math.max(1, Math.ceil((x - radius) / CELL)), i1 = Math.min(this.n - 2, Math.floor((x + radius) / CELL));
    const layer = this.layerIndex(this.depthAt(x));
    let removed = 0;
    let hit: Obstacle | null = null;
    const near = this.obstacles.filter((o) => o.alive && Math.abs(o.x - x) < o.rx + radius);
    for (let i = i0; i <= i1; i++) {
      const cx = i * CELL, u = (cx - x) / radius;
      const depth = this.h0[i] - this.h[i];
      const hardness = this.loc.layers[this.layerIndex(depth)].hardness;
      let target = this.h[i] - (power * Math.sqrt(1 - u * u * 0.96)) / hardness;
      for (const o of near) {
        const top = this.obstacleTop(o, cx);
        if (target < top) { if (Math.abs(u) < 0.75) hit = o; target = Math.min(this.h[i], top); }
      }
      target = Math.max(target, WORLD_BOTTOM + 0.8);
      removed += (this.h[i] - target) * CELL;
      this.h[i] = target;
    }
    let broke: Obstacle | null = null;
    if (hit) {
      hit.hp -= hit.kind === 'rock' ? rockPower : rootPower;
      if (hit.hp <= 0) { hit.alive = false; broke = hit; }
    }
    this.touch(i0, i1);
    return { removed, hit, broke, layer };
  }

  private touch(i0: number, i1: number) {
    this.dirtyMin = Math.min(this.dirtyMin, i0); this.dirtyMax = Math.max(this.dirtyMax, i1);
    this.activeMin = Math.min(this.activeMin, i0 - 2); this.activeMax = Math.max(this.activeMax, i1 + 2);
  }

  /** Lets walls steeper than the soil allows slide into the hole. Returns the volume that moved. */
  settle(iterations = 4): number {
    if (this.activeMax < this.activeMin) return 0;
    const limit = this.loc.maxSlope * CELL;
    let moved = 0;
    for (let it = 0; it < iterations; it++) {
      const a = Math.max(1, this.activeMin), b = Math.min(this.n - 2, this.activeMax);
      let min = Infinity, max = -Infinity;
      for (let i = a; i < b; i++) {
        const d = this.h[i] - this.h[i + 1], over = Math.abs(d) - limit;
        if (over <= 0.002) continue;
        const m = over * 0.4 * Math.sign(d);
        // A little soil compacts away as it slides, so holes in sand still make progress.
        if (m > 0) { this.h[i] -= m; this.h[i + 1] += m * 0.55; } else { this.h[i + 1] += m; this.h[i] -= m * 0.55; }
        moved += Math.abs(m) * CELL;
        min = Math.min(min, i); max = Math.max(max, i + 1);
      }
      if (max < 0) { this.activeMin = Infinity; this.activeMax = -Infinity; break; }
      this.dirtyMin = Math.min(this.dirtyMin, min); this.dirtyMax = Math.max(this.dirtyMax, max);
      this.activeMin = min - 3; this.activeMax = max + 3;
    }
    return moved;
  }

  consumeDirty(): [number, number] | null {
    if (this.dirtyMax < this.dirtyMin) return null;
    const r: [number, number] = [this.dirtyMin, this.dirtyMax];
    this.dirtyMin = Infinity; this.dirtyMax = -Infinity;
    return r;
  }
}
