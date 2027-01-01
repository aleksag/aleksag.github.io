import type { AudioEngine } from '../audio/AudioEngine';
import type { Profile } from '../core/types';
import { LAMP_ORDER, VAULT, type Landmark } from '../data/story';
import { holds, landmarksAt, readLandmark } from '../systems/Story';
import type { Obstacle } from '../world/TerrainData';
import type { World } from '../world/World';
import type { ExpeditionEvents } from './Expedition';

/** Landmarks during a trip: reading them, pacing out from them, and lighting the lamps in the hollow. */
export class Trail {
  readonly landmarks: Landmark[];
  /** The landmark within reach, and the one paces are counted from. */
  near: Landmark | null = null;
  from: Landmark | null = null;
  readonly lit: string[] = [];
  private x = 0;

  constructor(site: string, private profile: Profile, private world: World, private slab: Obstacle | null, private audio: AudioEngine, private events: ExpeditionEvents) {
    this.landmarks = landmarksAt(site);
    if (profile.story.lit) for (const l of this.landmarks) if (l.kind === 'lamp') { this.lit.push(l.id); world.setLamp(l.id, true); }
    if (profile.story.lit && !profile.story.done && this.lit.length) world.shine(VAULT.x);
  }

  update(x: number) { this.x = x; this.near = this.landmarks.find((l) => Math.abs(l.x - x) < 1.3) ?? null; }
  get prompt() { const n = this.near; return !n ? '' : n.kind !== 'lamp' ? (n.stones ? 'Look at the cairn' : n.kind === 'bellframe' || n.kind === 'chapel' ? 'Look closer' : `Read ${n.name}`) : this.canLight(n) ? 'Light the lamp' : 'Look at the lamp'; }
  get paces() {
    if (!this.from) return '';
    const d = this.x - this.from.x, n = Math.round(Math.abs(d)); return n ? `${n} pace${n === 1 ? '' : 's'} ${d < 0 ? 'left' : 'right'} of ${this.from.name}` : `At ${this.from.name}`;
  }
  private canLight(l: Landmark) { return l.kind === 'lamp' && !this.profile.story.lit && !this.lit.includes(l.id) && holds(this.profile, 'q_tinder'); }

  /** Returns true if there was anything here to use. */
  use(): boolean {
    const l = this.near; if (!l) return false;
    if (this.canLight(l)) { this.light(l); return true; }
    this.from = l; readLandmark(this.profile, l.id); this.events.read(l); return true;
  }

  private light(l: Landmark) {
    this.lit.push(l.id); this.world.setLamp(l.id, true); this.audio.uncover();
    if (this.lit.length < LAMP_ORDER.length) return;
    if (this.lit.some((id, i) => id !== `lamp-${LAMP_ORDER[i]}`)) {
      for (const id of this.lit) this.world.setLamp(id, false);
      this.lit.length = 0; this.audio.deny(); this.events.toast('All five lamps go out. That was not the order.', 'bad'); return;
    }
    this.profile.story.lit = true; this.world.shine(VAULT.x); this.audio.crumble(); this.audio.fanfare('rare');
    if (this.slab) { this.slab.alive = false; this.world.removeObstacle(this.slab); }
    this.events.toast('The lamps shine on one spot, and something shifts under the ground.', 'good');
  }
}
