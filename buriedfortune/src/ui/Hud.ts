import { clock, money } from '../core/format';
import { clamp, damp } from '../core/rng';
import { device } from '../core/device';
import { METALS } from '../data/treasures';
import { DIGGERS } from '../data/equipment';
import type { Expedition, ToolSlot } from '../game/Expedition';
import { detectorDisplay, diggerDisplay } from '../rendering/models/equipment';
import { has } from '../systems/Economy';
import { pinLabel, type UiContext } from './context';

const SEGMENTS = 14;

/** In-field overlay. Static markup once per expedition, then cheap targeted updates each frame. */
export class Hud {
  readonly root = document.createElement('div');
  private q = <T extends HTMLElement>(s: string) => this.root.querySelector<T>(s)!;
  private ex!: Expedition;
  private level = 0; private hold = 0; private shownId = '--'; private label = '';
  private strip!: HTMLCanvasElement; private scan: HTMLCanvasElement | null = null; private scanned = new Set<number>();
  private last = new Map<HTMLElement, string>();
  onPause = () => {}; onBag = () => {}; onNotes = () => {};

  constructor(private ctx: UiContext) { this.root.className = 'hud'; this.root.hidden = true; }

  mount(ex: Expedition) {
    this.ex = ex; this.level = 0; this.scanned.clear(); this.last.clear();
    const d = ex.detector, img = (k: string, f: () => import('three').Object3D) => `<img src="${this.ctx.preview.thumbOf(k, f)}" alt="">`;
    const slot = (id: ToolSlot, key: string, label: string, pic: string) => `<button class="slot" data-slot="${id}" title="${label}">${pic}<kbd>${key}</kbd></button>`;
    this.root.innerHTML = `
      <div class="hud-top"><div class="purse"><b data-h="money"></b><small>Finds <span data-h="finds"></span></small></div>
        <div class="day"><div class="day-row"><span data-h="place">${ex.loc.name}</span><b data-h="time"></b></div><canvas data-h="strip" width="720" height="44"></canvas></div>
        <div class="hud-right">${this.ctx.profile.story.heard ? '<button class="round" data-h="notes" title="Notebook (N)"><span>N</span><small>Notebook</small></button>' : ''}<button class="round" data-h="bag" title="Backpack (Tab)"><span data-h="slots"></span><small>Backpack</small></button><button class="round pause" data-h="pause" title="Pause (Esc)" aria-label="Pause"><i></i><i></i></button></div></div>
      <div class="hud-bottom"><div class="tools">${slot('detector', '1', d.name, img(d.id, () => detectorDisplay(d)))}${slot('digger', '2', ex.digger.name, img(ex.digger.id, () => diggerDisplay(ex.digger)))}${ex.digger.id === 's1' ? '' : slot('trowel', '3', 'Hand Trowel', img('s1', () => diggerDisplay(DIGGERS[0])))}
          <div class="stamina" title="Stamina"><i data-h="stamina"></i></div></div>
        <div class="device" style="--dc:#${d.color.toString(16).padStart(6, '0')}"><div class="device-head"><span>${d.name}</span>${d.canDiscriminate ? '<button data-h="disc" title="Mute iron (Q)"></button>' : ''}</div>
          <div class="leds">${Array.from({ length: SEGMENTS }, (_, i) => `<u style="--i:${i}"></u>`).join('')}</div>
          <div class="readout">${d.idError !== null ? '<b class="vdi" data-h="id">--</b>' : ''}<span data-h="label"></span>${d.showsDepth ? '<span class="deep" data-h="depth"></span>' : ''}</div>${d.groundScan ? '<canvas data-h="scan" width="300" height="110"></canvas>' : ''}</div>
        <div class="hud-spacer"></div><div class="walk"><button data-key="KeyA" aria-label="Walk left"><i class="left"></i></button><button data-key="KeyD" aria-label="Walk right"><i></i></button></div><div class="acts"><button class="minor" data-key="KeyF">Flag</button><button class="major" data-key="Space">Sweep</button></div></div>
      <div class="bubble" data-h="bubble" hidden></div><div class="paces" data-h="paces" hidden></div><div class="pin-arrow" data-h="pin" hidden><i></i></div><div class="dusk"></div>`;
    this.strip = this.q<HTMLCanvasElement>('[data-h=strip]'); this.scan = d.groundScan ? this.q<HTMLCanvasElement>('[data-h=scan]') : null;
    this.root.querySelectorAll<HTMLButtonElement>('button').forEach((b) => { b.tabIndex = -1; });
    this.root.querySelectorAll<HTMLButtonElement>('.slot').forEach((b) => b.addEventListener('click', () => ex.setTool(b.dataset.slot as ToolSlot)));
    this.q('[data-h=pause]').addEventListener('click', () => this.onPause());
    this.q('[data-h=bag]').addEventListener('click', () => this.onBag()); this.q('[data-h=notes]')?.addEventListener('click', () => this.onNotes());
    if (d.canDiscriminate) this.q('[data-h=disc]').addEventListener('click', () => ex.toggleDiscrimination());
    this.root.hidden = false;
  }
  unmount() { this.root.hidden = true; this.root.innerHTML = ''; }

  private text(k: string, v: string) { const e = this.q(`[data-h=${k}]`); if (e && this.last.get(e) !== v) { this.last.set(e, v); e.textContent = v; } }

  update(dt: number, project: (x: number, y: number, z: number) => { x: number; y: number }) {
    const ex = this.ex, r = ex.reading;
    this.text('money', money(this.ctx.profile.money)); this.text('finds', `about ${money(ex.estimatedValue)}`);
    const lantern = ex.elapsed > ex.duration && ex.timeLeft > 0;
    this.text('time', clock(ex.timeLeft)); this.q('[data-h=time]').classList.toggle('low', ex.timeLeft < 25);
    this.text('place', lantern ? 'After dark' : ex.loc.name);
    this.text('slots', `${ex.slots}/${ex.capacity}`); this.q('[data-h=bag]').classList.toggle('full', ex.slots >= ex.capacity);
    this.root.querySelectorAll<HTMLElement>('.slot').forEach((s) => s.classList.toggle('on', s.dataset.slot === ex.tool));
    const st = this.q('[data-h=stamina]'); st.style.transform = `scaleX(${ex.player.stamina / 100})`; st.classList.toggle('low', ex.player.stamina < 25);
    this.root.classList.toggle('late', ex.timeLeft < 25); this.root.classList.toggle('digging', ex.tool !== 'detector');

    // Meter: fast attack, slow release, so a sweep reads as one smooth swell.
    this.level = r.strength > this.level ? damp(this.level, r.strength, 26, dt) : damp(this.level, r.strength, 5, dt);
    const lit = this.level < 0.05 ? 0 : Math.round(this.level * SEGMENTS);
    this.root.querySelectorAll('.leds u').forEach((u, i) => u.classList.toggle('on', i < lit));
    if (r.strength > 0.2 && r.label) { this.hold = 1.1; this.label = r.label + (r.size ? `, ${r.size.toLowerCase()}` : ''); if (r.id !== null) this.shownId = String(r.id).padStart(2, '0'); if (r.depth !== null) this.text('depth', `${r.depth.toFixed(1)} m`); }
    else if ((this.hold -= dt) <= 0) { this.shownId = '--'; this.label = r.label || (ex.tool === 'detector' ? (ex.sweeping ? 'No signal' : device.touch ? 'Hold Sweep' : 'Hold Space to sweep') : `${ex.activeDigger.name}`); if (ex.detector.showsDepth) this.text('depth', '-- m'); }
    this.text('label', this.label);
    if (ex.detector.idError !== null) this.text('id', this.shownId);
    if (ex.detector.canDiscriminate) this.text('disc', (device.touch ? '' : 'Q: ') + (ex.discriminate ? (device.touch ? 'Iron muted' : 'iron muted') : device.touch ? 'All metals' : 'all metals'));

    const b = this.q('[data-h=bubble]');
    const show = ex.nearest ? { k: 'KeyE', t: `<kbd>E</kbd> Pick up`, x: ex.nearest.x, y: ex.nearest.y + ex.nearest.def.size + 0.55 } : ex.trail.near && !ex.sweeping ? { k: 'KeyR', t: `<kbd>R</kbd> ${ex.trail.prompt}`, x: ex.trail.near.x, y: ex.terrain.originalAt(ex.trail.near.x) + ex.trail.near.h + 0.5 } : ex.atTruck && ex.elapsed > 4 && !ex.sweeping ? { k: 'KeyE', t: '<kbd>E</kbd> Drive home', x: 4.2, y: ex.terrain.originalAt(4.2) + 2.2 } : null;
    b.hidden = !show;
    if (show) { if (this.last.get(b) !== show.t) { this.last.set(b, show.t); b.innerHTML = show.t; b.dataset.key = show.k; } pinLabel(b, project(show.x, show.y, -1.15)); }
    const pc = this.q('[data-h=paces]'); pc.hidden = !ex.trail.paces; this.text('paces', ex.trail.paces);
    const pin = this.q('[data-h=pin]'); pin.hidden = !ex.pinpoint;
    if (ex.pinpoint) { const pl = ex.player, s = project(pl.x, pl.y + 2.35, -1.15); pin.style.transform = `translate(${s.x}px,${s.y}px) rotate(${Math.atan2(-ex.pinpoint.dy, ex.pinpoint.dx)}rad)`; pin.style.setProperty('--c', String(ex.pinpoint.closeness)); pin.classList.toggle('near', ex.pinpoint.closeness > 0.75); }
    this.drawStrip(); if (this.scan) this.drawScan();
  }

  private drawStrip() {
    const c = this.strip.getContext('2d')!, ex = this.ex, W = 720, H = 44, X = (x: number) => 8 + (x / ex.terrain.width) * (W - 16);
    c.clearRect(0, 0, W, H);
    // A surveyor's scale: a tick every 5 m, longer every 20 m.
    c.fillStyle = 'rgba(255,255,255,.95)'; c.fillRect(8, 25, W - 16, 2);
    for (let m = 0; m <= ex.terrain.width; m += 5) c.fillRect(X(m) - 0.75, m % 20 ? 20 : 15, 1.5, m % 20 ? 5 : 10);
    if (has(this.ctx.profile, 'historicalMaps')) for (const h of ex.deposit.hotSpots) { const a = X(h.x - h.half), w = X(h.x + h.half) - a; c.fillStyle = 'rgba(255,214,92,.9)'; c.fillRect(a, 22, w, 8); }
    c.fillStyle = '#fff'; // Holes, drawn to depth.
    const n = 180; for (let i = 0; i < n; i++) { const x = (i / n) * ex.terrain.width, d = ex.terrain.depthAt(x); if (d > 0.12) c.fillRect(X(x), 27, 4, Math.min(15, 4 + d * 4)); }
    ex.flags.forEach((f) => { c.fillStyle = '#ff5a45'; c.fillRect(X(f) - 1, 6, 2, 19); c.beginPath(); c.moveTo(X(f), 6); c.lineTo(X(f) + 11, 10); c.lineTo(X(f), 14); c.fill(); });
    for (const l of ex.trail.landmarks) if (this.ctx.profile.story.read.includes(l.id)) { c.save(); c.translate(X(l.x), 18); c.rotate(0.785); c.fillStyle = l === ex.trail.from ? '#ffd65c' : '#fff'; c.fillRect(-4, -4, 8, 8); c.restore(); }
    c.fillStyle = '#fff'; c.beginPath(); c.roundRect(X(4.2) - 8, 13, 10, 9, 1); c.roundRect(X(4.2) + 1, 16, 7, 6, 1); c.fill();
    c.fillStyle = '#c8231a'; c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.beginPath(); c.arc(X(ex.player.x), 26, 8, 0, 7); c.fill(); c.stroke();
    // Daylight left, as a line that runs out.
    const p = clamp(ex.elapsed / ex.duration); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(8, 0, W - 16, 3); c.fillStyle = p < 0.85 ? '#fff' : '#ff5a45'; c.fillRect(8, 0, (W - 16) * (1 - p), 3);
  }

  private drawScan() {
    const cv = this.scan!, c = cv.getContext('2d')!, ex = this.ex, W = cv.width, H = cv.height, x0 = ex.player.x - 5, sx = W / 10, sy = H / 8, t = ex.elapsed;
    if (ex.sweeping) for (let o = -1.6; o <= 1.6; o += 0.1) this.scanned.add(Math.round((ex.player.x + ex.player.facing + o) * 10));
    c.fillStyle = '#18211b'; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 100; i++) { const x = Math.round((x0 + i / 10) * 10); if (!this.scanned.has(x)) continue; c.fillStyle = 'rgba(70,170,130,.22)'; c.fillRect(i * sx / 10, 0, sx / 10 + 1, H); c.fillStyle = 'rgba(120,230,180,.18)'; for (let k = 1; k < 8; k += 1.4) c.fillRect(i * sx / 10, k * sy + Math.sin(x * 0.13 + k * 3) * 4, sx / 10 + 1, 1.5); }
    for (const b of ex.deposit.buried) {
      if (b.collected || b.def.silent || Math.abs(b.x - ex.player.x) > 5.4 || !this.scanned.has(Math.round(b.x * 10))) continue;
      const d = ex.terrain.originalAt(b.x) - b.y; if (d > ex.detector.maxDepth) continue;
      const X = (b.x - x0) * sx, Y = d * sy, R = (0.22 + b.def.size * 0.9) * sx * (1 + 0.05 * Math.sin(t * 5 + b.x)), id = METALS[b.def.metal].id, hue = id < 26 ? 8 : id < 60 ? 48 : 150;
      const g = c.createRadialGradient(X, Y, 0, X, Y, R); g.addColorStop(0, `hsla(${hue},95%,70%,1)`); g.addColorStop(1, `hsla(${hue},90%,45%,0)`); c.fillStyle = g; c.beginPath(); c.ellipse(X, Y, R, R * 0.65, 0, 0, 7); c.fill();
    }
    c.fillStyle = '#fff'; c.fillRect(W / 2 - 1, 0, 2, 7);
  }
}
