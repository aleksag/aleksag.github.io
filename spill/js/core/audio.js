// All sound is synthesized at runtime with Web Audio. No audio files.
import { storage } from './storage.js';

let ac = null, master, sfxG, musG, noiseBuf;
function ensure() {
  if (!ac) {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    ac = new C();
    master = ac.createGain(); sfxG = ac.createGain(); musG = ac.createGain();
    sfxG.connect(master); musG.connect(master); master.connect(ac.destination);
    noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ac.state === 'suspended') ac.resume();
  applyVol();
  return ac;
}
function applyVol() {
  if (!ac) return;
  const s = storage.settings();
  master.gain.value = s.volume;
  sfxG.gain.value = s.sfx ? 1 : 0;
  musG.gain.value = s.music ? 0.3 : 0;
}

function tone(o, when, pitch = 1, vol = 1, dest) {
  const { t = 'square', f = 440, f2 = null, d = 0.15, v = 0.3, at = 0.005, delay = 0, n = false, vib = 0 } = o;
  const st = when + delay, en = st + d;
  const g = ac.createGain();
  g.gain.setValueAtTime(0.0001, st);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, v * vol), st + at);
  g.gain.exponentialRampToValueAtTime(0.0001, en);
  let src;
  if (n) {
    src = ac.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 0.9;
    bp.frequency.setValueAtTime(f * pitch, st);
    if (f2) bp.frequency.exponentialRampToValueAtTime(Math.max(20, f2 * pitch), en);
    src.connect(bp); bp.connect(g);
  } else {
    src = ac.createOscillator(); src.type = t;
    src.frequency.setValueAtTime(f * pitch, st);
    if (f2) src.frequency.exponentialRampToValueAtTime(Math.max(20, f2 * pitch), en);
    if (vib) {
      const l = ac.createOscillator(), lg = ac.createGain();
      l.frequency.value = vib; lg.gain.value = f * pitch * 0.04;
      l.connect(lg); lg.connect(src.frequency); l.start(st); l.stop(en + 0.05);
    }
    src.connect(g);
  }
  g.connect(dest || sfxG);
  src.start(st); src.stop(en + 0.05);
}

const note = (m) => 440 * Math.pow(2, (m - 69) / 12);
const arp = (ms, step = 0.09, t = 'square', d = 0.18, v = 0.22) => ms.map((m, i) => ({ t, f: note(m), d, v, delay: i * step }));
const PRESETS = {
  blip: [{ t: 'square', f: 660, d: 0.07, v: 0.2 }],
  select: [{ t: 'triangle', f: 520, f2: 780, d: 0.1, v: 0.3 }],
  jump: [{ t: 'square', f: 260, f2: 640, d: 0.16, v: 0.2 }],
  boing: [{ t: 'sine', f: 200, f2: 520, d: 0.3, v: 0.4, vib: 14 }],
  hit: [{ n: true, f: 900, d: 0.09, v: 0.5 }, { t: 'square', f: 180, f2: 70, d: 0.12, v: 0.25 }],
  bonk: [{ t: 'sine', f: 320, f2: 90, d: 0.2, v: 0.55 }],
  coin: [{ t: 'square', f: 988, d: 0.07, v: 0.2 }, { t: 'square', f: 1319, d: 0.22, v: 0.2, delay: 0.07 }],
  splash: [{ n: true, f: 1400, f2: 500, d: 0.35, v: 0.45 }],
  whoosh: [{ n: true, f: 400, f2: 2800, d: 0.25, v: 0.35 }],
  explode: [{ n: true, f: 500, f2: 60, d: 0.6, v: 0.8 }, { t: 'sawtooth', f: 120, f2: 30, d: 0.5, v: 0.3 }],
  buzz: [{ t: 'sawtooth', f: 110, d: 0.3, v: 0.25 }],
  tick: [{ t: 'square', f: 1200, d: 0.03, v: 0.15 }],
  countdown: [{ t: 'triangle', f: 440, d: 0.2, v: 0.35 }],
  go: [{ t: 'triangle', f: 880, d: 0.45, v: 0.4 }, { t: 'square', f: 1320, d: 0.4, v: 0.1 }],
  win: arp([72, 76, 79, 84], 0.1, 'square', 0.25, 0.22),
  lose: arp([67, 64, 60, 55], 0.14, 'triangle', 0.3, 0.3),
  draw: arp([67, 67], 0.15, 'triangle', 0.25, 0.25),
};
export const SFX_NAMES = Object.keys(PRESETS);

// ---- tiny step sequencer (8th notes, 16-step loops) ----
const TUNES = {
  menu: { bpm: 112, lead: [76, 0, 79, 0, 83, 0, 79, 0, 81, 0, 84, 0, 81, 0, 79, 0], bass: [48, 0, 0, 0, 55, 0, 0, 0, 53, 0, 0, 0, 55, 0, 0, 0], drums: 'x...x...x...x.x.' },
  calm: { bpm: 96, lead: [72, 0, 0, 76, 0, 0, 79, 0, 76, 0, 0, 74, 0, 0, 72, 0], bass: [48, 0, 0, 0, 0, 0, 43, 0, 45, 0, 0, 0, 0, 0, 43, 0], drums: 'x.......x.......' },
  frantic: { bpm: 152, lead: [76, 79, 83, 79, 76, 79, 84, 79, 74, 77, 81, 77, 74, 77, 83, 77], bass: [48, 0, 48, 0, 55, 0, 55, 0, 53, 0, 53, 0, 55, 0, 55, 0], drums: 'x.xxx.xxx.xxx.xx' },
};
let seq = null;
function startSeq(name) {
  stopMusic();
  if (!ensure()) return;
  const tune = TUNES[name] || TUNES.calm;
  const stepDur = 60 / tune.bpm / 2;
  let step = 0, next = ac.currentTime + 0.1;
  const run = () => {
    while (next < ac.currentTime + 0.2) {
      const i = step % 16, lead = tune.lead[i], bass = tune.bass[i];
      if (lead) tone({ t: 'triangle', f: note(lead), d: stepDur * 1.6, v: 0.35 }, next, 1, 1, musG);
      if (bass) tone({ t: 'square', f: note(bass), d: stepDur * 2.2, v: 0.22 }, next, 1, 1, musG);
      if (tune.drums[i] === 'x') tone({ n: true, f: i % 4 === 0 ? 200 : 6000, f2: i % 4 === 0 ? 60 : 3000, d: 0.07, v: 0.3 }, next, 1, 1, musG);
      next += stepDur; step++;
    }
  };
  seq = setInterval(run, 40); run();
}
function stopMusic() { if (seq) clearInterval(seq); seq = null; }

export const audio = {
  unlock: ensure,
  sfx(name, opts = {}) {
    if (!ensure()) return;
    const p = PRESETS[name]; if (!p) return;
    const pitch = (opts.pitch || 1) * (1 + (Math.random() - 0.5) * (opts.rand ?? 0.06));
    const now = ac.currentTime;
    for (const o of p) tone(o, now, pitch, opts.vol ?? 1);
  },
  music(name) { startSeq(name); },
  stopMusic,
  refresh: applyVol,
  suspend() { if (ac) ac.suspend(); },
  resume() { if (ac) ac.resume(); },
};
document.addEventListener('visibilitychange', () => { document.hidden ? audio.suspend() : audio.resume(); });
