import { money } from '../../core/format';
import type { LocationDef } from '../../core/types';
import { detectorById, diggerById } from '../../data/equipment';
import { LOCATIONS, SITES, locationById } from '../../data/locations';
import { panById } from '../../data/panning';
import { buyPermit, upkeep } from '../../systems/Economy';
import { HOLLOW } from '../../data/story';
import { canMark, holds, markMap, openGate } from '../../systems/Story';
import { btn, type Panel, type UiContext } from '../context';

const meter = (label: string, v: number) => `<div class="stat"><span>${label}</span><i class="pips">${[0, 1, 2, 3, 4].map((i) => `<u class="${v * 5 > i + 0.2 ? 'on' : ''}"></u>`).join('')}</i></div>`;
const tree = (x: number, y: number) => `<path d="M${x} ${y}l2.1 4h-4.2z M${x} ${y + 1.8}l2.5 4.2h-5z" fill="#5f9455"/>`;
const peak = (x: number, y: number, s: number) => `<path d="M${x - 6 * s} ${y}L${x} ${y - 9 * s}L${x + 6 * s} ${y}z" fill="#b9b6a8"/><path d="M${x - 2 * s} ${y - 6 * s}L${x} ${y - 9 * s}L${x + 2 * s} ${y - 6 * s}l-1.3 ${1.2 * s}-1-${0.9 * s}-.9 ${s}z" fill="#ffffff"/>`;

/** Contour lines around the high ground, as on a survey sheet. */
const CONTOURS = [[70, 14, 26, 15], [88, 16, 13, 11], [26, 46, 13, 15], [73, 58, 12, 10], [88, 40, 9, 8]].flatMap(([x, y, rx, ry], k) => [1, 0.8, 0.61, 0.43, 0.26].map((s, i) => {
  const pts = Array.from({ length: 28 }, (_, j) => { const a = (j / 28) * 6.283, w = 1 + 0.09 * Math.sin(a * 3 + k + i * 0.3) + 0.06 * Math.sin(a * 5 + k * 2); return `${(x + Math.cos(a) * rx * s * w).toFixed(1)} ${(y + Math.sin(a) * ry * s * w).toFixed(1)}`; });
  return `<path d="M${pts.join('L')}z" fill="none" stroke="#c08a55" stroke-opacity=".55" stroke-width="${i === 0 ? 0.32 : 0.16}"/>`;
})).join('');

const ART = `<svg class="map-art" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
  <rect width="100" height="100" fill="#eef1e6"/><path d="M0 70Q9 72 10 80T22 92T30 100H0z" fill="#bfdcea"/><path d="M0 74Q7 76 8 83T19 95T25 100H0z" fill="#9fcadf"/>
  <path d="M70 100Q72 78 100 70V100z" fill="#f0e2b4"/><path d="M38 100Q36 78 46 68T40 44T52 26T48 0" stroke="#8fc0da" stroke-width="1.3" fill="none"/>
  <path d="M30 30Q50 40 40 60T20 60Q10 44 30 30" fill="#e6e8c4"/><ellipse cx="46" cy="66" rx="12" ry="14" fill="#c5dcb0"/>
  <path d="M18 62Q26 54 31 40Q46 30 58 38Q66 46 72 60Q80 52 87 40Q80 26 63 16Q76 12 86 15M18 62Q30 64 44 60Q52 48 58 38M18 62Q12 72 14 82M72 60Q76 74 84 82M31 40Q36 28 47 24" stroke="#c8231a" stroke-width=".5" stroke-dasharray="1.6 1" fill="none"/>
  ${CONTOURS}${[[39, 66], [43, 70], [49, 68], [52, 63], [47, 74], [41, 76], [52, 72], [37, 58]].map(([x, y]) => tree(x, y)).join('')}${[[57, 13, 1.1], [68, 11, 1.4], [76, 9, 1], [91, 10, 1.2], [80, 24, 0.8]].map(([x, y, s]) => peak(x, y, s)).join('')}</svg>`;

export function mapPanel(ctx: UiContext): Panel {
  const p = ctx.profile, inks = ['#c8231a', '#1d5c86', '#1b6e41'];
  let threading = false, end: string | null = null, threads: [string, string][] = [], spot: [number, number] | null = null;
  const at = (id: string) => locationById(id).mapPos;
  /** A thread runs on past both sites, to the edge of the sheet. */
  const thread = ([a, b]: [string, string], i: number) => { const [x, y] = at(a), [u, v] = at(b), k = 200 / Math.hypot(u - x, v - y); return `<line x1="${x - (u - x) * k}" y1="${y - (v - y) * k}" x2="${u + (u - x) * k}" y2="${v + (v - y) * k}" stroke="${inks[i % 3]}"/>`; };
  let sel: LocationDef = [...LOCATIONS].reverse().find((l) => p.permits.includes(l.id) && p.money >= l.fee) ?? LOCATIONS[0];
  return {
    title: 'Land Office', subtitle: 'Permits and site fees', wide: true,
    render() {
      const gated = sel.id === HOLLOW.id, sites = p.story.mapped ? [...SITES, HOLLOW] : SITES;
      const open = p.permits.includes(sel.id), afford = p.money >= sel.fee, det = detectorById(p.detector), dig = diggerById(p.digger), river = !!sel.theme.river;
      const warn = sel.mineralization > 0.55 && det.groundBalance < 0.6 ? 'Your detector will give false signals in this ground.' : sel.depthScale > 1.2 && Math.min(det.maxDepth, dig.maxDepth) < 3 ? 'The best finds here are deeper than your gear reaches.' : '';
      return `<div class="split map-split"><section class="map ${threading ? 'threading' : ''}">${ART}${threading ? `<button class="sheet" data-act="mark" aria-label="Mark a place on the map"></button><svg class="threads" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${threads.map(thread).join('')}</svg>${spot ? `<i class="cross" style="left:${spot[0]}%;top:${spot[1]}%"></i>` : ''}` : ''}${sites.map((l) => { const o = p.permits.includes(l.id); return `<button class="pin ${o ? 'open' : ''} ${l.theme.river ? 'claim' : ''} ${l.id === (threading ? end : sel.id) ? 'on' : ''}" style="left:${l.mapPos[0]}%;top:${l.mapPos[1]}%" data-act="pick" data-arg="${l.id}"><i></i><span>${l.name}${o ? '' : `<small>${l.id === HOLLOW.id ? 'Locked' : money(l.permit)}</small>`}</span></button>`; }).join('')}${canMark(p) ? `<div class="map-tools">${btn('thread', '', threading ? 'Put the thread away' : 'Stretch a thread', { cls: 'small' })}${threading ? `<span>${end ? 'Pick a second site' : 'Pick two sites to stretch a thread. Pick a point on the map to mark a place'}</span>${threads.length ? btn('clear', '', 'Clear', { cls: 'small' }) : ''}` : ''}</div>` : ''}</section>
        <aside class="site"><h3>${sel.name}</h3><p class="tagline">${sel.blurb}</p><p>${sel.history}</p>
        ${river ? '' : `${meter('Value', Math.min(1, 0.12 + Math.log10((sel.rarity.rare + sel.rarity.legendary * 6) * sel.provenance) / 2.6))}${meter('Depth', (sel.depthScale - 0.6) / 0.85)}${meter('Hard ground', Math.min(1, (sel.layers[1].hardness - 0.5) * 0.55 + sel.rocks * 0.1 + sel.roots * 0.09))}${meter('False signals', sel.mineralization)}`}
        <p class="challenge">${sel.challenge}</p>${warn ? `<p class="notice">${warn}</p>` : ''}
        <dl><dt>Site fee</dt><dd>${sel.fee ? money(sel.fee) : 'Free'}</dd>${river ? `<dt>Your pan</dt><dd>${panById(p.pan).name}</dd>` : `<dt>Gear upkeep</dt><dd>${money(upkeep(p))}</dd>`}<dt>Daylight</dt><dd>${Math.floor(sel.duration / 60)}m ${sel.duration % 60}s</dd></dl>
        ${open ? btn('go', sel.id, afford ? 'Drive there' : `Need ${money(sel.fee)}`, { cls: 'gold big', off: !afford }) : gated ? btn('gate', '', holds(p, 'q_key') ? 'Unlock the gate' : 'You need a key', { cls: 'gold big', off: !holds(p, 'q_key') }) : btn('permit', sel.id, `Buy ${river ? 'claim' : 'permit'} for ${money(sel.permit)}`, { cls: 'gold big', off: p.money < sel.permit })}</aside></div>`;
    },
    act(a, arg, el, e) {
      if (a === 'thread') { threading = !threading; end = null; spot = null; ctx.audio.click(); }
      if (a === 'clear') { threads = []; end = null; spot = null; ctx.audio.click(); }
      if (a === 'pick' && threading) { ctx.audio.click(); if (!end) end = arg; else { if (end !== arg) threads = [...threads.slice(-2), [end, arg]]; end = null; } return; }
      if (a === 'mark') {
        const r = el.getBoundingClientRect(); spot = [((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100];
        if (markMap(p, spot[0], spot[1])) { threading = false; sel = HOLLOW; ctx.audio.fanfare('rare'); ctx.toast('There is a valley here, and a gate across the mouth of it.', 'good'); ctx.save(); }
        else { ctx.audio.deny(); ctx.toast('You drive out and look. There is nothing here.', 'info'); }
        return;
      }
      if (a === 'gate') { if (openGate(p)) { ctx.audio.crumble(); ctx.audio.fanfare('rare'); ctx.toast('The gate swings open.', 'good'); ctx.save(); } return; }
      if (a === 'pick') { sel = locationById(arg); ctx.audio.click(); }
      if (a === 'permit') { if (buyPermit(p, sel)) { ctx.audio.fanfare('uncommon'); ctx.toast(`You can now ${sel.theme.river ? 'pan' : 'dig'} at ${sel.name}.`, 'good'); ctx.save(); } }
      if (a === 'go') { ctx.startExpedition(arg); return false; }
    },
  };
}
