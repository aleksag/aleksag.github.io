import type { TerrainData } from '../world/TerrainData';
import { clamp, damp } from '../core/rng';
import { BALANCE } from '../data/balance';

/** Movement along the ground line, including climbing out of your own holes. */
export class Player {
  y = 0; vx = 0; facing = 1; climbing = false; stamina = BALANCE.stamina.max;
  private fall = 0;
  constructor(public x: number, private terrain: TerrainData) { this.y = terrain.footingAt(x); }

  update(dt: number, axis: number, speedFactor: number, climbSpeed: number) {
    const target = axis * BALANCE.player.speed * speedFactor;
    this.vx = damp(this.vx, target, 14, dt);
    if (Math.abs(this.vx) < 0.02) this.vx = 0;
    if (axis) this.facing = axis;
    let step = this.vx * dt;
    const rise = this.terrain.footingAt(this.x + step) - this.y;
    // Going up costs time in proportion to the height gained, so deep pits have a price.
    const allowed = climbSpeed * dt;
    this.climbing = rise > allowed;
    if (this.climbing) step *= allowed / rise;
    this.x = clamp(this.x + step, 1.2, this.terrain.width - 1.5);
    const floor = this.terrain.footingAt(this.x);
    if (floor >= this.y) { this.y = Math.min(floor, this.y + Math.max(allowed * 1.6, (floor - this.y) * 0.5)); this.fall = 0; }
    else { this.fall += 16 * dt; this.y = Math.max(floor, this.y - this.fall * dt - (this.y - floor) * 6 * dt); if (this.y - floor < 0.01) this.fall = 0; }
  }
}
