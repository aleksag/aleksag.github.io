import { clock, money } from '../core/format';
import { device } from '../core/device';
import { clamp } from '../core/rng';
import { PANNING } from '../data/panning';
import type { PanningTrip } from '../game/PanningTrip';
import { panDisplay } from '../rendering/models/equipment';
import { has } from '../systems/Economy';
import { workedOut, type PanLoad, type Technique } from '../systems/Panning';
import { pinLabel, type UiContext } from './context';

const LAYERS = ['top gravel', 'lower gravel', 'bedrock gravel'];

const MOVES: [Technique, string, string][] = [
  ['swirl', 'Swirl', 'Circles with a level pan. Breaks up clay'], ['shake', 'Shake', 'Side to side with a level pan. Sinks the gold'], ['tap', 'Tap', 'Click the pan. Settles gold without spilling'],
  ['push', 'Push', 'Away and back with the pan tipped. Washes the top off'], ['fan', 'Fan', 'Lean the pan back and rock it. Spreads the sand off the gold'],
];

/** Overlay for river trips: daylight, a record of every pan, and two gauges while washing. */
export class RiverHud {
  readonly root = document.createElement('div');
  private q = <T extends HTMLElement>(s: string) => this.root.querySelector<T>(s)!;
  private trip!: PanningTrip; private last = new Map<string, string>(); private strip!: HTMLCanvasElement; private seen = 0; private warn = 0; /** Held through the turn of each stroke, so the name does not flicker. */ private move: Technique = 'still'; private moveFor = 0; private current: unknown = null;
  onPause = () => {}; onNotes = () => {};
  constructor(private ctx: UiContext) { this.root.className = 'hud river'; this.root.hidden = true; }

  mount(t: PanningTrip) {
    this.trip = t; this.last.clear();
    this.root.innerHTML = `
      <div class="hud-top"><div class="purse"><b data-h="money"></b><small>Today <span data-h="value"></span></small></div>
        <div class="day"><div class="day-row"><span data-h="place"></span><b data-h="time"></b></div><canvas data-h="strip" width="720" height="44"></canvas></div>
        <div class="hud-right">${this.ctx.profile.story.heard ? '<button class="round" data-h="notes" tabindex="-1" title="Notebook (N)"><span>N</span><small>Notebook</small></button>' : ''}<div class="round vial" title="Gold in the vial"><i><u data-h="fill"></u></i><p><span data-h="dust"></span><small>Gold</small></p></div><button class="round pause" data-h="pause" tabindex="-1" title="Pause (Esc)" aria-label="Pause"><i></i><i></i></button></div></div>
      <div class="hud-bottom"><div class="tools"><div class="slot on" title="${t.pan.name}"><img src="${this.ctx.preview.thumbOf(t.pan.id, () => panDisplay(t.pan))}" alt="${t.pan.name}"></div></div>
        <div class="washer" data-h="washer" hidden><p data-h="hint"></p>
          <ul class="moves">${MOVES.map(([id, name, how]) => `<li data-m="${id}" title="${how}">${name}</li>`).join('')}</ul>
          <label><b data-h="lean">Tilt</b><span class="gauge tilt"><i data-h="tip"></i></span></label></div>
        <div class="hud-spacer"></div><div class="walk"><button data-key="KeyA" aria-label="Walk left"><i class="left"></i></button><button data-key="KeyD" aria-label="Walk right"><i></i></button></div><div class="lever" data-lever data-h="lever" hidden><span>Back</span><i></i><span>Tip</span></div><div class="acts" data-h="acts" hidden><button class="major" data-key="KeyE" data-h="do"></button></div></div>
      <div class="bubble" data-h="bubble" hidden></div><div class="bubble" data-h="mark" data-key="KeyR" hidden></div><div class="paces" data-h="paces" hidden></div><div class="dusk"></div>`;
    this.strip = this.q<HTMLCanvasElement>('[data-h=strip]'); this.q('[data-h=pause]').addEventListener('click', () => this.onPause()); this.q('[data-h=notes]')?.addEventListener('click', () => this.onNotes()); this.root.hidden = false;
  }
  unmount() { this.root.hidden = true; this.root.innerHTML = ''; }
  private set(k: string, v: string, html = false) { if (this.last.get(k) === v) return; this.last.set(k, v); const e = this.q(`[data-h=${k}]`); if (html) e.innerHTML = v; else e.textContent = v; }

  /** One line on what to do next, judged from what can be seen in the pan. */
  private hint(load: PanLoad) {
    const t = this.trip, F = device.touch, open = () => load.gold.some((g) => load.visible(g)), level = Math.abs(load.tip) < 0.15;
    if (load.clean && !load.gold.length) return 'Pan clean';
    if (this.warn > 0) return 'Gold went over the lip';
    if (load.wild > 0.4) return 'Too rough. The gold is mixing back in';
    if (load.back) return load.light >= PANNING.fanned && !load.clean ? 'Too much sand to fan. Wash more off first' : open() ? (F ? 'Tap the gold to pick it up' : 'Hold still and point at the gold to pick it up') : 'Rock gently to spread the sand off the gold';
    if (load.clean && level) return open() ? (F ? 'Tap the gold to pick it up' : 'Point at the gold to pick it up, or press <kbd>E</kbd>') : F ? 'Push the lever up and rock to fan the black sand' : 'Hold the right button and rock to fan the black sand';
    if (load.clean && load.exposed > 0.6) return 'Most of the gold lies open. Level the pan';
    if (t.tipped > 1.5 && load.light < 0.95 && load.exposed > 0.08) return load.light < PANNING.fanned ? 'Gold lies open. Level the pan, or lean it back' : 'Gold lies open. Level the pan and shake';
    if (load.tip > 0.15) return F ? 'Push the pan up and down the screen' : 'Push away and back. Pull down to tip further';
    if (load.clay > 0.3) return load.technique === 'swirl' ? 'The clay is breaking up' : 'Clay binds the gravel. Swirl in circles';
    return load.loose > 0.5 ? 'Heavy grains are sinking' : F ? 'Shake side to side, then pull the lever down' : 'Shake side to side, then hold left button to tip';
  }

  update(project: (x: number, y: number, z: number) => { x: number; y: number }) {
    const t = this.trip, load = t.load;
    this.set('money', money(this.ctx.profile.money)); this.set('value', `about ${money(t.estimatedValue)}`); this.set('time', clock(t.timeLeft)); this.q('[data-h=time]').classList.toggle('low', t.timeLeft < 25);
    this.set('place', t.elapsed > t.duration ? 'After dark' : t.loc.name); this.set('dust', `${t.dust.toFixed(1)} g`); this.q('[data-h=fill]').style.height = `${Math.min(100, 100 * (1 - Math.exp(-t.dust / 45)))}%`;
    this.root.classList.toggle('late', t.timeLeft < 25);

    this.q('[data-h=washer]').hidden = this.q('[data-h=lever]').hidden = this.q('[data-h=acts]').hidden = !load; this.root.classList.toggle('washing', !!load);
    if (load) this.set('do', t.handy === 'pick' ? 'Pick out gold' : 'Empty pan');
    if (load) {
      this.q('[data-h=tip]').style.transform = `scaleX(${Math.min(1, Math.abs(load.tip))})`;
      if (load !== this.current) { this.current = load; this.seen = this.warn = 0; }
      if (load.lost > this.seen + 1e-6) this.warn = 1.6; this.seen = load.lost; this.warn -= 1 / 60;
      this.set('hint', this.hint(load), true); const now = load.technique; if (now !== 'still') { this.move = now; this.moveFor = 0.35; } else if ((this.moveFor -= 1 / 60) < 0) this.move = 'still'; const move = this.move; for (const m of MOVES) this.q(`[data-m=${m[0]}]`).classList.toggle('on', m[0] === move); this.q('[data-h=tip]').classList.toggle('back', load.back); this.set('lean', load.back ? 'Back' : 'Tilt');
    }
    const c = t.cell, b = this.q('[data-h=bubble]');
    const text = t.phase === 'scoop' ? `Filling the pan<span class="gauge"><i style="transform:scaleX(${clamp(t.scooped).toFixed(2)})"></i></span>` : t.phase === 'wash' ? '' : t.atTruck && t.elapsed > 4 ? '<kbd>E</kbd> Drive home' : c ? (workedOut(c) ? 'Bare rock' : `<kbd>E</kbd> Pan the ${LAYERS[c.taken]}`) : '';
    b.hidden = !text; b.toggleAttribute('data-key', !!text && t.phase === 'walk' && text.includes('<kbd>')); if (b.hasAttribute('data-key')) b.dataset.key = 'KeyE';
    if (text) { this.set('bubble', text, true); const home = t.atTruck && t.phase === 'walk', s = home ? project(4.2, t.terrain.originalAt(4.2) + 2.2, -1.15) : project(t.player.x, t.player.y + 2.05, -1.15); pinLabel(b, s); }
    const n = t.phase === 'walk' ? t.trail.near : null, mk = this.q('[data-h=mark]'); mk.hidden = !n;
    if (n) { this.set('mark', `<kbd>R</kbd> ${t.trail.prompt}`, true); const s = project(n.x, n.h + 0.35, -3.3); pinLabel(mk, s); }
    const pc = this.q('[data-h=paces]'), paces = t.phase === 'walk' ? t.trail.paces : ''; pc.hidden = !paces; if (paces) this.set('paces', paces);
    this.drawStrip();
  }

  /** The river from above the bank. Each spot shows what its pans gave. */
  private drawStrip() {
    const c = this.strip.getContext('2d')!, t = this.trip, W = 720, H = 44, X = (x: number) => 8 + (x / t.terrain.width) * (W - 16), cw = (PANNING.cell / t.terrain.width) * (W - 16);
    c.clearRect(0, 0, W, H); c.fillStyle = 'rgba(255,255,255,.95)'; c.fillRect(8, 30, W - 16, 2);
    if (has(this.ctx.profile, 'historicalMaps')) for (const h of t.river.hotSpots) { const a = X(h.x - h.half); c.fillStyle = 'rgba(255,214,92,.9)'; c.fillRect(a, 28, X(h.x + h.half) - a, 6); }
    for (const k of t.river.rocks) { c.fillStyle = 'rgba(255,255,255,.95)'; c.beginPath(); c.ellipse(X(k.x), 30, 3 + k.r * 5, 2 + k.r * 5, 0, Math.PI, 0); c.fill(); }
    for (const k of t.river.cells) {
      if (!k.taken) continue; const x = X(k.x) - cw / 2, best = Math.max(0, ...k.results) / t.pan.load, h = Math.min(20, Math.sqrt(best) * 9);
      c.fillStyle = 'rgba(10,16,14,.55)'; c.fillRect(x, 34, cw - 1.5, 9); c.fillStyle = '#fff'; c.fillRect(x, 34, cw - 1.5, 3 * k.taken); if (h > 1) { c.fillStyle = '#ffd23f'; c.fillRect(x, 30 - h, cw - 1.5, h); }
    }
    c.fillStyle = '#fff'; c.beginPath(); c.roundRect(X(4.2) - 8, 18, 10, 9, 1); c.roundRect(X(4.2) + 1, 21, 7, 6, 1); c.fill();
    c.fillStyle = '#c8231a'; c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.beginPath(); c.arc(X(t.player.x), 31, 7, 0, 7); c.fill(); c.stroke();
    const p = clamp(t.elapsed / t.duration); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(8, 0, W - 16, 3); c.fillStyle = p < 0.85 ? '#fff' : '#ff5a45'; c.fillRect(8, 0, (W - 16) * (1 - p), 3);
  }
}
