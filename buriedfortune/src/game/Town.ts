import * as THREE from 'three';
import type { LocationDef } from '../core/types';
import { damp } from '../core/rng';
import { LOCATIONS } from '../data/locations';
import type { Engine } from '../rendering/Engine';
import { Character } from '../rendering/models/Character';
import { createBuilding, type BuildingId } from '../rendering/models/buildings';
import { Player } from '../systems/Player';
import { TerrainData } from '../world/TerrainData';
import { World } from '../world/World';

const TOWN: LocationDef = {
  ...LOCATIONS[0], id: 'town', name: 'Tinker\'s Rest', width: 110, roughness: 0, rocks: 1, roots: 0.4,
  theme: { ...LOCATIONS[0].theme, skyTop: 0x5ba3c4, skyBottom: 0xffe3b8, sun: 0xffe7bd, hills: [0x7ea35b, 0x9ab676, 0xb9cda2], grassAmount: 0.8, props: [['oak', 14], ['birch', 14], ['bush', 12], ['pine', 16]] },
};
export const TOWN_BUILDINGS: { id: BuildingId; label: string; sub: string; x: number; w: number; h: number }[] = [
  { id: 'home', label: 'Home', sub: 'Journal and accounts', x: 37.6, w: 4, h: 4.6 },
  { id: 'workshop', label: 'Workshop', sub: 'Restore finds', x: 43.1, w: 4.2, h: 4.2 },
  { id: 'shop', label: 'Equipment Shop', sub: 'Detectors and tools', x: 48.8, w: 4.6, h: 4.3 },
  { id: 'pawn', label: 'Pawn Shop', sub: 'Sell and appraise', x: 54.2, w: 4, h: 5 },
  { id: 'auction', label: 'Auction House', sub: 'Rare finds only', x: 59.8, w: 4.8, h: 4.6 },
  { id: 'museum', label: 'Museum', sub: 'Donate finds', x: 66.0, w: 5.6, h: 5.4 },
  { id: 'land', label: 'Land Office', sub: 'Choose a site', x: 71.9, w: 4.4, h: 5.4 },
];

/** Headquarters between expeditions: the same diorama renderer, with a street of buildings. */
export class Town {
  readonly world: World;
  private terrain = new TerrainData(TOWN, 4242);
  private character = new Character();
  private player: Player;
  private meshes = new Map<BuildingId, THREE.Mesh>();
  private hover: BuildingId | null = null;
  private t = 0;
  private dir = 1;
  title = false;

  constructor(private engine: Engine, shadows: boolean) {
    this.world = new World(TOWN, this.terrain, 4242, engine, { truck: false, lantern: false, shadows, keepClear: (x, z) => x > 34 && x < 75.5 && z > -7.2 });
    for (const b of TOWN_BUILDINGS) {
      const m = createBuilding(b.id); m.position.set(b.x, 0, -4.7);
      this.world.scene.add(m); this.meshes.set(b.id, m);
    }
    this.player = new Player(52, this.terrain); this.world.scene.add(this.character.group); this.character.setPack(0);
    const rig = engine.rig; rig.limits = [30, 80]; rig.minView = 8; rig.maxView = 40;
    this.fit(); rig.snap();
  }
  get narrow() { return innerWidth < 640 && innerHeight > innerWidth; }
  setHover(id: BuildingId | null) { this.hover = id; }
  setPack(l: 0 | 1 | 2) { this.character.setPack(l); }

  private fit() {
    // Always fit the whole street, whatever the window shape.
    const rig = this.engine.rig;
    // Narrow screens list the buildings below instead, so the camera can stand closer and follow the walker.
    rig.targetView = this.narrow ? 19 / rig.aspect : Math.max(13, 40.5 / rig.aspect); rig.tx = this.narrow ? this.player?.x ?? 52 : 54.8;
    // On the title screen the camera sinks, so the name can lie in the soil. Taller windows see deeper, so it sinks less there.
    if (this.narrow) { rig.ty = rig.targetView * (this.title ? 0.2 : 0.09); return; }
    rig.ty = rig.targetView * Math.max(this.title ? 0.02 : 0.235, 0.55 - 0.317 * (innerWidth / innerHeight));
  }
  update(dt: number) {
    this.t += dt; this.fit();
    if (this.player.x > 72) this.dir = -1; else if (this.player.x < 38) this.dir = 1;
    const target = this.hover ? TOWN_BUILDINGS.find((b) => b.id === this.hover)!.x : null;
    const axis = target !== null ? (Math.abs(target - this.player.x) > 0.3 ? Math.sign(target - this.player.x) : 0) : Math.sin(this.t * 0.35) > 0.1 ? this.dir : 0;
    this.player.update(dt, axis, target !== null ? 1.5 : 0.45, 2);
    this.character.update(dt, { x: this.player.x, y: this.player.y, vx: this.player.vx, facing: this.player.facing, climbing: false, tool: 'none', coil: new THREE.Vector3(), sweeping: false, signal: 0, dig: null, stroke: 0, cheer: 0 });
    for (const [id, m] of this.meshes) { const s = damp(m.scale.x, this.hover === id ? 1.07 : 1, 14, dt); m.scale.setScalar(s); }
    this.engine.rig.update(dt);
    this.world.update(dt, this.engine.rig, this.player.x, this.player.y, 0.32, 0);
  }
  /** Screen rectangle of a building, for its HTML hit area and sign. */
  rect(b: (typeof TOWN_BUILDINGS)[number]) {
    const { rig, width: w, height: h } = this.engine;
    const a = rig.project(new THREE.Vector3(b.x - b.w / 2, b.h, -4.7), w, h), c = rig.project(new THREE.Vector3(b.x + b.w / 2, 0, -3.2), w, h);
    return { x: a.x, y: a.y, w: c.x - a.x, h: c.y - a.y };
  }
  dispose() { this.world.dispose(); this.meshes.forEach((m) => m.geometry.dispose()); }
}
