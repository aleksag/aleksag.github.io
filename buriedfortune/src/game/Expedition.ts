import * as THREE from 'three';
import type { AudioEngine } from '../audio/AudioEngine';
import type { Input } from '../core/Input';
import { recordFind } from '../core/profile';
import { Rng, clamp } from '../core/rng';
import type { DetectorDef, DiggerDef, FoundItem, LocationDef, Profile } from '../core/types';
import { BALANCE } from '../data/balance';
import { DIGGERS, detectorById, diggerById } from '../data/equipment';
import type { Engine } from '../rendering/Engine';
import { Character } from '../rendering/models/Character';
import { beepInterval, sense, THRESHOLD, type Reading } from '../systems/Detection';
import { capacity, estimate, has, slotsUsed } from '../systems/Economy';
import { COLLECT_EXPOSURE, digStroke, dropUndermined, exposure, strokeDuration } from '../systems/Excavation';
import { Player } from '../systems/Player';
import { generateDeposit, TRUCK_X, type Buried, type Deposit } from '../systems/TreasureGenerator';
import { TerrainData } from '../world/TerrainData';
import { BAND } from '../world/TerrainMesh';
import { World } from '../world/World';
import type { Hiding, Landmark } from '../data/story';
import { buryStory, keepStoryItem } from '../systems/Story';
import { Trail } from './Trail';

export type ToolSlot = 'detector' | 'digger' | 'trowel';
export interface ExpeditionEvents {
  found(item: FoundItem, isNew: boolean): void;
  /** A piece of the trail has been picked up, or a landmark looked at. */
  kept(item: FoundItem): void;
  read(l: Landmark): void;
  toast(text: string, tone?: 'good' | 'bad' | 'info'): void;
  finished(reason: 'home' | 'time'): void;
}
export interface TutorialFlags { moved: number; swept: number; heard: boolean; dug: number; collected: number }
export interface Pinpoint { dx: number; dy: number; closeness: number }

/** One outing: owns the world, applies player input to the simulation and raises events for the UI. */
export class Expedition {
  readonly terrain: TerrainData;
  readonly deposit: Deposit;
  readonly world: World;
  readonly player: Player;
  readonly trail: Trail;
  readonly character = new Character();
  readonly detector: DetectorDef;
  readonly digger: DiggerDef;
  readonly flags: number[] = [];
  readonly bag: FoundItem[] = [];
  readonly truck: FoundItem[] = [];
  readonly tutorial: TutorialFlags = { moved: 0, swept: 0, heard: false, dug: 0, collected: 0 };
  readonly duration: number;
  tool: ToolSlot = 'detector';
  timeLeft: number;
  elapsed = 0;
  reading: Reading;
  sweeping = false;
  discriminate = false;
  pinpoint: Pinpoint | null = null;
  nearest: Buried | null = null;
  atTruck = false;
  holes = 0;
  over = false;
  private coil = new THREE.Vector3();
  private beepIn = 0;
  private pinIn = 0;
  private stroke = 0;
  private digging = false;
  private struck = false;
  private cheer = 0;
  private stepIn = 0;
  private lastHoleX = -99;
  private lastWarn = 0;
  private uncovered = new Set<Buried>();
  private spot: Hiding | null; private disturbed = false;
  private rand: () => number;

  constructor(readonly loc: LocationDef, private profile: Profile, seed: number, private engine: Engine, private input: Input, private audio: AudioEngine, private events: ExpeditionEvents, shadows: boolean) {
    this.detector = detectorById(profile.detector); this.digger = diggerById(profile.digger);
    this.terrain = new TerrainData(loc, seed);
    this.deposit = generateDeposit(loc, this.terrain, seed, profile.day, !profile.tutorialDone);
    const { spot, slab } = buryStory(profile, loc, this.terrain, this.deposit, seed); this.spot = spot; if (slab) this.terrain.obstacles.push(slab);
    this.terrain.populateObstacles(new Rng(seed + 7), (x, y, r) => this.deposit.buried.some((b) => Math.hypot(b.x - x, b.y - y) < r + b.def.size));
    this.world = new World(loc, this.terrain, seed, engine, { truck: true, lantern: has(profile, 'batteries'), shadows, keepClear: (x) => x > 0 && x < 9 });
    this.trail = new Trail(loc.id, profile, this.world, slab, audio, events);
    this.player = new Player(7.4, this.terrain);
    this.duration = loc.duration; this.timeLeft = loc.duration + (has(profile, 'batteries') ? BALANCE.lanternSeconds : 0);
    this.character.setPack(has(profile, 'backpack2') ? 2 : has(profile, 'backpack1') ? 1 : 0);
    this.character.setDetector(this.detector); this.character.setDigger(this.digger);
    this.world.scene.add(this.character.group);
    this.reading = this.senseAt(this.player.x, this.player.y);
    const r = new Rng(seed + 3); this.rand = () => r.next();
    const rig = engine.rig; rig.limits = [0, this.terrain.width]; rig.tripView();
    this.follow(); rig.snap();
    audio.setAmbience(loc.theme.ambience);
  }

  get activeDigger() { return this.tool === 'trowel' ? DIGGERS[0] : this.digger; }
  get capacity() { return capacity(this.profile); }
  get slots() { return slotsUsed(this.bag); }
  get allFinds() { return [...this.truck, ...this.bag]; }
  get estimatedValue() { return this.allFinds.reduce((a, i) => { const [lo, hi] = estimate(this.profile, i); return a + (lo + hi) / 2; }, 0); }
  get dayProgress() { return clamp(this.elapsed / this.duration); }
  get night() { return Math.max(this.loc.theme.gloom ?? 0, clamp((this.elapsed - this.duration) / 8)); }

  private senseAt(x: number, y: number) {
    return sense(x, y, this.deposit.buried, this.deposit.hotRocks, { detector: this.detector, mineralization: this.loc.mineralization, discriminate: this.discriminate, mineralScanner: has(this.profile, 'mineralScanner'), time: this.elapsed });
  }
  private follow() {
    const rig = this.engine.rig;
    rig.tx = this.player.x + this.player.facing * 1.2;
    // Ground sits a little above the middle; the view sinks with the player in deep pits.
    // On tall screens the controls fill the bottom, so everything moves up.
    const ground = this.terrain.originalAt(this.player.x), up = rig.aspect < 0.7 ? 0.065 : 0;
    rig.ty = ground * 0.5 + this.player.y * 0.5 - rig.view * (0.02 + up) - (ground - this.player.y) * 0.25;
  }

  setTool(t: ToolSlot) {
    if (this.tool === t) return;
    this.tool = t; this.stroke = 0; this.digging = false; this.audio.setMotor(false); this.audio.click();
    if (t !== 'detector') this.character.setDigger(this.activeDigger);
  }

  key(code: string) {
    if (code === 'Digit1') this.setTool('detector');
    else if (code === 'Digit2') this.setTool('digger');
    else if (code === 'Digit3') this.setTool('trowel');
    else if (code === 'KeyQ') this.toggleDiscrimination();
    else if (code === 'KeyF') this.plantFlag();
    else if (code === 'KeyE') { if (this.nearest) this.collect(this.nearest); else if (!this.trail.use() && this.atTruck) this.finish('home'); }
    else if (code === 'KeyR') this.trail.use();
  }
  toggleDiscrimination() {
    if (!this.detector.canDiscriminate) { this.events.toast('This detector can\'t tell metals apart.', 'info'); return; }
    this.discriminate = !this.discriminate; this.audio.click();
    this.events.toast(this.discriminate ? 'Iron muted. That includes iron relics.' : 'All metals on.', 'info');
  }
  plantFlag() {
    const x = this.tool === 'detector' ? this.coil.x : this.player.x;
    if (this.flags.length >= 12 || this.flags.some((f) => Math.abs(f - x) < 0.5)) return;
    this.flags.push(x); this.world.flag(x, this.flags.length); this.audio.click();
  }

  finish(reason: 'home' | 'time') {
    if (this.over) return;
    this.over = true; this.audio.setMotor(false); this.events.finished(reason);
  }

  collect(b: Buried) {
    if (b.collected) return;
    if (b.def.story) {
      b.collected = true; this.nearest = null; keepStoryItem(this.profile, b.def.id); this.audio.pickup(); this.audio.fanfare('rare'); this.cheer = 1.6;
      this.world.glow.burst({ x: b.x, y: b.y + 0.2, count: 60, colors: [0xffd75a, 0xfff3b8, 0xffa93a], speed: 3, up: 5, size: 0.13, life: 1.4, gravity: 7 }); this.events.kept(b.item); return;
    }
    if (this.slots + b.def.slots > this.capacity) {
      this.warn(b.def.slots > this.capacity ? 'Too big for your backpack.' : 'Backpack full. Drop something or unload at the truck.');
      return;
    }
    b.collected = true; this.nearest = null; this.bag.push(b.item); this.tutorial.collected++;
    if (has(this.profile, 'appraisalKit')) b.item.appraised = true;
    const [lo, hi] = estimate(this.profile, b.item), isNew = recordFind(this.profile, b.item, Math.round((lo + hi) / 2), b.def.name);
    const rarity = b.def.rarity, big = rarity === 'rare' || rarity === 'legendary';
    this.audio.pickup(); this.audio.fanfare(rarity);
    if (rarity !== 'junk') {
      this.cheer = big ? 1.6 : 0.7;
      this.world.glow.burst({ x: b.x, y: b.y + 0.2, count: big ? 70 : 22, colors: [0xffd75a, 0xfff3b8, 0xffa93a], speed: big ? 3.4 : 1.8, up: big ? 6 : 3.4, size: 0.14, life: big ? 1.6 : 0.9, gravity: 7 });
    }
    if (big) this.engine.rig.addShake(rarity === 'legendary' ? 0.5 : 0.25);
    this.events.found(b.item, isNew);
  }
  dropFromBag(uid: string) { const i = this.bag.findIndex((x) => x.uid === uid); if (i >= 0) this.bag.splice(i, 1); }

  private warn(text: string) {
    if (this.elapsed - this.lastWarn < 1.6 && this.lastWarn) return;
    this.lastWarn = this.elapsed; this.audio.deny(); this.events.toast(text, 'bad');
  }

  /** Ground x under the pointer. The camera only tilts, so any depth plane gives the same x. */
  private aimX() { const m = this.input.mouse, e = this.engine; return e.rig.unproject(m.x, m.y, e.width, e.height, -BAND / 2).x; }

  update(dt: number) {
    if (this.over) return;
    this.elapsed += dt; this.timeLeft -= dt;
    if (this.timeLeft <= 0) { this.timeLeft = 0; this.finish('time'); return; }
    const p = this.player, inp = this.input;
    if (inp.sweep && this.tool !== 'detector') this.setTool('detector');
    const aim = clamp(this.aimX(), 1, this.terrain.width - 1);
    let axis = inp.axis;
    let wantsDig = (inp.mouse.down || inp.mouse.tapped) && !inp.sweep;
    inp.mouse.tapped = false;
    if (wantsDig && this.stroke === 0) {
      const hovered = this.hoveredFind();
      if (hovered) { this.collect(hovered); inp.mouse.down = false; wantsDig = false; }
    }
    if (wantsDig && this.tool === 'detector') this.setTool('digger');
    const tool = this.activeDigger;

    let inReach = false;
    if (wantsDig) {
      const dx = aim - p.x, drop = p.y - this.terrain.heightAt(aim);
      const reach = Math.abs(drop) > 1.1 ? 0.4 : BALANCE.player.reach;
      inReach = Math.abs(dx) <= reach;
      if (!axis && !inReach) axis = Math.sign(dx);
      if (axis) inReach = false;
    }

    this.sweeping = inp.sweep && !wantsDig;
    const climb = has(this.profile, 'gloves') ? BALANCE.player.climbGloves : BALANCE.player.climb;
    p.update(dt, axis, this.sweeping ? BALANCE.player.detectSpeed : 1, climb);
    this.tutorial.moved += Math.abs(p.vx) * dt;
    if (Math.abs(p.vx) > 0.6) { this.stepIn -= Math.abs(p.vx) * dt; if (this.stepIn <= 0) { this.stepIn = 0.87; this.audio.step(this.loc.maxSlope < 2); if (this.loc.maxSlope < 2) this.world.dirt.burst({ x: p.x, y: p.y + 0.05, count: 2, colors: [this.loc.layers[0].color], speed: 0.5, up: 0.8, size: 0.08, life: 0.4 }); } }

    this.updateDigging(dt, wantsDig && inReach, aim, tool);
    this.terrain.settle(5);
    dropUndermined(this.terrain, this.deposit.buried, dt);
    this.updateFinds();
    this.updateDetector(dt);
    this.updateTruck(); this.trail.update(p.x);
    this.cheer = Math.max(0, this.cheer - dt);
    this.follow();
    this.render(dt, aim, wantsDig && inReach);
  }

  private hoveredFind(): Buried | null {
    const m = this.input.mouse, e = this.engine;
    for (const b of this.deposit.buried) {
      if (b.collected || Math.abs(b.x - this.player.x) > 2.2 || exposure(this.terrain, b) < COLLECT_EXPOSURE) continue;
      const s = e.rig.project(new THREE.Vector3(b.x, b.y, -1.15), e.width, e.height);
      if (Math.hypot(s.x - m.x, s.y - m.y) < Math.max(m.finger ? 38 : 26, (b.def.size * e.height) / e.rig.view * 1.2)) return b;
    }
    return null;
  }

  private updateDigging(dt: number, active: boolean, aim: number, tool: DiggerDef) {
    const p = this.player, S = BALANCE.stamina;
    if (tool.powered) this.audio.setMotor(active);
    if (!active && this.stroke === 0) { this.digging = false; p.stamina = Math.min(S.max, p.stamina + S.regen * dt); return; }
    this.digging = true;
    // A stroke that has started always completes, so quick clicks still dig.
    this.stroke += dt / strokeDuration(tool, p.stamina);
    if (!this.struck && this.stroke >= 0.72) {
      this.struck = true;
      const x = clamp(aim, p.x - BALANCE.player.reach, p.x + BALANCE.player.reach);
      this.strike(x, tool);
    }
    if (this.stroke >= 1) { this.stroke = 0; this.struck = false; }
  }

  private strike(x: number, tool: DiggerDef) {
    const p = this.player, t = this.terrain;
    if (x < 8.6) { this.warn('Too close to the truck to dig.'); return; }
    const before = t.depthAt(x);
    if (this.spot && !this.disturbed && before > 0.3 && Math.abs(x - this.spot.x) < 1.4) { this.disturbed = true; this.events.toast('This soil has been dug before.', 'info'); }
    const r = digStroke(t, this.deposit.buried, x, tool, this.rand);
    if (r.removed > 0.001) this.tutorial.dug++;
    p.stamina = Math.max(0, p.stamina - tool.stamina * (has(this.profile, 'gloves') ? 0.6 : 1));
    if (before < 0.1 && Math.abs(x - this.lastHoleX) > 1) { this.holes++; this.lastHoleX = x; this.profile.stats.holes++; }
    const color = this.loc.layers[r.layer].color, y = t.heightAt(x);
    if (r.hit) {
      this.audio.clank(); this.world.nudgeObstacle(r.hit);
      this.world.glow.burst({ x, y: y + 0.1, count: 5, colors: r.hit.kind === 'rock' ? [0xfff0b0, 0xffc04a] : [0xd2a878], speed: 2, up: 2, size: 0.07, life: 0.3 });
      if (r.broke) { this.world.removeObstacle(r.broke); this.audio.crumble(); this.engine.rig.addShake(0.16); }
      else if (r.hit.slab) this.warn('A cut slab with five rings on it. No tool will break it.');
      else if (tool.rockPower < 1 && r.hit.kind === 'rock') this.warn('Rock. Dig around it, or buy a shovel that breaks stone.');
    } else this.audio.dig(r.layer, tool.powered);
    const amount = tool.powered ? 5 : 7 + Math.round(tool.radius * 14);
    this.world.dirt.burst({ x, y: y + 0.12, count: amount, colors: [color, color, before < 0.1 ? this.loc.theme.grass[0] : 0x3d2c20], speed: 1.8 + tool.radius, up: 3.1 + Math.min(1.8, before * 0.6), size: 0.13 + tool.radius * 0.07, life: 0.85, spread: tool.radius });
    if (r.removed > 0) this.world.spoil(x, r.removed, color);
    if (tool.id === 's6') this.engine.rig.addShake(0.07);
    if (r.tooDeep) this.warn(`Too deep for the ${tool.name}. You need a longer tool.`);
    for (const b of r.damaged) {
      if (b.def.rarity === 'junk' || b.def.story) { this.audio.clank(); continue; }
      this.audio.damage(); this.warn('You damaged a find. Use the trowel (3) up close.');
      this.world.glow.burst({ x: b.x, y: b.y + 0.1, count: 8, colors: [0xff6a4a, 0xffb090], speed: 2, up: 2.4, size: 0.08, life: 0.4 });
    }
  }

  private updateFinds() {
    this.nearest = null;
    let best = 1.9;
    for (const b of this.deposit.buried) {
      if (b.collected || Math.abs(b.x - this.player.x) > 6) continue;
      const e = exposure(this.terrain, b);
      if (e > 0.12 && !this.uncovered.has(b)) { this.uncovered.add(b); this.audio.uncover(); }
      const d = Math.abs(b.x - this.player.x);
      if (e >= COLLECT_EXPOSURE && d < best) { best = d; this.nearest = b; }
    }
    this.world.syncFinds(this.deposit.buried, this.engine.rig.x);
  }

  private updateDetector(dt: number) {
    const p = this.player;
    const cx = clamp(p.x + p.facing * 0.98 + (this.sweeping ? Math.sin(this.elapsed * 4.2) * 0.42 : 0), 0.6, this.terrain.width - 0.6);
    this.coil.set(cx, this.terrain.heightAt(cx) + 0.06, -1.05);
    // Never let the coil dive into a pit the player is standing above.
    this.coil.y = Math.max(this.coil.y, p.y - 1.05);
    if (this.tool === 'detector' && this.sweeping) {
      this.reading = this.senseAt(this.coil.x, this.coil.y);
      this.tutorial.swept += dt;
      this.beepIn -= dt;
      const s = this.reading.strength;
      if (s >= THRESHOLD) {
        if (s > 0.35) this.tutorial.heard = true;
        this.beepIn = Math.min(this.beepIn, beepInterval(s));
        if (this.beepIn <= 0) { this.beepIn = beepInterval(s); this.audio.beep(this.reading); this.world.pulse(this.coil.x, this.coil.y, s, this.reading.flaggedFalse ? 0x9aa4ad : undefined); }
      }
    } else this.reading = { ...this.reading, strength: 0, label: '', id: null, depth: null, size: null, flaggedFalse: false, rejected: false };

    this.pinpoint = null;
    if (this.tool !== 'detector' && has(this.profile, 'pinpointer')) {
      const ax = clamp(this.aimX(), p.x - BALANCE.player.reach, p.x + BALANCE.player.reach), ay = this.terrain.heightAt(ax);
      let best = 1.4;
      for (const b of this.deposit.buried) {
        if (b.collected || b.def.silent) continue;
        const dx = b.x - ax, dy = b.y - ay, d = Math.hypot(dx, dy);
        if (d < best) { best = d; this.pinpoint = { dx, dy, closeness: 1 - d / 1.4 }; }
      }
      if (this.pinpoint) { this.pinIn -= dt; if (this.pinIn <= 0) { this.pinIn = 0.1 + 0.55 * (1 - this.pinpoint.closeness); this.audio.pinpoint(this.pinpoint.closeness); } }
    }
  }

  private updateTruck() {
    this.atTruck = this.player.x < TRUCK_X + 3.4;
    if (this.atTruck && this.bag.length && this.elapsed > 2 && this.player.x < TRUCK_X + 2.4) {
      this.truck.push(...this.bag); this.bag.length = 0; this.audio.pickup(); this.events.toast('Unloaded into the truck.', 'good');
    }
  }

  /** Visual update only. Also runs while the game is paused behind a reveal. */
  render(dt: number, aim = this.player.x, digging = false) {
    const p = this.player, showCursor = this.tool !== 'detector' && this.input.mouse.inside;
    const cur = this.world.cursor, mat = cur.material as THREE.MeshBasicMaterial;
    cur.visible = showCursor && aim > 8.6;
    if (showCursor) {
      const x = aim, ok = Math.abs(x - p.x) <= BALANCE.player.reach && Math.abs(p.y - this.terrain.heightAt(x)) < 1.2;
      cur.position.set(x, this.terrain.heightAt(x) + 0.05, -1.15); cur.scale.setScalar(this.activeDigger.radius);
      mat.color.set(this.terrain.depthAt(x) > this.activeDigger.maxDepth ? 0xff6a4a : ok ? 0xfff6dc : 0xcabf9f); mat.opacity = ok ? 0.95 : 0.4;
    }
    const digX = clamp(aim, p.x - BALANCE.player.reach, p.x + BALANCE.player.reach);
    this.character.update(dt, {
      x: p.x, y: p.y, vx: p.vx, facing: p.facing, climbing: p.climbing, tool: this.tool === 'detector' ? 'detector' : 'dig',
      coil: this.coil, sweeping: this.sweeping, signal: this.reading.strength,
      dig: this.digging || digging ? new THREE.Vector3(digX, this.terrain.heightAt(digX), -1.15) : null, stroke: this.stroke, cheer: this.cheer,
    });
    this.audio.night = this.night;
    this.engine.rig.update(dt);
    this.world.update(dt, this.engine.rig, p.x, p.y, this.dayProgress, this.night);
  }
  dispose() { this.audio.setMotor(false); this.world.dispose(); }
}
