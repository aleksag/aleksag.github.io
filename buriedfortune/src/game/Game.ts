import * as THREE from 'three';
import { AudioEngine } from '../audio/AudioEngine';
import { touchControls } from '../ui/Touch';
import { Input } from '../core/Input';
import { newProfile, SaveManager, SLOTS } from '../core/profile';
import type { Profile, Settings } from '../core/types';
import { locationById } from '../data/locations';
import { Engine } from '../rendering/Engine';
import { ItemPreview } from '../rendering/ItemPreview';
import { advanceDay, has, transact, upkeep } from '../systems/Economy';
import { Ui } from '../ui/Ui';
import type { UiContext } from '../ui/context';
import { DIGGING_STEPS, PANNING_STEPS } from '../ui/Tutorial';
import { hearRumour } from '../systems/Story';
import { Expedition, type ExpeditionEvents } from './Expedition';
import { PanningTrip } from './PanningTrip';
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
  /** The trip in progress: a dig with the detector, or a day on the river. */
  expedition: Expedition | PanningTrip | null = null;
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
    this.ui.onMenu = () => this.pause(); this.ui.hud.onPause = this.ui.river.onPause = () => this.pause(); this.ui.hud.onBag = () => this.openBag(); this.ui.hud.onNotes = this.ui.river.onNotes = () => this.openNotebook();
    touchControls(uiRoot, this.input);
    this.input.onKey = (c) => this.key(c);
    this.input.onWheel = (d) => { if (this.mode === 'field' && !this.paused) this.engine.rig.zoom(d); };
    for (const e of ['pointerdown', 'pointerup', 'touchend', 'keydown']) addEventListener(e, () => this.audio.unlock());
    const away = () => { if (this.mode === 'field' && !this.paused && !this.busy) this.pause(); };
    addEventListener('blur', away); document.addEventListener('visibilitychange', () => { if (document.hidden) away(); });
    // Turning the phone changes how much ground fits.
    let tall = innerHeight > innerWidth; addEventListener('resize', () => { const t = innerHeight > innerWidth; if (t !== tall && this.mode === 'field') this.engine.rig.tripView(); tall = t; });
    this.showMenu();
    requestAnimationFrame((t) => { this.last = t; this.frame(t); });
  }

  save() { if (!this.saves.save(this.slot, this.profile)) this.ui.toast('Not saved. Browser storage is full or blocked.', 'bad'); }

  private loadTown() {
    this.expedition?.dispose(); this.expedition = null; this.ui.hud.unmount(); this.ui.river.unmount(); this.ui.tutorial.stop();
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
  private enterTown() { this.loadTown(); this.mode = 'town'; this.paused = false; this.town!.title = false; if (hearRumour(this.profile)) this.save(); this.ui.showTown(this.town!); }

  startExpedition(id: string) {
    const loc = locationById(id), p = this.profile, river = !!loc.theme.river;
    if (this.busy || !p.permits.includes(id) || p.money < loc.fee) return;
    this.busy = true;
    void this.ui.transition(() => {
      this.ui.closePanel(); this.ui.hideTown();
      if (loc.fee) transact(p, `Site fee: ${loc.name}`, -loc.fee);
      p.seed = (Math.imul(p.seed, 1664525) + 1013904223) >>> 0; this.save();
      this.town?.dispose(); this.town = null;
      const events: ExpeditionEvents = {
        found: (item, isNew) => { this.setPaused(true); this.ui.showFind(item, isNew, () => this.setPaused(false)); },
        kept: (item) => { this.setPaused(true); this.save(); this.ui.showKept(item, () => this.ui.openNotebook(() => this.setPaused(false))); },
        read: (l) => { this.setPaused(true); this.ui.openLandmark(l, () => this.setPaused(false)); },
        toast: (t, tone) => this.ui.toast(t, tone),
        finished: (reason) => this.finishExpedition(reason === 'time'),
      };
      const args = [loc, p, p.seed, this.engine, this.input, this.audio, events, this.settings.shadows] as const;
      this.mode = 'field'; this.paused = false; this.input.enabled = true; this.input.reset();
      if (river) { const t = this.expedition = new PanningTrip(...args); this.ui.river.mount(t); if (!p.panningTaught) this.ui.tutorial.start(t, PANNING_STEPS); }
      else { const ex = this.expedition = new Expedition(...args); this.ui.hud.mount(ex); if (!p.tutorialDone) this.ui.tutorial.start(ex, DIGGING_STEPS); }
      this.audio.arrive();
    }).finally(() => { this.busy = false; });
  }

  private finishExpedition(late: boolean) {
    const ex = this.expedition!, p = this.profile, dust = ex instanceof PanningTrip ? ex.dust : 0;
    // The detector and the digging tools stay in the truck on river days.
    const cost = ex instanceof PanningTrip ? 0 : Math.min(p.money, upkeep(p));
    this.setPaused(true); this.ui.tutorial.stop(); this.audio.truck();
    const finds = ex.allFinds; p.stash.push(...finds); p.dust += dust; p.stats.expeditions++; if (ex instanceof PanningTrip) { if (ex.flags.pans) p.panningTaught = true; } else p.tutorialDone = true;
    if (cost) transact(p, 'Gear upkeep', -cost);
    const report = advanceDay(p);
    if (!p.story.done && finds.some((f) => f.defId === 'q_reserve')) { p.story.done = p.story.unread = true; p.headline = 'The missing gold of Goldcreek is found, after all these years.'; }
    this.save();
    if (report.sales.length) this.audio.coins();
    this.ui.openResults({ place: ex.loc.name, finds, dust: ex instanceof PanningTrip ? dust : null, fee: ex.loc.fee, upkeep: cost, report, late }, () => { void this.ui.transition(() => this.enterTown()); });
  }

  private setPaused(v: boolean) { this.paused = v; this.input.enabled = !v && this.mode === 'field'; if (v) { this.input.reset(); this.audio.setMotor(false); this.audio.setPan(0, 0); } }
  pause() {
    if (this.mode === 'menu' || this.ui.modalOpen || this.busy) return;
    if (this.mode === 'field') this.setPaused(true);
    this.ui.openPause(this.mode === 'field' && this.expedition instanceof PanningTrip ? 'river' : this.mode, { home: () => this.expedition?.finish('home'), menu: () => { this.save(); void this.ui.transition(() => this.showMenu()); } }, () => { if (this.mode === 'field') this.setPaused(false); });
  }
  private openBag() { if (this.mode !== 'field' || this.ui.modalOpen || !(this.expedition instanceof Expedition)) return; this.setPaused(true); this.ui.openBag(this.expedition, () => this.setPaused(false)); }

  private openNotebook() { if (this.mode !== 'field' || this.ui.modalOpen || this.paused || !this.profile.story.heard) return; this.setPaused(true); this.ui.openNotebook(() => this.setPaused(false)); }

  private key(c: string) {
    if (this.ui.revealing) { if (['Space', 'Enter', 'KeyE', 'Escape'].includes(c)) this.ui.dismissReveal(); return; }
    if (c === 'Escape' || ((c === 'Tab' || c === 'KeyN' || c === 'KeyR') && this.mode === 'field' && this.ui.modalOpen)) { if (this.ui.modalOpen) { if (!this.expedition?.over || this.mode !== 'field') this.ui.closePanel(); } else this.pause(); return; }
    if (this.mode !== 'field' || this.paused) return;
    if (c === 'Tab' || c === 'KeyI') this.openBag(); else if (c === 'KeyN') this.openNotebook(); else this.expedition?.key(c);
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
      const project = (x: number, y: number, z: number) => this.engine.rig.project(v.set(x, y, z), this.engine.width, this.engine.height);
      if (ex instanceof PanningTrip) this.ui.river.update(project); else this.ui.hud.update(this.paused ? 0 : dt, project);
      this.engine.render(ex.world.scene);
    } else if (this.town) { this.town.update(dt); this.engine.render(this.town.world.scene); }
    this.ui.update(dt); this.audio.update(dt);
  }
}
