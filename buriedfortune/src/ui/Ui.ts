import { device } from '../core/device';
import { conditionName, money, range } from '../core/format';
import type { FoundItem, Profile, Settings } from '../core/types';
import { METALS, RARITIES, treasureById } from '../data/treasures';
import { CREEK } from '../data/panning';
import type { Expedition } from '../game/Expedition';
import { TOWN_BUILDINGS, type Town } from '../game/Town';
import type { BuildingId } from '../rendering/models/buildings';
import { dustOffer, estimate, netWorth, pawnOffer, type DayReport } from '../systems/Economy';
import { btn, empty, itemRow, itemThumb, type Panel, type UiContext } from './context';
import { Hud } from './Hud';
import { RiverHud } from './RiverHud';
import { dustDisplay } from '../rendering/models/equipment';
import { homePanel } from './screens/home';
import { mapPanel } from './screens/map';
import { shopPanel } from './screens/shop';
import { auctionPanel, museumPanel, pawnPanel, workshopPanel } from './screens/trade';
import { notebookPanel } from './screens/notebook';
import type { Landmark } from '../data/story';
import { Tutorial } from './Tutorial';

const PANELS: Record<BuildingId, (c: UiContext) => Panel> = { shop: shopPanel, pawn: pawnPanel, auction: auctionPanel, museum: museumPanel, land: mapPanel, workshop: workshopPanel, home: homePanel };
export interface MenuActions { continue(slot: number): void; create(slot: number): void; remove(slot: number): void; slots(): (Profile | null)[] }
export interface ResultData { place: string; finds: FoundItem[]; /** Grams of gold from a river trip, or null for a dig. */ dust: number | null; fee: number; upkeep: number; report: DayReport; late: boolean }

/** Owns every DOM layer above the canvas. */
export class Ui {
  readonly hud: Hud; readonly river: RiverHud; readonly tutorial: Tutorial;
  private layer = (cls: string) => { const d = document.createElement('div'); d.className = cls; this.root.append(d); return d; };
  private town: HTMLElement; private menu: HTMLElement; private host: HTMLElement; private toasts: HTMLElement; private reveal: HTMLElement; private fade: HTMLElement;
  private panel: Panel | null = null; private onClosed: (() => void) | null = null;
  private signs = new Map<BuildingId, HTMLButtonElement>();
  private townRef: Town | null = null;
  private revealDone: (() => void) | null = null; private revealAt = 0;
  private purse = 0;

  constructor(private root: HTMLElement, private ctx: UiContext) {
    this.hud = new Hud(ctx); this.river = new RiverHud(ctx); this.tutorial = new Tutorial(() => ctx.audio.uncover());
    this.layer('vignette'); root.append(this.hud.root, this.river.root, this.tutorial.root);
    this.town = this.layer('town'); this.menu = this.layer('menu'); this.host = this.layer('modal'); this.reveal = this.layer('reveal'); this.toasts = this.layer('toasts'); this.fade = this.layer('fade');
    for (const e of [this.town, this.menu, this.host, this.reveal]) e.hidden = true;
    this.toasts.setAttribute('role', 'status');
    this.host.addEventListener('click', (e) => {
      const t = e.target as HTMLElement;
      if (t === this.host || t.closest('[data-close]')) { if (this.panel?.closable !== false) this.closePanel(); return; }
      const el = t.closest<HTMLElement>('[data-act]');
      if (!el || !this.panel?.act) return;
      const cur = this.panel, r = cur.act!(el.dataset.act!, el.dataset.arg ?? '', el, e);
      if (r !== false && this.panel === cur) this.renderPanel();
    });
    this.host.addEventListener('input', (e) => { const t = e.target as HTMLInputElement; this.panel?.input?.(t.name, +t.value); });
    this.reveal.addEventListener('click', () => this.dismissReveal());
    root.addEventListener('pointerover', (e) => { if ((e.target as HTMLElement).closest?.('button:not(:disabled)')) document.body.style.cursor = ''; });
  }

  get modalOpen() { return !this.host.hidden || !this.reveal.hidden; }
  get revealing() { return !this.reveal.hidden; }

  // --- Panels -----------------------------------------------------------------
  open(p: Panel, onClosed: (() => void) | null = null) { this.panel = p; this.onClosed = onClosed; this.host.hidden = false; this.host.innerHTML = ''; this.renderPanel(); }
  closePanel() { if (this.host.hidden) return; this.host.hidden = true; this.host.innerHTML = ''; this.panel = null; this.ctx.audio.click(); const f = this.onClosed; this.onClosed = null; f?.(); this.refreshTown(); }
  private renderPanel() {
    const p = this.panel!, old = this.host.querySelector('.panel-body'), top = old?.scrollTop ?? 0;
    const html = p.render();
    if (!old) this.host.innerHTML = `<div class="panel ${p.wide ? 'wide' : ''}" role="dialog" aria-label="${p.title}"><header class="panel-head"><div><h2>${p.title}</h2>${p.subtitle ? `<p>${p.subtitle}</p>` : ''}</div><b class="cash"></b>${p.closable === false ? '' : '<button class="close" data-close aria-label="Close">×</button>'}</header><div class="panel-body"></div></div>`;
    const body = this.host.querySelector('.panel-body')!; body.innerHTML = html; body.scrollTop = top;
    const cash = this.host.querySelector<HTMLElement>('.cash')!; cash.hidden = p.closable === false || !this.townRef; cash.textContent = money(this.ctx.profile.money);
  }

  // --- Town ---------------------------------------------------------------------
  showTown(town: Town) {
    this.townRef = town; this.menu.hidden = true; this.town.hidden = false; this.signs.clear();
    this.town.innerHTML = `<div class="hud-top"><div class="purse"><b data-t="money"></b><small>Net worth <span data-t="worth"></span></small></div><div class="paper"><small data-t="day"></small><p data-t="news"></p></div><div class="hud-right"><button class="round pause" aria-label="Menu" data-t="menu"><i></i><i></i></button></div></div><div class="signs"></div><div class="tip" data-t="tip"></div>`; const row = this.town.querySelector('.signs')!;
    for (const b of TOWN_BUILDINGS) {
      const e = document.createElement('button'); e.className = 'sign'; e.innerHTML = `<span><b>${b.label}</b><small>${b.sub}</small></span>`;
      const on = () => town.setHover(b.id), off = () => town.setHover(null);
      e.addEventListener('mouseenter', on); e.addEventListener('focus', on); e.addEventListener('mouseleave', off); e.addEventListener('blur', off);
      e.addEventListener('click', () => { this.ctx.audio.click(); this.open(PANELS[b.id](this.ctx)); });
      row.append(e); this.signs.set(b.id, e);
    }
    this.town.querySelector('[data-t=menu]')!.addEventListener('click', () => this.onMenu());
    this.purse = this.ctx.profile.money; this.refreshTown();
  }
  onMenu = () => {};
  hideTown() { this.town.hidden = true; this.townRef = null; }
  private refreshTown() {
    if (!this.townRef) return;
    const p = this.ctx.profile, set = (k: string, v: string) => { this.town.querySelector(`[data-t=${k}]`)!.textContent = v; };
    set('worth', money(netWorth(p))); set('day', `Day ${p.day}`); set('news', p.headline);
    const sellable = p.stash.length > 0 || p.dust > 0, next = p.stats.expeditions === 0;
    const [target, tip]: [BuildingId, string] = next ? ['land', 'Start at the Land Office. Willow Park is free to dig.']
      : p.story.unread ? ['home', p.story.found.length ? 'There is something new in your notebook at Home.' : 'There is an odd story in today\'s paper. You kept the cutting at Home.']
      : sellable && p.money < 400 ? ['pawn', 'The Pawn Shop buys finds for cash.']
        : (p.money >= 120 && p.digger === 's1') || (p.money >= 240 && p.detector === 'd1') ? ['shop', 'You can afford new gear at the Equipment Shop.'] : p.money >= CREEK.permit + 200 && !p.permits.includes(CREEK.id) ? ['land', 'The Land Office is selling a gold claim on Amber Creek.'] : ['land', ''];
    const tipEl = this.town.querySelector<HTMLElement>('[data-t=tip]')!; tipEl.textContent = tip; tipEl.hidden = !tip;
    this.signs.forEach((s, id) => s.classList.toggle('hint', !!tip && id === target));
  }
  private updateTown(dt: number) {
    const t = this.townRef!; this.purse += (this.ctx.profile.money - this.purse) * Math.min(1, dt * 8);
    if (Math.abs(this.purse - this.ctx.profile.money) < 0.6) this.purse = this.ctx.profile.money;
    this.town.querySelector('[data-t=money]')!.textContent = money(this.purse);
    const narrow = t.narrow; this.town.classList.toggle('narrow', narrow); if (narrow) return;
    for (const b of TOWN_BUILDINGS) { const r = t.rect(b), s = this.signs.get(b.id)!; s.style.transform = `translate(${r.x}px,${r.y}px)`; s.style.width = `${r.w}px`; s.style.height = `${r.h}px`; }
  }
  update(dt: number) { if (this.townRef && !this.town.hidden) this.updateTown(dt); this.ctx.preview.update(dt); }

  // --- Main menu ------------------------------------------------------------------
  showMenu(a: MenuActions) {
    this.hideTown(); this.menu.hidden = false;
    let mode: 'root' | 'new' | 'load' = 'root', confirm = 0;
    const draw = () => {
      const slots = a.slots(), latest = slots.map((s, i) => ({ s, i })).filter((x) => x.s).sort((x, y) => y.s!.stats.expeditions - x.s!.stats.expeditions)[0];
      const root = `${latest ? `<button class="btn gold big" data-m="continue" data-i="${latest.i + 1}">Continue<small>Day ${latest.s!.day}, ${money(latest.s!.money)}</small></button>` : ''}<button class="btn ${latest ? '' : 'gold'} big" data-m="new">New game</button>${latest ? '<button class="btn big" data-m="load">Load game</button>' : ''}<button class="btn big" data-m="settings">Settings</button>`;
      const list = `<h2>${mode === 'new' ? 'New game' : 'Load game'}</h2>${slots.map((s, i) => `<div class="save"><button class="btn ${confirm === i + 1 ? 'danger' : ''}" data-m="slot" data-i="${i + 1}" ${mode === 'load' && !s ? 'disabled' : ''}>${confirm === i + 1 ? 'Replace this save?' : s ? `Day ${s.day}, ${money(netWorth(s))}<small>Slot ${i + 1}, ${s.stats.found} finds</small>` : `Slot ${i + 1}<small>Empty</small>`}</button>${s && mode === 'load' ? `<button class="btn ghost" data-m="del" data-i="${i + 1}">${confirm === -(i + 1) ? 'Confirm' : 'Delete'}</button>` : ''}</div>`).join('')}<button class="btn ghost" data-m="back">Back</button>`;
      this.menu.innerHTML = `<div class="title"><h1><span>Buried</span><span>Fortune</span></h1></div><div class="menu-box">${mode === 'root' ? root : list}</div>`;
    };
    this.menu.onclick = (e) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('[data-m]'); if (!el) return;
      this.ctx.audio.unlock(); this.ctx.audio.click();
      const i = +(el.dataset.i ?? 0), m = el.dataset.m;
      if (m === 'continue') return a.continue(i);
      if (m === 'settings') return this.openSettings();
      if (m === 'new' || m === 'load') { mode = m; confirm = 0; } else if (m === 'back') { mode = 'root'; confirm = 0; }
      else if (m === 'slot') { const s = a.slots()[i - 1]; if (mode === 'load') { if (s) return a.continue(i); } else if (!s || confirm === i) return a.create(i); else confirm = i; }
      else if (m === 'del') { if (confirm === -i) { a.remove(i); confirm = 0; } else confirm = -i; }
      draw();
    };
    draw();
  }
  hideMenu() { this.menu.hidden = true; }

  // --- Settings, pause, backpack -----------------------------------------------------
  private settingsHtml() {
    const s = this.ctx.settings;
    return `<div class="settings">${(['master', 'music', 'effects', 'detector'] as const).map((k) => `<label><span>${{ master: 'Overall volume', music: 'Music', effects: 'Effects', detector: 'Detector' }[k]}</span><input type="range" name="${k}" min="0" max="1" step="0.05" value="${s[k]}"></label>`).join('')}<label><span>Shadows</span>${btn('shadows', '', s.shadows ? 'On' : 'Off', { cls: 'ghost' })}</label></div>`;
  }
  onSettings: (s: Settings) => void = () => {};
  private settingsInput = (n: string, v: number) => { (this.ctx.settings as unknown as Record<string, number>)[n] = v; this.onSettings(this.ctx.settings); };
  openSettings(after: (() => void) | null = null) {
    this.open({ title: 'Settings', render: () => this.settingsHtml() + '<p class="hint">Shadows change when you next travel.</p>', input: this.settingsInput, act: (a) => { if (a === 'shadows') { this.ctx.settings.shadows = !this.ctx.settings.shadows; this.onSettings(this.ctx.settings); } } }, after);
  }
  openPause(where: 'field' | 'river' | 'town', a: { home(): void; menu(): void }, onClosed: () => void) {
    const out = where !== 'town', keys = device.touch ? where === 'river' ? [['Arrows', 'Wade'], ['Circles', 'Swirl: breaks up clay'], ['Side to side', 'Shake: sinks the gold'], ['Lever down', 'Tip the pan'], ['Up and down', 'Push, while tipped: washes the top off'], ['Lever up', 'Lean back and fan the sand'], ['Tap', 'Tap the rim, lift a stone, pick up gold'], ['Pinch', 'Zoom']] : [['Arrows', 'Walk'], ['Sweep', 'Hold to use the detector'], ['Hold the ground', 'Dig there'], ['Tap a label', 'Pick up, read or drive home'], ['Flag', 'Mark a spot'], ['Pinch', 'Zoom']] : where === 'river' ? [['A D / ← →', 'Walk'], ['E', 'Fill or empty the pan'], ['Mouse in circles', 'Swirl: breaks up clay'], ['Mouse side to side', 'Shake: sinks the gold'], ['Left mouse', 'Tip the pan, pull down for more'], ['Mouse away and back', 'Push: washes the top off'], ['Right mouse', 'Lean back and fan the sand'], ['Click', 'Tap the rim, or lift out a stone'], ['A D, W S, or in a ring', 'Shake, push or swirl by keyboard'], ['Space / F / T', 'Tip, lean back, tap by keyboard'], ['Wheel', 'Zoom']] : [['A D / ← →', 'Walk'], ['Space', 'Sweep detector'], ['Left mouse', 'Dig'], ['E', 'Pick up / drive home'], ['1 2 3', 'Switch tool'], ['Q', 'Mute iron'], ['F', 'Plant flag'], ['Tab', 'Backpack'], ['R', 'Look at a landmark'], ['Wheel', 'Zoom']];
    this.open({ title: out ? 'Paused' : 'Menu', input: this.settingsInput,
      render: () => `<div class="pause"><div class="col">${btn('resume', '', 'Resume', { cls: 'gold big' })}${out ? btn('home', '', 'Drive home with your finds', { cls: 'big' }) : ''}${btn('menu', '', out ? 'Quit to menu and lose this trip' : 'Save and quit to menu', { cls: 'ghost' })}</div>${this.settingsHtml()}<dl class="keys ${device.touch ? 'by-hand' : ''}">${keys.map(([k, v]) => `<dt><kbd>${k}</kbd></dt><dd>${v}</dd>`).join('')}</dl></div>`,
      act: (x) => { if (x === 'resume') { this.closePanel(); return false; } if (x === 'home' || x === 'menu') { this.onClosed = null; this.closePanel(); a[x](); return false; } if (x === 'shadows') { this.ctx.settings.shadows = !this.ctx.settings.shadows; this.onSettings(this.ctx.settings); } } }, onClosed);
  }
  openBag(ex: Expedition, onClosed: () => void) {
    this.open({ title: 'Backpack', subtitle: `${ex.slots} of ${ex.capacity} spaces used. Unload at the truck.`,
      render: () => ex.bag.length ? `<ul class="items">${ex.bag.map((i) => itemRow(this.ctx, i, btn('drop', i.uid, 'Drop', { cls: 'ghost' }))).join('')}</ul>` : empty('Empty', 'Finds you pick up go in here.'),
      act: (a, id) => { if (a === 'drop') { ex.dropFromBag(id); this.ctx.audio.click(); } } }, onClosed);
  }

  openResults(d: ResultData, done: () => void) {
    const p = this.ctx.profile, river = d.dust !== null, gold = river ? dustOffer({ ...p, dust: d.dust! }) : 0, worth = d.finds.reduce((a, i) => a + pawnOffer(p, i), 0) + gold, auctions = d.report.sales.reduce((a, s) => a + s.price - s.fee, 0), net = worth - d.fee - d.upkeep;
    const best = [...d.finds].sort((a, b) => pawnOffer(p, b) - pawnOffer(p, a));
    this.open({ title: d.late ? 'Sunset' : 'Trip over', subtitle: river ? `${d.dust!.toFixed(1)} g of gold from ${d.place}` : `${d.finds.length} find${d.finds.length === 1 ? '' : 's'} from ${d.place}`, closable: false,
      render: () => `<div class="haul">${river && d.dust! > 0 ? `<figure class="dust"><img class="thumb" src="${this.ctx.preview.thumbOf('dust', dustDisplay)}" alt=""><figcaption>${d.dust!.toFixed(1)} g dust</figcaption></figure>` : ''}${best.map((i, k) => `<figure style="--d:${k * 60}ms" title="${treasureById(i.defId).name}">${itemThumb(this.ctx, i)}<figcaption>${range(estimate(p, i))}</figcaption></figure>`).join('') || (river ? (d.dust ? '' : empty('No gold', 'Pan just downstream of boulders, and shake the pan before you tip it.')) : empty('No finds', 'Try sweeping slower, and dig where the beeps are fastest.'))}</div>
        <ul class="ledger sum"><li><span>${river ? 'Pawn value of gold and finds' : 'Pawn value of finds'}</span><b class="up">+${money(worth)}</b></li>${d.fee ? `<li><span>Site fee, already paid</span><b class="down">-${money(d.fee)}</b></li>` : ''}${d.upkeep ? `<li><span>Gear upkeep</span><b class="down">-${money(d.upkeep)}</b></li>` : ''}<li class="total"><span>${net >= 0 ? 'Estimated profit' : 'Estimated loss'}</span><b class="${net >= 0 ? 'up' : 'down'}">${net >= 0 ? '+' : ''}${money(net)}</b></li>
        ${d.report.sales.map((s) => `<li><span>Auction: ${treasureById(s.item.defId).name} sold for ${money(s.price)}</span><b class="up">+${money(s.price - s.fee)}</b></li>`).join('')}</ul>${auctions ? '<p class="hint">Auction money has been added to your cash.</p>' : ''}
        <footer class="row">${btn('town', '', 'Back to town', { cls: 'gold big' })}</footer>`,
      act: (a) => { if (a === 'town') { this.closePanel(); return false; } } }, done);
  }

  openNotebook(onClosed: () => void) { this.open(notebookPanel(this.ctx), onClosed); }
  /** What a landmark says, over the paused trip. */
  openLandmark(l: Landmark, onClosed: () => void) {
    this.open({ title: l.name[0].toUpperCase() + l.name.slice(1), render: () => `<div class="carving">${l.text.split('\n').map((t) => `<p>${t}</p>`).join('')}</div><footer class="row"><small>Paces are now counted from here.</small>${btn('ok', '', 'Close', { cls: 'gold' })}</footer>`, act: () => { this.closePanel(); return false; } }, onClosed);
  }
  /** A piece of the trail: a reveal like any great find, but with nothing about money. */
  showKept(item: FoundItem, done: () => void) {
    const d = treasureById(item.defId);
    this.revealDone = done; this.revealAt = performance.now(); this.reveal.hidden = false; this.reveal.style.setProperty('--r', '#c79a4b'); this.reveal.dataset.rarity = 'rare';
    this.reveal.innerHTML = `<div class="rays"></div><div class="reveal-card"><div class="stage"></div><div class="label"><p class="rare-tag">Kept, not for sale</p><h2>${d.name}</h2><p class="desc">${d.desc}</p><button class="btn gold big">Put it in the notebook</button></div></div>`;
    this.ctx.preview.start(item, this.reveal.querySelector('.stage')!);
  }

  // --- Discovery -----------------------------------------------------------------------
  showFind(item: FoundItem, isNew: boolean, done: () => void) {
    const d = treasureById(item.defId), r = RARITIES[d.rarity], est = range(estimate(this.ctx.profile, item));
    if (d.rarity !== 'rare' && d.rarity !== 'legendary') {
      const c = document.createElement('div'); c.className = `card r-${d.rarity}`; c.style.setProperty('--r', r.color);
      c.innerHTML = `${itemThumb(this.ctx, item)}<div><small>${r.name}${isNew ? ', <em>first one</em>' : ''}</small><b>${d.name}</b><span>${est}</span></div>`;
      this.push(c, d.rarity === 'junk' ? 1700 : 3000); return done();
    }
    this.revealDone = done; this.revealAt = performance.now(); this.reveal.hidden = false; this.reveal.style.setProperty('--r', r.color); this.reveal.dataset.rarity = d.rarity;
    this.reveal.innerHTML = `<div class="rays"></div><div class="reveal-card"><div class="stage"></div><div class="label"><p class="rare-tag">${r.name}${isNew ? '<em>First one found</em>' : ''}</p><h2>${d.name}</h2><p class="desc">${d.desc}</p>
      <dl><div><dt>${item.appraised ? 'Value' : 'Estimate'}</dt><dd>${est}</dd></div><div><dt>Condition</dt><dd>${conditionName(item.condition)}</dd></div><div><dt>Metal</dt><dd>${METALS[d.metal].name}</dd></div><div><dt>Weight</dt><dd>${d.weight < 1 ? `${Math.round(d.weight * 1000)} g` : `${d.weight} kg`}</dd></div>${d.period ? `<div><dt>Period</dt><dd>${d.period}</dd></div>` : ''}</dl><button class="btn gold big">Keep it</button></div></div>`;
    this.ctx.preview.start(item, this.reveal.querySelector('.stage')!);
  }
  /** Ignores input for a moment so a held key cannot skip a once-in-a-lifetime find. */
  dismissReveal() {
    if (this.reveal.hidden || performance.now() - this.revealAt < 900) return;
    this.reveal.hidden = true; this.ctx.preview.stop(); this.reveal.innerHTML = ''; this.ctx.audio.pickup(); const f = this.revealDone; this.revealDone = null; f?.();
  }

  private push(el: HTMLElement, ms: number) { this.toasts.append(el); while (this.toasts.children.length > 4) this.toasts.firstElementChild!.remove(); setTimeout(() => el.classList.add('out'), ms); setTimeout(() => el.remove(), ms + 350); }
  toast(text: string, tone: 'good' | 'bad' | 'info' = 'info') { const t = document.createElement('div'); t.className = `toast ${tone}`; t.textContent = text; this.push(t, 2600); }

  /** Cover the screen, swap scenes, uncover. */
  async transition(swap: () => void) { this.fade.classList.add('on'); await new Promise((r) => setTimeout(r, 380)); try { swap(); } finally { await new Promise((r) => setTimeout(r, 120)); this.fade.classList.remove('on'); } }
}
