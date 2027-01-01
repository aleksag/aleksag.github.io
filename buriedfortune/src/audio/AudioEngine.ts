import type { LocationTheme, Rarity, Settings } from '../core/types';
import type { Reading } from '../systems/Detection';
import { Foley } from './Foley';
import trackUrl from '../../Dust and Gold.m4a';

type Ambience = LocationTheme['ambience'] | 'town' | null;

/** The music is a recorded track; everything else is made in Foley. Separate buses for music, effects and the detector. */
export class AudioEngine {
  private ctx: AudioContext | null = null;
  private master!: GainNode; private music!: GainNode; private fx!: GainNode; private det!: GainNode;
  private foley: Foley | null = null;
  private amb: { stop(): void } | null = null;
  private ambience: Ambience = null;
  private track: HTMLAudioElement | null = null; private trackGain!: GainNode;
  private chirp = 0;
  night = 0;

  constructor(private settings: Settings) {}

  /** Browsers only allow audio after a gesture; safe to call repeatedly. */
  unlock() {
    if (this.ctx) { if (this.ctx.state !== 'running') void this.ctx.resume(); if (this.track?.paused) this.playTrack(); return; }
    let ctx: AudioContext;
    try { ctx = new AudioContext(); } catch { return; }
    this.ctx = ctx;
    const comp = ctx.createDynamicsCompressor(); comp.connect(ctx.destination);
    const bus = (to: AudioNode) => { const g = ctx.createGain(); g.connect(to); return g; };
    this.master = bus(comp); this.music = bus(this.master); this.fx = bus(this.master); this.det = bus(this.master);
    this.foley = new Foley(ctx, this.fx, this.det);
    this.apply(this.settings);
    this.startMusic(ctx);
    if (this.ambience) { const a = this.ambience; this.ambience = null; this.setAmbience(a); }
  }

  apply(s: Settings) {
    this.settings = s;
    if (!this.ctx) return;
    const set = (g: GainNode, v: number) => g.gain.setTargetAtTime(v * v, this.ctx!.currentTime, 0.05);
    set(this.master, s.master); set(this.music, s.music * 0.75); set(this.fx, s.effects); set(this.det, s.detector * 0.72);
  }

  beep(r: Reading) { this.foley?.beep(r); }
  pinpoint(closeness: number) { this.foley?.pinpoint(closeness); }
  step(sand: boolean) { this.foley?.step(sand); }
  dig(layer: number, powered: boolean) { this.foley?.dig(layer, powered); }
  setMotor(on: boolean) { this.foley?.setMotor(on); }
  clank() { this.foley?.clank(); }
  crumble() { this.foley?.crumble(); }
  uncover() { this.foley?.uncover(); }
  damage() { this.foley?.damage(); }
  pickup() { this.foley?.pickup(); }
  fanfare(r: Rarity) { this.foley?.fanfare(r); }
  coins() { this.foley?.coins(); }
  purchase() { this.foley?.purchase(); }
  click() { this.foley?.click(); }
  deny() { this.foley?.deny(); }
  truck() { this.foley?.truck(); }
  arrive() { this.foley?.arrive(); }
  wade() { this.foley?.wade(); }
  scoop() { this.foley?.scoop(); }
  splash(k: number) { this.foley?.splash(k); }
  gold(grams: number) { this.foley?.gold(grams); }
  /** A knock on the pan's rim. */
  knock() { this.foley?.knock(); }
  lost(grams: number) { this.foley?.lost(grams); }
  /** Gravel going round in the pan, and water leaving it. Both 0..1; zeros stop the sound. */
  setPan(swirl: number, flow: number) { this.foley?.setPan(swirl, flow); }

  // --- Ambience and music ------------------------------------------------------
  setAmbience(a: Ambience) {
    if (a === this.ambience) return;
    this.ambience = a; this.mixMusic();
    this.amb?.stop(); this.amb = null;
    if (this.foley && a) this.amb = this.foley.bed(a);
  }

  /** Streamed and looped. It pauses with the tab, as the rest of the game does. */
  private startMusic(ctx: AudioContext) {
    const el = this.track = new Audio(trackUrl); el.loop = true;
    this.trackGain = ctx.createGain(); this.trackGain.connect(this.music); this.mixMusic();
    ctx.createMediaElementSource(el).connect(this.trackGain);
    document.addEventListener('visibilitychange', () => { if (document.hidden) el.pause(); else this.playTrack(); });
    this.playTrack();
  }
  /** If the browser refuses, the game runs on without music and the next click or key tries again. */
  private playTrack() { if (!document.hidden) this.track?.play().catch(() => {}); }
  /** A little quieter in the field, where the player is listening for the detector. */
  private mixMusic() {
    if (this.ctx && this.track) this.trackGain.gain.setTargetAtTime(this.ambience === 'town' ? 1 : 0.7, this.ctx.currentTime, 0.8);
  }

  update(dt: number) {
    const c = this.ctx; if (!c || c.state !== 'running') return;
    this.chirp -= dt;
    if (this.chirp > 0 || !this.foley) return;
    this.chirp = 2.5 + Math.random() * 6;
    if (this.night > 0.4) { this.chirp = 1.3 + Math.random(); this.foley.cricket(); }
    else if (this.ambience === 'birds' || this.ambience === 'forest' || this.ambience === 'river' || this.ambience === 'town') this.foley.bird();
    else if (this.ambience === 'waves') { this.chirp += 5; this.foley.gull(); }
  }
}
