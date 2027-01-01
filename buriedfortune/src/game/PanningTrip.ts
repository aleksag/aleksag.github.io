import * as THREE from 'three';
import type { AudioEngine } from '../audio/AudioEngine';
import type { Input } from '../core/Input';
import { recordFind } from '../core/profile';
import { clamp, damp } from '../core/rng';
import type { FoundItem, LocationDef, PanDef, Profile } from '../core/types';
import { BALANCE } from '../data/balance';
import { DIGGERS, diggerById } from '../data/equipment';
import { PANNING, panById } from '../data/panning';
import { treasureById } from '../data/treasures';
import type { Engine } from '../rendering/Engine';
import { Character } from '../rendering/models/Character';
import { PanView } from '../rendering/PanView';
import { dustOffer, estimate, has } from '../systems/Economy';
import { cellAt, fillPan, generateRiver, scoopTime, workedOut, type Cell, type Grain, type PanInput, type PanLoad, type River } from '../systems/Panning';
import { Player } from '../systems/Player';
import { TRUCK_X } from '../systems/TreasureGenerator';
import { TerrainData, WATER } from '../world/TerrainData';
import { BAND } from '../world/TerrainMesh';
import { World } from '../world/World';
import { device } from '../core/device';
import type { ExpeditionEvents } from './Expedition';
import { hiddenItem, hidingAt, keepStoryItem } from '../systems/Story';
import { Trail } from './Trail';

export type PanPhase = 'walk' | 'scoop' | 'wash';
export interface PanningFlags { moved: number; scoops: number; shaken: number; settled: boolean; tipped: number; clean: boolean; pans: number; /** Seconds of each movement, and knocks on the rim. */ swirled: number; strokes: number; fanned: number; taps: number }

/** A day on the river. No detector and no digging: read the water, fill the pan, wash it, pick out the gold. */
export class PanningTrip {
  readonly terrain: TerrainData;
  readonly river: River;
  readonly world: World;
  readonly trail: Trail;
  readonly player: Player;
  readonly pan: PanDef;
  readonly bag: FoundItem[] = [];
  readonly flags: PanningFlags = { moved: 0, scoops: 0, shaken: 0, settled: false, tipped: 0, clean: false, pans: 0, swirled: 0, strokes: 0, fanned: 0, taps: 0 };
  readonly duration: number;
  phase: PanPhase = 'walk';
  /** Grams in the vial so far. */
  dust = 0;
  timeLeft: number; elapsed = 0; over = false; atTruck = false;
  cell: Cell | null = null;
  load: PanLoad | null = null;
  /** 0..1 while filling the pan. */
  scooped = 0;
  private spot: Cell | null = null;
  private view: PanView;
  private character = new Character();
  private trowel: number;
  private goal: number | null = null;
  /** Slow average of the pointer. Quick movement around it moves the pan; where it drifts while the button is held sets the tilt. */
  private rest = new THREE.Vector2(); private pressed: number | null = null; private lastKey = -1; private keyHz = 0; private keyAge = 9; private keyWay: 'x' | 'z' | 'round' = 'x';
  private tap = { t: -1, x: 0, y: 0, far: 0 }; private gripped = false; private picked = false;
  private aim: PanInput = { x: 0, z: 0, tilt: 0 }; private hand = new THREE.Vector2();
  private gathering = false; private pickIn = 0; private doneIn = 0; private bite = 0;
  private stepIn = 0; private cheer = 0; private hands = 0; private macro = 0; private zoom = 11;
  private v = new THREE.Vector3();

  constructor(readonly loc: LocationDef, private profile: Profile, private seed: number, private engine: Engine, private input: Input, private audio: AudioEngine, private events: ExpeditionEvents, shadows: boolean) {
    this.pan = panById(profile.pan); this.trowel = scoopTime(diggerById(profile.digger));
    this.terrain = new TerrainData(loc, seed); this.river = generateRiver(loc, seed, profile.day, !profile.panningTaught);
    this.world = new World(loc, this.terrain, seed, engine, { truck: true, lantern: has(profile, 'batteries'), shadows, river: this.river, keepClear: (x, z) => (x > 0 && x < 9) || z > -7.6 });
    this.trail = new Trail(loc.id, profile, this.world, null, audio, events);
    const spot = hidingAt(profile, loc.id), cell = spot && cellAt(this.river, spot.x); if (spot && cell) { cell.item = hiddenItem(spot, loc, profile.day, seed); this.spot = cell; }
    this.player = new Player(7.4, this.terrain);
    this.duration = loc.duration; this.timeLeft = loc.duration + (has(profile, 'batteries') ? BALANCE.lanternSeconds : 0);
    const c = this.character; c.setPack(has(profile, 'backpack2') ? 2 : has(profile, 'backpack1') ? 1 : 0); c.setDigger(DIGGERS[0]); c.setPan(this.pan);
    this.view = new PanView(this.pan, engine.env); this.world.scene.add(c.group, this.view.group);
    const rig = engine.rig; rig.limits = [0, this.terrain.width]; rig.tripView(); this.follow(); rig.snap();
    audio.setAmbience(loc.theme.ambience);
  }

  get allFinds() { return this.bag; }
  get dustValue() { return dustOffer({ ...this.profile, dust: this.dust }); }
  get estimatedValue() { return this.dustValue + this.bag.reduce((a, i) => { const [lo, hi] = estimate(this.profile, i); return a + (lo + hi) / 2; }, 0); }
  get dayProgress() { return clamp(this.elapsed / this.duration); }
  get night() { return clamp((this.elapsed - this.duration) / 8); }
  get canFill() { return this.phase === 'walk' && !!this.cell && !workedOut(this.cell); }

  private follow() { const rig = this.engine.rig; rig.tx = this.player.x + this.player.facing * 1.2; rig.ty = this.player.y * 0.4 + 0.15 + rig.view * 0.1; }

  key(code: string) {
    if (code === 'KeyT' && this.phase === 'wash') this.knock();
    if (this.phase === 'wash') this.stroke(['KeyA', 'KeyW', 'KeyD', 'KeyS'].indexOf(code.replace('ArrowLeft', 'KeyA').replace('ArrowUp', 'KeyW').replace('ArrowRight', 'KeyD').replace('ArrowDown', 'KeyS')));
    if (code === 'KeyR' && this.phase === 'walk') this.trail.use();
    if (code !== 'KeyE') return;
    if (this.phase === 'wash') { this.collect(); } else if (this.phase === 'walk') { if (this.atTruck) this.finish('home'); else this.fill(); }
  }
  /** Keys by turns move the pan: A and D from side to side, W and S to and fro, and all four in a ring swirl it. */
  private stroke(k: number) {
    if (k < 0) return; const last = this.lastKey; if (last === k) return; const turn = last >= 0 && (k + last) % 2 === 1;
    this.keyWay = turn ? 'round' : k % 2 ? 'z' : 'x'; this.keyHz = last < 0 ? 0 : Math.min(2.6, (turn ? 0.25 : 0.5) / Math.max(0.08, this.keyAge)); this.keyAge = 0; this.lastKey = k;
  }
  /** What E does to the pan right now. */
  get handy(): 'pick' | 'empty' { return this.sorted && this.load!.gold.some((g) => this.load!.visible(g)) ? 'pick' : 'empty'; }
  private knock() { if (!this.load?.tap()) return; this.flags.taps++; this.audio.knock(); }
  finish(reason: 'home' | 'time') { if (this.over) return; this.over = true; this.audio.setPan(0, 0); this.events.finished(reason); }

  /** Start filling the pan where the player stands. */
  fill() {
    if (this.phase !== 'walk') return;
    if (!this.cell) return;
    if (workedOut(this.cell)) { this.audio.deny(); this.events.toast('Down to bare rock here. Move along.', 'bad'); return; }
    this.phase = 'scoop'; this.scooped = 0; this.bite = 0; this.goal = null; this.player.vx = 0;
  }
  private startWash() {
    const cell = this.cell!, deep = cell.taken / 2, colors = this.loc.layers.slice(0, 3).map((l) => l.color);
    this.load = fillPan(cell, this.pan, this.seed * 31 + this.flags.pans, has(this.profile, 'sieve'));
    if (cell.taken === 1) this.world.clearBlackSand(cell.x);
    if (cell === this.spot && cell.taken === 1) this.events.toast('There are old boards under the gravel here.', 'info');
    this.phase = 'wash'; this.gathering = false; this.warned = this.tipped = 0; this.doneIn = 0; this.pressed = null; this.keyHz = 0; this.input.mouse.down = this.input.mouse.tapped = false;
    this.zoom = this.engine.rig.targetView; this.flags.scoops++;
    this.view.begin(this.load, this.seed + this.flags.pans, [...colors, 0x8c867e, 0xa8a197, 0x6d6964, 0xb59a78, deep > 0.6 ? 0x5b626b : 0x9c8b70]);
  }
  private warned = 0;
  /** Seconds the pan has been tipped without a break. */
  tipped = 0;
  /** Fingers can only pick dust out of a washed pan, or from the edge of sand that has been fanned out. In gravel they find nothing smaller than a good flake. */
  private canPick(g: Grain) { return this.sorted || !!g.item || g.grams > 0.5; }
  private get sorted() { const l = this.load!; return l.clean || (l.back && l.light < PANNING.fanned); }
  /** Pick out what lies open. Gold still under black sand is only thrown away if the player insists. */
  private collect() {
    const load = this.load!; if (this.sorted && load.gold.some((g) => load.visible(g))) { this.gathering = true; return; }
    if ((!load.clean || load.gold.length) && this.warned <= 0) { this.warned = 4; this.audio.deny(); this.events.toast(load.clean ? `There may be gold under the black sand. ${device.touch ? 'Tap' : 'Press E'} again to throw it out.` : `The pan is not washed out yet. ${device.touch ? 'Tap' : 'Press E'} again to empty it.`, 'info'); return; }
    this.empty();
  }
  /** Tip out whatever is left and move on. */
  private empty() {
    const load = this.load!, got = load.taken, cell = this.cell!, left = load.gold.length > 0 && !load.clean, lost = load.lost + (left ? 0 : load.gold.reduce((a, g) => a + g.grams, 0));
    cell.results.push(got); this.flags.pans++; this.profile.stats.panned += got; this.load = null; this.phase = 'walk'; this.view.end(); this.audio.setPan(0, 0); this.audio.splash(1);
    this.engine.rig.targetView = this.zoom;
    this.events.toast(left && !got ? 'Emptied the pan.' : `${got.toFixed(1)} g from this pan.${lost > 0.15 ? ` ${lost.toFixed(1)} g washed away.` : ''}`, got > 0 ? 'good' : 'info');
  }

  private take(f: Grain) {
    const at = this.view.positionOf(f, this.v).clone(); f.state = 'taken';
    if (!f.item) { this.dust += f.grams; this.audio.gold(f.grams); return; }
    const item = f.item, def = treasureById(item.defId);
    if (def.story) { keepStoryItem(this.profile, def.id); this.audio.pickup(); this.audio.fanfare('rare'); this.cheer = 1; this.events.kept(item); return; }
    this.bag.push(item); if (has(this.profile, 'appraisalKit')) item.appraised = true;
    const [lo, hi] = estimate(this.profile, item), isNew = recordFind(this.profile, item, Math.round((lo + hi) / 2), def.name);
    this.audio.pickup(); this.audio.fanfare(def.rarity); this.cheer = 1;
    this.world.glow.burst({ x: at.x, y: at.y, z: at.z, count: 26, colors: [0xffd75a, 0xfff3b8, 0xffa93a], speed: 1.4, up: 2.4, size: 0.07, life: 0.9, gravity: 5 });
    this.events.found(item, isNew);
  }

  update(dt: number) {
    if (this.over) return;
    this.elapsed += dt; this.timeLeft -= dt;
    if (this.timeLeft <= 0) { this.timeLeft = 0; this.finish('time'); return; }
    this.trail.update(this.player.x); this.atTruck = this.player.x < TRUCK_X + 3.4; this.cheer = Math.max(0, this.cheer - dt);
    if (this.phase === 'wash') this.updateWash(dt); else this.updateWalk(dt);
    this.follow(); this.render(dt);
  }

  private aimX() { const m = this.input.mouse, e = this.engine; return e.rig.unproject(m.x, m.y, e.width, e.height, -BAND / 2).x; }
  private updateWalk(dt: number) {
    const p = this.player, inp = this.input, wet = this.terrain.heightAt(p.x) < WATER - 0.06;
    let axis = this.phase === 'scoop' ? 0 : inp.axis;
    if (inp.mouse.down || inp.mouse.tapped) { inp.mouse.tapped = false; if (this.phase === 'walk') { const c = cellAt(this.river, this.aimX()); this.goal = c ? c.x : clamp(this.aimX(), 5, this.terrain.width - 3); } }
    if (axis) this.goal = null;
    if (this.goal !== null) {
      const d = this.goal - p.x;
      if (Math.abs(d) > 0.12) axis = Math.sign(d); else { const hold = !inp.mouse.down; if (hold) { this.goal = null; if (this.cell && !workedOut(this.cell)) this.fill(); } }
    }
    p.update(dt, axis, wet ? 0.8 : 1, BALANCE.player.climb); this.flags.moved += Math.abs(p.vx) * dt; this.cell = cellAt(this.river, p.x);
    if (Math.abs(p.vx) > 0.6) {
      this.stepIn -= Math.abs(p.vx) * dt;
      if (this.stepIn <= 0) { this.stepIn = 0.87; if (wet) { this.audio.wade(); this.spray(p.x + p.facing * 0.15, 7, 1.3); } else this.audio.step(false); }
    }
    if (this.phase !== 'scoop') return;
    const before = Math.floor(this.scooped * 3); this.scooped += dt / this.trowel;
    if (Math.floor(this.scooped * 3 + 0.35) > this.bite) { this.bite++; this.audio.scoop(); const x = this.digX; this.terrain.carve(x, 0.62, 0.075, 0, 0); this.spray(x, 8, 1.8); this.world.dirt.burst({ x, y: this.terrain.heightAt(x) + 0.1, count: 5, colors: [this.loc.layers[Math.min(2, this.cell!.taken)].color, 0x6f665a], speed: 0.9, up: 2, size: 0.09, life: 0.5 }); }
    this.terrain.settle(3);
    if (this.scooped >= 1 && before >= 2) this.startWash();
  }
  private get digX() { return this.player.x + this.player.facing * 0.42; }
  private spray(x: number, count: number, up: number) { this.world.glow.burst({ x, y: WATER + 0.03, count, colors: [0xc9dcd9, 0xe9f3f1, 0x9fbdb9], speed: 0.9, up, size: 0.05, life: 0.4, gravity: 9, spread: 0.3 }); }

  /** The pan goes where the hand goes. Keyboard: A and D in turn shake it, Space tips it. */
  private readHands(dt: number) {
    const m = this.input.mouse, keys = this.input.keys, a = this.aim, R = this.view.radius(this.engine.rig, this.engine.height), ready = this.view.presence > 0.93;
    // A finger takes hold of the pan wherever it lands, and lets it swing back when it lifts.
    const grip = m.finger && m.inside; if (grip && !this.gripped) { this.rest.set(m.x, m.y); this.picked = false; } this.gripped = grip;
    if (!ready || !m.inside) { this.rest.set(m.x, m.y); this.hand.set(damp(this.hand.x, 0, 8, dt), damp(this.hand.y, 0, 8, dt)); }
    else { this.rest.x = damp(this.rest.x, m.x, 1.6, dt); this.rest.y = damp(this.rest.y, m.y, 1.6, dt); this.hand.set((m.x - this.rest.x) / R, ((m.y - this.rest.y) / R) * 1.2).multiplyScalar(PANNING.hand); }
    a.x = this.hand.x; a.z = this.hand.y;
    this.keyAge += dt; if (this.keyAge > 0.6) this.keyHz = damp(this.keyHz, 0, 7, dt); if (this.keyAge > 1.5) this.lastKey = -1;
    this.hands += this.keyHz * 6.283 * dt;
    // A quick click on a big stone lifts it out, and anywhere else knocks the rim. Anything longer tips the pan.
    if (ready && m.down) { if (this.tap.t < 0) this.tap = { t: 0, x: m.x, y: m.y, far: 0 }; this.tap.t += dt; this.tap.far = Math.max(this.tap.far, Math.hypot(m.x - this.tap.x, m.y - this.tap.y)); }
    else if (this.tap.t >= 0 || (ready && m.tapped)) {
      const quick = this.tap.t < 0.2 && this.tap.far < 8, e = this.engine, s = ready && quick ? this.view.stoneAt((p) => e.rig.project(p, e.width, e.height), m.x, m.y) : null; this.tap.t = -1; this.tap.far = 0;
      if (s) { s.state = 'taken'; this.audio.lost(0.6); } else if (ready && quick && !(m.finger && this.picked)) this.knock();
    }
    const held = ready && m.down && !m.finger && (this.tap.t > 0.13 || this.tap.far >= 8), key = keys.has('Space'), back = (ready && m.back) || keys.has('KeyF');
    if (this.keyHz > 0.2) { const w = Math.min(1, this.keyHz) * (key || back ? 0.1 : 0.19), way = this.keyWay; if (way !== 'z') a.x += Math.cos(this.hands) * w; if (way !== 'x') a.z += Math.sin(this.hands) * w; }
    if (held) { this.pressed ??= this.rest.y; a.tilt = clamp(0.5 + ((this.rest.y - this.pressed) / R) * 0.9, 0.2, 1); } else { this.pressed = null; a.tilt = back ? PANNING.lean : key ? (this.load!.clean ? 0.62 : 0.54) : 0; }
    const lever = ready ? this.input.lever : 0; if (lever > 0.12) a.tilt = 0.2 + 0.8 * lever; else if (lever < -0.2) a.tilt = PANNING.lean;
  }
  private updateWash(dt: number) {
    const load = this.load!, inp = this.input, F = this.flags; this.player.update(dt, 0, 1, BALANCE.player.climb); this.readHands(dt); inp.mouse.tapped = false;
    if (this.gathering) { this.aim.x = this.aim.z = 0; this.aim.tilt = load.back ? PANNING.lean : 0; }
    const wasClean = load.clean, lost = load.step(dt, this.aim); this.tipped = load.tip > 0.15 ? this.tipped + dt : 0; this.warned = load.clean && !wasClean ? 0 : this.warned - dt; this.hands += load.motion * 3 * dt;
    this.audio.setPan(clamp(load.motion / 1.6) * (0.3 + load.light * 0.7), clamp(load.flow / 1.6));
    const move = load.technique; if (move === 'swirl') F.swirled += dt; if (move === 'shake') F.strokes += dt; if (move === 'fan') F.fanned += dt;
    F.shaken += load.loose > 0.6 && Math.abs(load.tip) < 0.15 ? dt : 0; if (F.shaken > 2.5) F.settled = true; F.tipped = Math.max(F.tipped, 1 - load.light); if (load.clean) F.clean = true;
    for (const f of lost) { this.audio.lost(f.grams); if (f.item && treasureById(f.item.defId).story) this.events.toast('Something heavy went back in the river. It will have settled in the same place by your next trip.', 'bad'); }
    // Anything lying open can be picked out while the pan is held still, level or leaned back.
    this.pickIn -= dt; const e = this.engine, still = load.tip < 0.12 && load.motion < 0.4;
    const hit = this.gathering ? (still ? load.gold.find((g) => load.visible(g)) ?? null : null) : still && inp.mouse.inside ? this.view.pick((p) => e.rig.project(p, e.width, e.height), inp.mouse.x, inp.mouse.y, inp.mouse.finger ? 36 : 24, (g) => this.canPick(g)) : null;
    if (hit && this.pickIn <= 0) { this.pickIn = this.gathering ? 0.24 : 0.09; this.warned = 0; this.picked = true; this.take(hit); if (this.over) return; }
    if (this.gathering && still && !hit) this.gathering = false;
    if (load.clean && !load.gold.length && (this.doneIn += dt) > 0.5) this.empty();
  }

  /** Visual update only. Also runs while the game is paused behind a reveal. */
  render(dt: number) {
    const p = this.player, washing = this.phase === 'wash', rig = this.engine.rig, post = this.engine.post, cur = this.world.cursor, mat = cur.material as THREE.MeshBasicMaterial;
    const aim = cellAt(this.river, this.input.mouse.inside ? this.aimX() : -9), mark = this.phase === 'walk' ? aim ?? this.cell : null;
    cur.visible = !!mark; if (mark) { cur.position.set(mark.x, Math.max(WATER, this.terrain.heightAt(mark.x)) + 0.03, -1.15); cur.scale.setScalar(PANNING.cell * 0.48); mat.color.set(workedOut(mark) ? 0xff6a4a : 0xfff6dc); mat.opacity = mark === this.cell ? 0.95 : 0.45; }
    if (washing) rig.targetView = 8.2;
    this.character.update(dt, {
      x: p.x, y: p.y, vx: p.vx, facing: p.facing, climbing: p.climbing, tool: this.phase === 'scoop' ? 'dig' : 'none', coil: this.v, sweeping: false, signal: 0,
      dig: this.phase === 'scoop' ? new THREE.Vector3(this.digX, this.terrain.heightAt(this.digX), -1.0) : null, stroke: this.phase === 'scoop' ? (this.scooped * 3) % 1 : 0, cheer: this.cheer,
      pan: washing ? 'wash' : this.phase === 'scoop' ? 'scoop' : 'carry', swirl: this.hands,
    });
    this.audio.night = this.night; rig.update(dt);
    this.view.update(dt, rig, 1 - this.night);
    this.macro = this.view.presence; post.macro = clamp(this.macro * 1.4); post.focus = rig.camera.position.distanceTo(this.view.group.position) + 3;
    this.world.lampAt = this.macro > 0.3 ? this.v.copy(this.view.group.position).add(new THREE.Vector3(-1.5, 3.4, 1.4)).clone() : null;
    this.world.update(dt, rig, p.x, p.y, this.dayProgress, this.night);
  }
  dispose() { this.audio.setPan(0, 0); this.engine.post.macro = 0; this.view.dispose(); this.world.dispose(); }
}
