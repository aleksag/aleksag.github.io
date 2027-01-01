import type { Rarity } from '../core/types';
import type { Reading } from '../systems/Detection';

/** One ringing mode of a struck object: frequency, loudness and ring time in seconds. */
type Mode = [hz: number, level: number, ring: number];
const midi = (n: number) => 440 * 2 ** ((n - 69) / 12);
const rand = (a: number, b: number) => a + Math.random() * (b - a);

// Real objects ring at frequencies that are not multiples of each other. These are what make steel sound like steel.
const STEEL: Mode[] = [[1130, 0.5, 0.1], [2740, 0.7, 0.13], [4180, 0.45, 0.09], [6350, 0.25, 0.05]];
const TIN: Mode[] = [[410, 0.7, 0.07], [930, 0.8, 0.09], [1710, 0.4, 0.06], [2890, 0.2, 0.04]];
const STONE: Mode[] = [[620, 0.8, 0.025], [1480, 0.5, 0.018], [2900, 0.25, 0.012]];
const WOOD: Mode[] = [[240, 0.9, 0.045], [610, 0.5, 0.03], [1320, 0.22, 0.016]];
const COIN: Mode[] = [[4650, 0.5, 0.16], [6980, 0.6, 0.2], [9420, 0.35, 0.12], [12300, 0.18, 0.07]];

/**
 * Every sound effect, built from how the thing behaves physically: noise for soil and cloth, inharmonic modes for
 * struck objects, plucked strings for the musical moments. Works on any audio context, so it can be rendered offline.
 */
export class Foley {
  private white: AudioBuffer; private brown: AudioBuffer; private motorLoop: AudioBuffer;
  private strings = new Map<number, AudioBuffer>();
  private room: AudioNode; private speaker: AudioNode;
  private engine: { src: AudioBufferSourceNode; gain: GainNode } | null = null;
  private foot = 1;

  constructor(private c: BaseAudioContext, private fx: AudioNode, det: AudioNode) {
    const sr = c.sampleRate, fill = (seconds: number, f: (d: Float32Array) => void) => { const b = c.createBuffer(1, Math.floor(sr * seconds), sr); f(b.getChannelData(0)); return b; };
    this.white = fill(3, (d) => { for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; });
    this.brown = fill(6, (d) => {
      let v = 0; for (let i = 0; i < d.length; i++) { v = v * 0.985 + (Math.random() * 2 - 1) * 0.13; d[i] = v; }
      const n = Math.floor(sr * 0.5); for (let i = 0; i < n; i++) { const k = i / n; d[i] = d[i] * k + d[d.length - n + i] * (1 - k); } // Seamless loop.
    });
    // A small two-stroke: uneven firing, each stroke a damped thud with a puff of exhaust.
    this.motorLoop = fill(1.2, (d) => {
      const strokes = 44; let lp = 0;
      for (let k = 0; k < strokes; k++) {
        const at = Math.floor(((k + rand(-0.1, 0.1)) / strokes) * d.length), force = rand(0.65, 1) * (k % 2 ? 0.8 : 1);
        for (let i = 0; i < sr * 0.055; i++) { const t = i / sr; lp += (Math.random() * 2 - 1 - lp) * 0.22; d[(at + i + d.length) % d.length] += force * (Math.sin(6.283 * 92 * t) * Math.exp(-t * 70) * 0.6 + lp * Math.exp(-t * 95) * 0.8); }
      }
    });
    // A little open-air reflection. It takes the sounds out of the speaker and puts them in the scene.
    const ir = c.createBuffer(2, Math.floor(sr * 0.9), sr);
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); let lp = 0; for (let i = 0; i < d.length; i++) { const t = i / sr; lp += (Math.random() * 2 - 1 - lp) * (0.12 + 0.4 * Math.exp(-t * 7)); d[i] = t < 0.012 ? 0 : lp * Math.exp(-t * 6.5); } }
    const conv = c.createConvolver(); conv.buffer = ir; const wet = c.createGain(); wet.gain.value = 0.5; conv.connect(wet); wet.connect(fx); this.room = conv;
    // The detector plays through a small cone speaker.
    const hp = c.createBiquadFilter(), lp = c.createBiquadFilter(), body = c.createBiquadFilter();
    hp.type = 'highpass'; hp.frequency.value = 230; lp.type = 'lowpass'; lp.frequency.value = 2300; lp.Q.value = 0.4; body.type = 'peaking'; body.frequency.value = 880; body.gain.value = 3; body.Q.value = 0.9;
    hp.connect(body); body.connect(lp); lp.connect(det); this.speaker = hp;
  }

  private at(delay = 0) { return this.c.currentTime + delay; }
  /** Where a sound goes: panned in front of the listener, with some of it into the room. */
  private out(level: number, pan = 0, wet = 0.15): GainNode {
    const g = this.c.createGain(), p = this.c.createStereoPanner(); g.gain.value = level; p.pan.value = pan; g.connect(p); p.connect(this.fx);
    if (wet) { const s = this.c.createGain(); s.gain.value = wet; p.connect(s); s.connect(this.room); }
    return g;
  }
  /** Filtered noise with a soft beginning and end. */
  private air(o: { t?: number; attack?: number; dur: number; level: number; hz: number; to?: number; q?: number; type?: BiquadFilterType; brown?: boolean }, dest: AudioNode) {
    const { c } = this, t = this.at(o.t), a = o.attack ?? 0.004, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = o.brown ? this.brown : this.white; f.type = o.type ?? 'bandpass'; f.Q.value = o.q ?? 0.7; f.frequency.setValueAtTime(o.hz, t); if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, t + o.dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(o.level, t + a); g.gain.setTargetAtTime(0, t + a, Math.max(0.004, (o.dur - a) / 4));
    s.connect(f); f.connect(g); g.connect(dest); s.start(t, rand(0, 1.2)); s.stop(t + o.dur * 1.4 + 0.03);
  }
  /** A struck object: a contact tick, then its modes ringing down. No two strikes are alike. */
  private strike(modes: Mode[], level: number, dest: AudioNode, o: { t?: number; pitch?: number; damp?: number; tick?: number } = {}) {
    const { c } = this, t = this.at(o.t), k = (o.pitch ?? 1) * rand(0.95, 1.05);
    for (const [hz, l, ring] of modes) {
      const osc = c.createOscillator(), g = c.createGain(), r = ring * (o.damp ?? 1) * rand(0.8, 1.2);
      osc.frequency.value = Math.min(hz * k * rand(0.985, 1.015), 17000);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(level * l * rand(0.6, 1), t + 0.0012); g.gain.setTargetAtTime(0, t + 0.0012, r);
      osc.connect(g); g.connect(dest); osc.start(t); osc.stop(t + r * 7 + 0.02);
    }
    this.air({ t: o.t, attack: 0.0008, dur: 0.012, level: level * (o.tick ?? 0.7), hz: modes[1][0] * k * 1.3, q: 0.6 }, dest);
  }
  /** Loose soil: dozens of tiny particles, each its own short tick, thinning out over time. */
  private grit(o: { t?: number; dur: number; count: number; level: number; hz: number; spread?: number; front?: number }, dest: AudioNode) {
    const { c } = this, s = o.spread ?? 1.8;
    for (let i = 0; i < o.count; i++) {
      const t = this.at((o.t ?? 0) + Math.random() ** (o.front ?? 1.8) * o.dur), src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), len = rand(0.003, 0.016);
      src.buffer = this.white; f.type = 'bandpass'; f.frequency.value = o.hz * s ** rand(-1, 1); f.Q.value = rand(0.8, 2.8);
      g.gain.setValueAtTime(o.level * Math.random() ** 2.2 * 1.6, t); g.gain.setTargetAtTime(0, t + 0.0008, len / 2.5);
      src.connect(f); f.connect(g); g.connect(dest); src.start(t, rand(0, 2.9)); src.stop(t + len * 3 + 0.004);
    }
  }
  /** A dull weight landing. */
  private thud(level: number, hz: number, dur: number, dest: AudioNode, t = 0) { this.air({ t, attack: 0.004, dur, level, hz, to: hz * 0.6, q: 0.5, type: 'lowpass', brown: true }, dest); }

  /** Steel guitar string: a burst of noise circulating in a delay line, losing its brightness as it goes. */
  private string(note: number): AudioBuffer {
    let b = this.strings.get(note); if (b) return b;
    const sr = this.c.sampleRate, f = midi(note), n = Math.floor(sr * Math.min(3.2, 1.4 + 90 / f)), period = sr / f, len = Math.floor(period - 0.5), frac = period - 0.5 - len;
    b = this.c.createBuffer(1, n, sr); const d = b.getChannelData(0), line = new Float32Array(len + 1); let lp = 0, prev = 0, mean = 0;
    for (let i = 0; i <= len; i++) { lp += (Math.random() * 2 - 1 - lp) * 0.42; line[i] = lp; } // A fingertip rather than a pick.
    const comb = Math.floor(len * 0.19), burst = line.slice(); for (let i = 0; i <= len; i++) { line[i] = burst[i] - 0.75 * burst[(i + len + 1 - comb) % (len + 1)]; mean += line[i]; } mean /= len + 1; for (let i = 0; i <= len; i++) line[i] -= mean;
    const decay = Math.pow(0.001, 1 / (f * Math.min(3.4, 1.5 + 110 / f))); let p = 0;
    for (let i = 0; i < n; i++) { const a = line[p], q = line[(p + 1) % (len + 1)], y = a * (1 - frac) + prev * frac; prev = a; d[i] = a; line[p] = decay * 0.5 * (y + (q * (1 - frac) + a * frac)); p = (p + 1) % (len + 1); }
    let peak = 0; for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(d[i])); for (let i = 0; i < n; i++) d[i] *= (0.9 / peak) * Math.min(1, (n - i) / (sr * 0.3));
    this.strings.set(note, b); return b;
  }
  private pluck(note: number, level: number, t: number, dest: AudioNode, pan = 0) {
    const { c } = this, s = c.createBufferSource(), g = c.createGain(), body = c.createBiquadFilter(), top = c.createBiquadFilter(), p = c.createStereoPanner();
    s.buffer = this.string(note); body.type = 'peaking'; body.frequency.value = 205; body.Q.value = 1.1; body.gain.value = 5; top.type = 'lowpass'; top.frequency.value = 3400 + level * 2500; g.gain.value = level; p.pan.value = pan;
    s.connect(body); body.connect(top); top.connect(g); g.connect(p); p.connect(dest); s.start(this.at(t));
  }

  // --- Detector --------------------------------------------------------------------------
  /** A swept tone through a small speaker: it swells and droops as the coil passes, as a real detector does. */
  private sing(hz: number, dur: number, level: number, bend: number, growl = 0) {
    level *= 0.7; const { c } = this, t = this.at(), o = c.createOscillator(), h = c.createOscillator(), hg = c.createGain(), g = c.createGain();
    for (const [x, m] of [[o, 1], [h, 2.003]] as const) { x.frequency.setValueAtTime(hz * m * (1 - bend), t); x.frequency.linearRampToValueAtTime(hz * m, t + dur * 0.4); x.frequency.linearRampToValueAtTime(hz * m * (1 - bend * 0.7), t + dur * 1.3); }
    o.type = 'triangle'; hg.gain.value = 0.16;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(level, t + 0.014); g.gain.setValueAtTime(level, t + dur * 0.55); g.gain.setTargetAtTime(0, t + dur * 0.55, dur * 0.2);
    o.connect(g); h.connect(hg); hg.connect(g); g.connect(this.speaker);
    if (growl) { const am = c.createOscillator(), ag = c.createGain(); am.frequency.value = growl; ag.gain.value = level * 0.45; am.connect(ag); ag.connect(g.gain); am.start(t); ag.gain.setTargetAtTime(0, t + dur * 0.5, dur * 0.15); am.stop(t + dur * 2); }
    o.start(t); h.start(t); o.stop(t + dur * 2); h.stop(t + dur * 2);
  }
  beep(r: Reading) {
    const s = r.strength;
    if (r.flaggedFalse) { this.air({ attack: 0.006, dur: 0.07, level: 0.22, hz: 620, q: 1.4 }, this.speaker); this.sing(250, 0.05, 0.12, 0.2, 47); return; }
    const hz = { low: 285, flat: 440, mid: 554, high: 740 }[r.tone], level = 0.15 + s * 0.3;
    this.sing(hz * (1 + s * 0.12), 0.1 + 0.05 * (1 - s), level, r.tone === 'high' ? 0.05 : 0.08, r.tone === 'low' ? 38 : 0);
  }
  pinpoint(closeness: number) { this.sing(620 + closeness * 260, 0.035, 0.12 + closeness * 0.14, 0.02); }

  // --- On foot and in the ground ---------------------------------------------------------
  step(sand: boolean) {
    this.foot = -this.foot; const d = this.out(rand(0.42, 0.6), this.foot * 0.08, 0.06);
    if (sand) { this.air({ attack: 0.03, dur: 0.17, level: 0.15, hz: 1500, to: 800, q: 0.5 }, d); this.grit({ dur: 0.15, count: 16, level: 0.07, hz: 3000, front: 1.2 }, d); this.thud(0.45, 150, 0.1, d); return; }
    // Heel, then the sole rolling over grass and grit.
    this.thud(0.75, 190, 0.09, d); this.grit({ t: 0.01, dur: 0.05, count: 6, level: 0.1, hz: 1500 }, d); this.air({ t: 0.055, attack: 0.025, dur: 0.11, level: 0.075, hz: 2300, to: 1500, q: 0.5 }, d); this.grit({ t: 0.06, dur: 0.1, count: 10, level: 0.08, hz: 2500 }, d);
  }
  dig(layer: number, powered: boolean) {
    const deep = Math.min(1, layer / 4), d = this.out(rand(0.85, 1.1), rand(-0.12, 0.12), 0.1);
    if (powered) { this.grit({ dur: 0.14, count: 18, level: 0.5, hz: 1300 - deep * 500, front: 1 }, d); this.air({ attack: 0.02, dur: 0.12, level: 0.26, hz: 500 - deep * 160, q: 0.6 }, d); return; }
    // The blade slices in, the weight follows, then the spoil lands beside the hole.
    this.air({ attack: 0.035, dur: 0.17, level: 0.42, hz: 1900 - deep * 900, to: 700 - deep * 250, q: 0.7 }, d); this.grit({ dur: 0.15, count: 20, level: 0.3, hz: 2100 - deep * 800, front: 1.1 }, d); this.thud(1.0, 210 - deep * 50, 0.13, d, 0.05);
    this.grit({ t: 0.2, dur: 0.24, count: 22 + Math.round(deep * 8), level: 0.13, hz: 1700 - deep * 500 }, d); this.thud(0.4, 170, 0.1, d, 0.2);
    if (Math.random() < 0.12 + deep * 0.3) this.strike(STONE, 0.09, d, { t: rand(0.02, 0.12), pitch: rand(0.9, 1.7) });
  }
  setMotor(on: boolean) {
    const { c } = this, t = this.at();
    if (on && !this.engine) {
      const src = c.createBufferSource(), gain = c.createGain(), lp = c.createBiquadFilter(), cut = c.createBiquadFilter(); src.buffer = this.motorLoop; src.loop = true; lp.type = 'lowpass'; lp.frequency.value = 1500; cut.type = 'highpass'; cut.frequency.value = 55;
      src.playbackRate.setValueAtTime(0.55, t); src.playbackRate.linearRampToValueAtTime(1.12, t + 0.22); src.playbackRate.linearRampToValueAtTime(1, t + 0.5); gain.gain.setValueAtTime(0, t); gain.gain.linearRampToValueAtTime(0.2, t + 0.08);
      src.connect(lp); lp.connect(cut); cut.connect(gain); gain.connect(this.fx); src.start(t); this.engine = { src, gain };
    } else if (!on && this.engine) { const { src, gain } = this.engine; this.engine = null; src.playbackRate.cancelScheduledValues(t); src.playbackRate.setTargetAtTime(0.35, t, 0.14); gain.gain.cancelScheduledValues(t); gain.gain.setTargetAtTime(0, t + 0.06, 0.09); src.stop(t + 0.7); }
  }
  /** Steel meeting stone, with the shock in the handle. */
  clank() { const d = this.out(0.85, rand(-0.1, 0.1), 0.22); this.strike(STEEL, 0.13, d, { pitch: rand(0.88, 1.12), tick: 1.6 }); this.strike(STONE, 0.3, d, { pitch: rand(0.8, 1.1) }); this.thud(0.6, 240, 0.07, d); this.grit({ t: 0.03, dur: 0.12, count: 7, level: 0.1, hz: 2600 }, d); }
  crumble() {
    const d = this.out(0.42, 0, 0.2); this.thud(1.5, 150, 0.45, d); this.air({ attack: 0.03, dur: 0.5, level: 0.24, hz: 900, to: 320, q: 0.4 }, d); this.grit({ dur: 0.75, count: 60, level: 0.3, hz: 1400, spread: 2.4 }, d);
    for (let i = 0; i < 7; i++) this.strike(STONE, rand(0.08, 0.26), d, { t: 0.03 + i * rand(0.04, 0.085), pitch: rand(0.55, 1.3) });
  }
  /** Fingers brush the soil aside and touch something hard. */
  uncover() { const d = this.out(2.1, 0, 0.3); for (const t of [0, 0.13]) { this.air({ t, attack: 0.04, dur: 0.12, level: 0.16, hz: 2400, to: 1500, q: 0.5 }, d); this.grit({ t, dur: 0.12, count: 10, level: 0.1, hz: 2700, front: 1 }, d); } this.strike(COIN, 0.05, d, { t: 0.27, pitch: 0.62, tick: 1 }); this.strike(COIN, 0.025, d, { t: 0.335, pitch: 0.64 }); }
  damage() { const d = this.out(1, 0, 0.2); this.strike(WOOD, 0.3, d, { pitch: 1.7, damp: 0.5, tick: 2.4 }); this.air({ attack: 0.001, dur: 0.05, level: 0.5, hz: 2600, to: 1200, q: 0.6 }, d); this.strike(TIN, 0.12, d, { t: 0.02, pitch: 0.85, damp: 0.7 }); this.grit({ t: 0.05, dur: 0.28, count: 14, level: 0.16, hz: 3200 }, d); }

  // --- On the river ---------------------------------------------------------------------------
  /** Air trapped under water: a small rising blip. A handful of them is what makes a splash sound wet. */
  private bubbles(o: { t?: number; dur: number; count: number; level: number; hz: number }, dest: AudioNode) {
    const { c } = this;
    for (let i = 0; i < o.count; i++) { const t = this.at((o.t ?? 0) + Math.random() ** 1.4 * o.dur), s = c.createOscillator(), g = c.createGain(), hz = o.hz * 2 ** rand(-0.9, 0.9), len = rand(0.018, 0.055); s.frequency.setValueAtTime(hz, t); s.frequency.exponentialRampToValueAtTime(hz * rand(1.15, 1.7), t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(o.level * rand(0.3, 1), t + 0.003); g.gain.setTargetAtTime(0, t + 0.004, len / 3); s.connect(g); g.connect(dest); s.start(t); s.stop(t + len * 2.4); }
  }
  /** A boot pushed through shallow water. */
  wade() { this.foot = -this.foot; const d = this.out(rand(0.5, 0.7), this.foot * 0.1, 0.1); this.air({ attack: 0.05, dur: 0.26, level: 0.17, hz: 700, to: 1500, q: 0.5 }, d); this.air({ t: 0.12, attack: 0.03, dur: 0.24, level: 0.08, hz: 2600, to: 1500, q: 0.5 }, d); this.bubbles({ t: 0.04, dur: 0.26, count: 8, level: 0.05, hz: 720 }, d); this.thud(0.35, 160, 0.12, d, 0.03); }
  /** Trowel into wet gravel, then the load dropped into the pan. */
  scoop() { const d = this.out(rand(0.8, 1), rand(-0.1, 0.1), 0.1); this.air({ attack: 0.03, dur: 0.2, level: 0.2, hz: 1100, to: 700, q: 0.6 }, d); this.grit({ dur: 0.22, count: 26, level: 0.34, hz: 2300, front: 1.1 }, d); this.bubbles({ dur: 0.24, count: 7, level: 0.05, hz: 620 }, d); for (let i = 0; i < 6; i++) this.strike(STONE, rand(0.04, 0.12), d, { t: rand(0.02, 0.4), pitch: rand(1.1, 2.2) }); this.strike(TIN, 0.05, d, { t: 0.34, pitch: 1.1, damp: 0.7 }); this.grit({ t: 0.32, dur: 0.18, count: 18, level: 0.2, hz: 2900 }, d); }
  splash(k: number) { const d = this.out(0.7 * k, 0, 0.16); this.air({ attack: 0.02, dur: 0.42, level: 0.24, hz: 1500, to: 700, q: 0.4 }, d); this.bubbles({ dur: 0.5, count: 16, level: 0.055, hz: 700 }, d); this.grit({ dur: 0.3, count: 14, level: 0.12, hz: 2600 }, d); }
  /** A flake dropped into a glass vial: the heavier, the lower and longer. */
  gold(grams: number) { const w = Math.min(1, Math.sqrt(grams / 2)), d = this.out(1.7, rand(-0.12, 0.12), 0.2); this.strike(COIN, 0.035 + w * 0.05, d, { pitch: rand(1.02, 1.18) - w * 0.4, damp: 0.35 + w * 0.7, tick: 0.6 }); this.strike(COIN, 0.012, d, { t: rand(0.05, 0.08), pitch: rand(1, 1.2), damp: 0.3 }); }
  /** Gold scraping over the rim and gone. */
  lost(grams: number) { const d = this.out(0.8 + Math.min(1, grams), 0.1, 0.12); this.strike(TIN, 0.06, d, { pitch: 1.5, damp: 0.6 }); this.bubbles({ t: 0.05, dur: 0.08, count: 3, level: 0.07, hz: 480 }, d); }
  knock() { const d = this.out(0.7, 0, 0.06); this.strike(TIN, 0.08, d, { pitch: 0.8 + Math.random() * 0.06, damp: 0.75 }); this.thud(0.16, 210, 0.05, d); }
  private panLoop: { grit: GainNode; water: GainNode; live: AudioBufferSourceNode[] } | null = null;
  setPan(swirl: number, flow: number) {
    const { c } = this, t = this.at();
    if (!this.panLoop) {
      if (swirl + flow < 0.02) return;
      const live: AudioBufferSourceNode[] = [], line = (hz: number, q: number, rate: number) => { const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.white; s.loop = true; s.playbackRate.value = rate; f.type = 'bandpass'; f.frequency.value = hz; f.Q.value = q; g.gain.value = 0; s.connect(f); f.connect(g); g.connect(this.fx); s.start(t, rand(0, 2)); live.push(s); return g; };
      this.panLoop = { grit: line(2700, 0.9, 0.7), water: line(1050, 0.5, 0.9), live };
    }
    const L = this.panLoop;
    if (swirl + flow < 0.001) { L.grit.gain.setTargetAtTime(0, t, 0.06); L.water.gain.setTargetAtTime(0, t, 0.08); L.live.forEach((s) => s.stop(t + 0.6)); this.panLoop = null; return; }
    // The gravel hisses in waves, once for each time it runs round the pan.
    L.grit.gain.setTargetAtTime(swirl * (0.07 + 0.045 * Math.sin(t * 7.5)), t, 0.05); L.water.gain.setTargetAtTime(swirl * 0.025 + flow * 0.11, t, 0.07);
    if (Math.random() < swirl * 0.11) this.strike(STONE, 0.05 * swirl, this.out(0.7, rand(-0.2, 0.2), 0.05), { pitch: rand(1.3, 2.6) });
    if (Math.random() < flow * 0.16) this.bubbles({ dur: 0.1, count: 2, level: 0.035, hz: 820 }, this.out(0.7, 0, 0.1));
  }

  // --- Finds, bag and money ----------------------------------------------------------------
  /** Into the canvas bag. */
  pickup() { const d = this.out(1, 0, 0.08); this.air({ attack: 0.05, dur: 0.15, level: 0.13, hz: 1300, to: 900, q: 0.5 }, d); this.air({ t: 0.1, attack: 0.03, dur: 0.14, level: 0.1, hz: 2000, to: 1100, q: 0.5 }, d); this.thud(0.65, 170, 0.12, d, 0.15); this.strike(STEEL, 0.014, d, { t: 0.18, pitch: 1.2 }); }
  /** A few notes on the guitar, in the key of the music (A major). The better the find, the fuller the phrase. */
  fanfare(r: Rarity) {
    if (r === 'junk') { const d = this.out(1, 0, 0.15); this.strike(TIN, 0.17, d, { pitch: 0.9 }); this.strike(TIN, 0.08, d, { t: 0.13, pitch: 0.84, damp: 0.7 }); this.thud(0.4, 180, 0.08, d); return; }
    const d = this.out(1.9, 0, 0.34), play = (notes: [number, number, number][]) => notes.forEach(([n, t, l], i) => this.pluck(n, l * rand(0.92, 1.05), t + rand(0, 0.012), d, ((i % 3) - 1) * 0.16));
    if (r === 'common') play([[64, 0.05, 0.3], [69, 0.21, 0.34]]);
    if (r === 'uncommon') play([[57, 0.05, 0.32], [64, 0.19, 0.28], [69, 0.33, 0.3], [73, 0.47, 0.34]]);
    if (r === 'rare') play([[45, 0.05, 0.36], [57, 0.07, 0.26], [64, 0.22, 0.28], [69, 0.37, 0.28], [73, 0.52, 0.3], [76, 0.67, 0.32], [81, 0.86, 0.3], [73, 0.88, 0.18]]);
    if (r === 'legendary') {
      play([[50, 0.05, 0.34], [57, 0.09, 0.24], [62, 0.13, 0.24], [66, 0.17, 0.26], [52, 0.75, 0.34], [59, 0.79, 0.24], [64, 0.83, 0.24], [68, 0.87, 0.26]]);
      play([[45, 1.5, 0.4], [52, 1.54, 0.28], [57, 1.58, 0.28], [61, 1.62, 0.28], [64, 1.66, 0.28], [69, 1.7, 0.32], [76, 2.0, 0.26], [73, 2.2, 0.24], [81, 2.42, 0.28]]);
      for (let i = 0; i < 9; i++) this.strike(COIN, rand(0.008, 0.024), d, { t: 1.62 + i * rand(0.05, 0.11), pitch: rand(0.75, 1.1) });
    }
  }
  /** Coins counted into a palm. */
  coins() { const d = this.out(2.1, 0, 0.14); for (let i = 0; i < 7; i++) this.strike(COIN, rand(0.03, 0.075), d, { t: i * 0.055 + rand(0, 0.035), pitch: rand(0.72, 1.12), damp: rand(0.35, 0.9), tick: 1.1 }); this.thud(0.22, 260, 0.06, d, 0.02); this.thud(0.18, 260, 0.06, d, 0.21); }
  /** Money down on a wooden counter, goods slid across. */
  purchase() { const d = this.out(0.9, 0, 0.16); this.strike(WOOD, 0.22, d, { pitch: 0.9 }); this.thud(0.45, 200, 0.08, d); for (const t of [0.02, 0.09, 0.15]) this.strike(COIN, 0.05, d, { t, pitch: rand(0.7, 0.95), damp: 0.55 }); this.air({ t: 0.26, attack: 0.09, dur: 0.24, level: 0.11, hz: 1500, to: 1000, q: 0.6 }, d); this.strike(WOOD, 0.1, d, { t: 0.48, pitch: 1.15 }); }

  // --- Interface ---------------------------------------------------------------------------
  /** A fingertip on a wooden box. */
  click() { const d = this.out(1.6, 0, 0.04); this.strike(WOOD, 0.085, d, { pitch: rand(1.55, 1.7), damp: 0.55, tick: 0.5 }); }
  deny() { const d = this.out(1, 0, 0.06); for (const t of [0, 0.115]) { this.strike(WOOD, 0.17, d, { t, pitch: 0.72, damp: 0.8, tick: 0.3 }); this.thud(0.3, 170, 0.06, d, t); } }
  /** The pickup: door shut, engine catches, and away over gravel. */
  truck() {
    const { c } = this, d = this.out(0.62, 0, 0.12), t = this.at(0.42);
    this.thud(1.3, 200, 0.12, d); this.strike(TIN, 0.09, d, { pitch: 0.7, damp: 0.6 }); this.strike(STEEL, 0.02, d, { t: 0.03, pitch: 0.8, damp: 0.4 });
    const s = c.createBufferSource(), g = c.createGain(), lp = c.createBiquadFilter(); s.buffer = this.motorLoop; s.loop = true; lp.type = 'lowpass'; lp.frequency.setValueAtTime(700, t); lp.frequency.linearRampToValueAtTime(1100, t + 0.7); lp.frequency.exponentialRampToValueAtTime(260, t + 2.3);
    s.playbackRate.setValueAtTime(0.3, t); s.playbackRate.linearRampToValueAtTime(0.66, t + 0.16); s.playbackRate.linearRampToValueAtTime(0.46, t + 0.5); s.playbackRate.linearRampToValueAtTime(0.85, t + 1.5); s.playbackRate.linearRampToValueAtTime(0.66, t + 2.4);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.36, t + 0.1); g.gain.setValueAtTime(0.36, t + 1.0); g.gain.setTargetAtTime(0, t + 1.1, 0.45); s.connect(lp); lp.connect(g); g.connect(d); s.start(t); s.stop(t + 3.2);
    this.air({ t: 0.9, attack: 0.4, dur: 1.7, level: 0.1, hz: 1100, to: 600, q: 0.4 }, d); this.grit({ t: 0.85, dur: 1.5, count: 70, level: 0.13, hz: 1900, front: 1.4 }, d);
  }

  /** Rolling up at the site: gravel, the engine shuddering to a stop, door shut. */
  arrive() {
    const { c } = this, d = this.out(0.55, 0, 0.12), t = this.at(), s = c.createBufferSource(), g = c.createGain(), lp = c.createBiquadFilter(); s.buffer = this.motorLoop; s.loop = true; lp.type = 'lowpass'; lp.frequency.setValueAtTime(320, t); lp.frequency.linearRampToValueAtTime(900, t + 1);
    s.playbackRate.setValueAtTime(0.74, t); s.playbackRate.linearRampToValueAtTime(0.44, t + 1.1); s.playbackRate.setValueAtTime(0.44, t + 1.45); s.playbackRate.linearRampToValueAtTime(0.16, t + 1.75);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.3, t + 0.9); g.gain.setValueAtTime(0.3, t + 1.45); g.gain.linearRampToValueAtTime(0, t + 1.78); s.connect(lp); lp.connect(g); g.connect(d); s.start(t); s.stop(t + 1.8);
    this.air({ attack: 0.5, dur: 1.2, level: 0.1, hz: 800, to: 1100, q: 0.4 }, d); this.grit({ dur: 1.1, count: 60, level: 0.13, hz: 1900, front: 1 }, d);
    this.thud(1.2, 200, 0.12, d, 2.15); this.strike(TIN, 0.08, d, { t: 2.15, pitch: 0.7, damp: 0.6 });
  }

  // --- Nature --------------------------------------------------------------------------------
  /** One of four small birds, somewhere off to the side. */
  bird() {
    const { c } = this, d = this.out(rand(0.8, 2.2), rand(-0.8, 0.8), 0.7), song = Math.floor(Math.random() * 4); let t = 0;
    const note = (from: number, to: number, dur: number, level: number, trill = 0) => {
      const at = this.at(t), o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(from, at); o.frequency.exponentialRampToValueAtTime(to, at + dur);
      if (trill) { const m = c.createOscillator(), mg = c.createGain(); m.frequency.value = trill; mg.gain.value = from * 0.05; m.connect(mg); mg.connect(o.frequency); m.start(at); m.stop(at + dur + 0.05); }
      g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(level, at + dur * 0.3); g.gain.linearRampToValueAtTime(0, at + dur); o.connect(g); g.connect(d); o.start(at); o.stop(at + dur + 0.02); t += dur;
    };
    const p = rand(0.88, 1.12);
    if (song === 0) for (let i = 0; i < 3; i++) { note(4300 * p, 4150 * p, 0.12, 0.02); t += 0.05; note(3300 * p, 3250 * p, 0.17, 0.02); t += 0.1; } // Great tit.
    else if (song === 1) { for (let i = 0; i < 9; i++) { note((5200 - i * 210) * p, (4300 - i * 190) * p, 0.05, 0.008 + i * 0.0014); t += 0.045 - i * 0.002; } note(3000 * p, 4300 * p, 0.13, 0.018); } // Chaffinch.
    else if (song === 2) { note(2300 * p, 2650 * p, 0.2, 0.022); t += 0.04; note(2850 * p, 2350 * p, 0.24, 0.022, 24); t += 0.05; note(3700 * p, 5200 * p, 0.09, 0.008, 60); } // Blackbird.
    else for (let i = 0; i < 2 + Math.random() * 3; i++) { note(3900 * p, 3100 * p, rand(0.05, 0.08), 0.017); t += rand(0.12, 0.3); } // Sparrow.
  }
  gull() {
    const { c } = this, d = this.out(rand(1.2, 2.6), rand(-0.8, 0.8), 0.8);
    for (let i = 0, t = 0; i < 2 + Math.random() * 3; i++) { const at = this.at(t), dur = rand(0.22, 0.36), o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(), hz = rand(820, 980); o.type = 'sawtooth'; o.frequency.setValueAtTime(hz * 0.8, at); o.frequency.linearRampToValueAtTime(hz * 1.35, at + dur * 0.25); o.frequency.linearRampToValueAtTime(hz * 0.85, at + dur); f.type = 'bandpass'; f.frequency.value = 2100; f.Q.value = 1.6; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(0.028, at + 0.05); g.gain.linearRampToValueAtTime(0, at + dur); o.connect(f); f.connect(g); g.connect(d); o.start(at); o.stop(at + dur + 0.02); t += dur + rand(0.06, 0.16); }
  }
  /** A cricket's rasp: quick pulses at one pitch. */
  cricket() { const { c } = this, d = this.out(rand(0.7, 1.8), rand(-0.9, 0.9), 0.3), hz = rand(4200, 4900); for (let k = 0; k < 3; k++) for (let i = 0; i < 3; i++) { const at = this.at(k * 0.38 + i * 0.034), o = c.createOscillator(), g = c.createGain(); o.frequency.value = hz; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(0.01, at + 0.007); g.gain.linearRampToValueAtTime(0, at + 0.024); o.connect(g); g.connect(d); o.start(at); o.stop(at + 0.03); } }

  /** A bed of wind, leaves or surf that never quite repeats: several noise bands, each swelling at its own slow pace. */
  bed(kind: 'birds' | 'town' | 'waves' | 'forest' | 'wind' | 'desert' | 'river') {
    const { c } = this, t = this.at(), main = c.createGain(), live: AudioScheduledSourceNode[] = []; main.gain.setValueAtTime(0, t); main.gain.linearRampToValueAtTime({ waves: 0.5, wind: 0.45, desert: 0.5, forest: 0.7, birds: 0.7, town: 0.8, river: 0.6 }[kind], t + 2); main.connect(this.fx);
    const band = (hz: number, q: number, level: number, periods: [number, number], depth: number, pan: number, type: BiquadFilterType = 'bandpass', brown = false) => {
      const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), p = c.createStereoPanner(); s.buffer = brown ? this.brown : this.white; s.loop = true; s.playbackRate.value = rand(0.92, 1.08); f.type = type; f.frequency.value = hz; f.Q.value = q; g.gain.value = level; p.pan.value = pan;
      periods.forEach((sec) => { const l = c.createOscillator(), lg = c.createGain(), lf = c.createGain(); l.frequency.value = 1 / sec; lg.gain.value = level * depth * 0.5; lf.gain.value = hz * depth * 0.12; l.connect(lg); lg.connect(g.gain); l.connect(lf); lf.connect(f.frequency); l.start(t); live.push(l); });
      s.connect(f); f.connect(g); g.connect(p); p.connect(main); s.start(t, rand(0, 2)); live.push(s);
    };
    switch (kind) {
      case 'waves': band(260, 0.5, 0.17, [9.5, 14.3], 0.85, -0.2, 'lowpass', true); band(900, 0.4, 0.028, [9.5, 6.7], 0.95, 0.25); band(3600, 0.4, 0.009, [9.5, 5.1], 0.95, 0); break;
      case 'forest': band(230, 0.5, 0.07, [11, 17], 0.7, 0, 'lowpass', true); band(2600, 0.5, 0.009, [7.3, 4.9], 0.85, -0.4); band(3900, 0.6, 0.006, [6.1, 9.7], 0.85, 0.45); break;
      case 'wind': band(300, 0.6, 0.17, [8.1, 13.7], 0.8, -0.2, 'lowpass', true); band(520, 3.2, 0.03, [6.3, 10.9], 0.9, 0.3); band(860, 4, 0.012, [5.2, 9.1], 0.95, -0.4); break;
      case 'river': band(420, 0.6, 0.06, [3.1, 5.3], 0.6, -0.25, 'lowpass', true); band(820, 0.9, 0.022, [2.3, 3.7], 0.7, 0.3); band(1900, 0.7, 0.012, [1.7, 4.1], 0.75, -0.35); band(4200, 0.5, 0.004, [2.9, 6.1], 0.8, 0.2); break;
      case 'desert': band(260, 0.5, 0.12, [12, 19], 0.8, 0.1, 'lowpass', true); band(700, 2.4, 0.013, [8.7, 13], 0.9, -0.3); band(4600, 0.7, 0.004, [5.7, 11], 0.9, 0.3); break;
      default: band(240, 0.5, kind === 'town' ? 0.05 : 0.07, [10, 16], 0.7, 0, 'lowpass', true); band(3000, 0.5, 0.005, [6.7, 9.3], 0.85, 0.3);
    }
    return { stop: () => { const n = this.at(); main.gain.cancelScheduledValues(n); main.gain.setTargetAtTime(0, n, 0.4); live.forEach((s) => s.stop(n + 2)); } };
  }
}
