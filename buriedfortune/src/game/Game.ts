import * as THREE from 'three';
import { AudioEngine } from '../audio/AudioEngine';
import { Input } from '../core/Input';
import { newProfile, SaveManager, SLOTS } from '../core/profile';
import type { Profile, Settings } from '../core/types';
import { locationById } from '../data/locations';
import { Engine } from '../rendering/Engine';
import { ItemPreview } from '../rendering/ItemPreview';
import { advanceDay, has, transact, upkeep } from '../systems/Economy';
import { Ui } from '../ui/Ui';
import type { UiContext } from '../ui/context';
import { Expedition } from './Expedition';
import { Town } from './Town';

type Mode = 'menu' | 'town' | 'field';

/** Top-level state machine: menu, town and field. Everything else plugs in here. */
export class Game {
  readonly engine: Engine;
  readonly input: Input;
  readonly saves = new SaveManager(localStorage);
  readonly settings: Settings = this.saves.loadSettings();
  readonly audio = new AudioEngine(this.settings);
  readonly ui: Ui;
  profile: Profile = newProfile();
  slot = 1;
  mode: Mode = 'menu';
  town: Town | null = null;
  expedition: Expedition | null = null;
  private paused = false;
  private busy = false;
  private last = 0;

  constructor(canvas: HTMLCanvasElement, uiRoot: HTMLElement) {
    this.engine = new Engine(canvas); this.input = new Input(canvas);
    const self = this;
    const ctx: UiContext = {
      get profile() { return self.profile; }, settings: this.settings, audio: this.audio, preview: new ItemPreview(),
      save: () => this.save(), toast: (t, tone) => this.ui.toast(t, tone), startExpedition: (id) => this.startExpedition(id),
    };
    this.ui = new Ui(uiRoot, ctx);
    this.ui.onSettings = (s) => { this.audio.apply(s); this.saves.saveSettings(s); };
    this.ui.onMenu = () => this.pause(); this.ui.hud.onPause = () => this.pause(); this.ui.hud.onBag = () => this.openBag();
    this.input.onKey = (c) => this.key(c);
    this.input.onWheel = (d) => { if (this.mode === 'field' && !this.paused) this.engine.rig.zoom(d); };
    addEventListener('pointerdown', () => this.audio.unlock()); addEventListener('keydown', () => this.audio.unlock());
    addEventListener('blur', () => { if (this.mode === 'field' && !this.paused && !this.busy) this.pause(); });
    this.showMenu();
    requestAnimationFrame((t) => { this.last = t; this.frame(t); });
  }

  save() { if (!this.saves.save(this.slot, this.profile)) this.ui.toast('Not saved. Browser storage is full or blocked.', 'bad'); }

  private loadTown() {
    this.expedition?.dispose(); this.expedition = null; this.ui.hud.unmount(); this.ui.tutorial.stop();
    if (!this.town) this.town = new Town(this.engine, this.settings.shadows);
    this.town.setPack(has(this.profile, 'backpack2') ? 2 : has(this.profile, 'backpack1') ? 1 : 0);
    this.audio.night = 0; this.audio.setAmbience('town'); this.input.enabled = false; this.input.reset();
  }
  showMenu() {
    this.loadTown(); this.mode = 'menu'; this.paused = false; this.town!.title = true;
    this.ui.showMenu({
      slots: () => SLOTS.map((s) => this.saves.load(s)),
      continue: (s) => { const p = this.saves.load(s); if (p) { this.slot = s; this.profile = p; void this.ui.transition(() => this.enterTown()); } },
      create: (s) => { this.slot = s; this.profile = newProfile(); this.save(); void this.ui.transition(() => this.enterTown()); },
      remove: (s) => this.saves.remove(s),
    });
  }
  private enterTown() { this.loadTown(); this.mode = 'town'; this.paused = false; this.town!.title = false; this.ui.showTown(this.town!); }

  startExpedition(id: string) {
    const loc = locationById(id), p = this.profile;
    if (this.busy || !p.permits.includes(id) || p.money < loc.fee) return;
    this.busy = true;
    void this.ui.transition(() => {
      this.ui.closePanel(); this.ui.hideTown();
      if (loc.fee) transact(p, `Site fee: ${loc.name}`, -loc.fee);
      p.seed = (Math.imul(p.seed, 1664525) + 1013904223) >>> 0; this.save();
      this.town?.dispose(); this.town = null;
      const ex = new Expedition(loc, p, p.seed, this.engine, this.input, this.audio, {
        found: (item, isNew) => { this.setPaused(true); this.ui.showFind(item, isNew, () => this.setPaused(false)); },
        toast: (t, tone) => this.ui.toast(t, tone),
        finished: (reason) => this.finishExpedition(reason === 'time'),
      }, this.settings.shadows);
      this.expedition = ex; this.mode = 'field'; this.paused = false; this.input.enabled = true; this.input.reset();
      this.ui.hud.mount(ex); if (!p.tutorialDone) this.ui.tutorial.start(ex);
      this.audio.arrive();
    }).finally(() => { this.busy = false; });
  }

  private finishExpedition(late: boolean) {
    const ex = this.expedition!, p = this.profile, cost = Math.min(p.money, upkeep(p));
    this.setPaused(true); this.ui.tutorial.stop(); this.audio.truck();
    const finds = ex.allFinds; p.stash.push(...finds); p.stats.expeditions++; p.tutorialDone = true;
    if (cost) transact(p, 'Gear upkeep', -cost);
    const report = advanceDay(p); this.save();
    if (report.sales.length) this.audio.coins();
    this.ui.openResults({ place: ex.loc.name, finds, fee: ex.loc.fee, upkeep: cost, report, late }, () => { void this.ui.transition(() => this.enterTown()); });
  }

  private setPaused(v: boolean) { this.paused = v; this.input.enabled = !v && this.mode === 'field'; if (v) { this.input.reset(); this.audio.setMotor(false); } }
  pause() {
    if (this.mode === 'menu' || this.ui.modalOpen || this.busy) return;
    if (this.mode === 'field') this.setPaused(true);
    this.ui.openPause(this.mode, { home: () => this.expedition?.finish('home'), menu: () => { this.save(); void this.ui.transition(() => this.showMenu()); } }, () => { if (this.mode === 'field') this.setPaused(false); });
  }
  private openBag() { if (this.mode !== 'field' || this.ui.modalOpen || !this.expedition) return; this.setPaused(true); this.ui.openBag(this.expedition, () => this.setPaused(false)); }

  private key(c: string) {
    if (this.ui.revealing) { if (['Space', 'Enter', 'KeyE', 'Escape'].includes(c)) this.ui.dismissReveal(); return; }
    if (c === 'Escape' || (c === 'Tab' && this.mode === 'field' && this.ui.modalOpen)) { if (this.ui.modalOpen) { if (!this.expedition?.over || this.mode !== 'field') this.ui.closePanel(); } else this.pause(); return; }
    if (this.mode !== 'field' || this.paused) return;
    if (c === 'Tab' || c === 'KeyI') this.openBag(); else this.expedition?.key(c);
  }

  private frame = (t: number) => {
    requestAnimationFrame(this.frame);
    const raw = (t - this.last) / 1000; this.last = t;
    this.step(Math.min(0.05, Math.max(0, raw))); this.engine.adapt(raw);
  };

  /** Advance one frame. Public so automated tests can drive the game without a display clock. */
  step(dt: number) {
    const v = new THREE.Vector3();
    if (this.mode === 'field' && this.expedition) {
      const ex = this.expedition;
      if (!this.paused) { ex.update(dt); if (!ex.over) this.ui.tutorial.update(dt); } else ex.render(dt * (this.ui.revealing ? 1 : 0.0001));
      this.ui.hud.update(this.paused ? 0 : dt, (x, y, z) => this.engine.rig.project(v.set(x, y, z), this.engine.width, this.engine.height));
      this.engine.render(ex.world.scene);
    } else if (this.town) { this.town.update(dt); this.engine.render(this.town.world.scene); }
    this.ui.update(dt); this.audio.update(dt);
  }
}
