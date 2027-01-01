import { CLUES, CUTTING, EPILOGUE, HOLLOW, LAMP_CLUE, LANDMARKS, LETTER, MAP_CLUE } from '../../data/story';
import { locationById } from '../../data/locations';
import { treasureById } from '../../data/treasures';
import { CIPHER_TEXT, decipher, gateOpen, holds, openClues, takeHint } from '../../systems/Story';
import { btn, type Panel, type UiContext } from '../context';

const lines = (s: string) => s.split('\n').map((l) => `<p>${l}</p>`).join('');
const paper = (title: string, text: string, cls = '') => `<article class="note ${cls}"><h3>${title}</h3>${lines(text)}</article>`;

/** Everything learned about the missing gold. Shown at home and, on a trip, over the paused game. */
export function notebookBody(ctx: UiContext): string {
  const p = ctx.profile, s = p.story, letter = holds(p, 'q_bottle');
  const hints = (key: string, list: string[]) => { const n = Math.min(s.hints[key] ?? 0, list.length); return `${list.slice(0, n).map((h) => `<p class="nudge">${h}</p>`).join('')}${n < list.length ? btn('hint', `${key}:${list.length}`, n ? 'Another hint' : 'Hint', { cls: 'ghost small' }) : ''}`; };
  const card = (title: string, body: string) => `<section class="clue">${`<h3>${title}</h3>`}${body}</section>`;
  const seen = (site: string) => { const l = LANDMARKS.filter((m) => m.site === site && s.read.includes(m.id)); return l.length ? `<ul class="seen">${l.map((m) => `<li><b>${m.name[0].toUpperCase()}${m.name.slice(1)}</b>${m.text.split('\n').map((t) => `<span>${t}</span>`).join('')}</li>`).join('')}</ul>` : ''; };
  const cipher = `<div class="cipher"><output>${decipher(s.dial)}</output><div>${btn('dial', '-1', '&minus;', { cls: 'small', title: 'Turn back' })}<b>${s.dial}</b>${btn('dial', '1', '+', { cls: 'small', title: 'Turn on' })}<small>Letters moved on by</small></div></div>`;
  const cards = openClues(p).map((c) => card(locationById(c.site).name, `<p>${c.text}</p>${c.item === 'q_slate' ? cipher : ''}${c.item === 'q_key' && holds(p, 'q_tinder') ? `<p>${treasureById('q_tinder').desc}</p>` : ''}${seen(c.site)}${hints(c.item, c.hints)}`));
  const lines3 = ['q_slate', 'q_plumb', 'q_horn'].filter((i) => holds(p, i)).length;
  if (letter && !s.mapped && lines3) cards.push(card(MAP_CLUE.title, `<p>${MAP_CLUE.text}</p>${lines3 >= 2 ? hints('map', MAP_CLUE.hints) : ''}`));
  if (s.mapped && !gateOpen(p)) cards.push(card(HOLLOW.name, `<p>${holds(p, 'q_key') ? 'The key fits the gate. Open it from the Land Office map.' : 'You found the valley, but the gate is locked.'}</p>`));
  if (gateOpen(p) && !s.lit) cards.push(card(LAMP_CLUE.title, `<p>${LAMP_CLUE.text}</p>${holds(p, 'q_tinder') ? '' : '<p>You have nothing to light them with.</p>'}${hints('lamps', LAMP_CLUE.hints)}`));
  if (s.lit && !s.done) cards.push(card(LAMP_CLUE.title, '<p>The lamps shine on one spot. Dig there.</p>'));
  const things = s.found.map((id) => { const d = treasureById(id); return `<li><img src="${ctx.preview.thumb(id, 0.9)}" alt=""><div><b>${d.name}</b><p>${d.desc}</p></div></li>`; }).join('');
  return `<div class="notebook"><div>${s.done ? paper(EPILOGUE.title, EPILOGUE.text, 'old') : ''}${letter ? paper(LETTER.title, letterText(), 'old') : ''}${paper(CUTTING.title, CUTTING.text)}${things ? `<h3>Kept</h3><ul class="kept">${things}</ul>` : ''}</div><div>${cards.join('') || (s.done ? card('Solved', '<p>The Goldcreek Reserve has been found.</p>') : '')}</div></div>`;
}

/** The letter in full, with all five passages in the order they were written. */
function letterText() {
  const [first, second, last] = LETTER.text.split('\n'), five = CLUES.slice(1).map((c) => (c.item === 'q_slate' ? `${c.text} ${CIPHER_TEXT}` : c.text));
  return [first, second, ...five, last].join('\n');
}

export function notebookAct(ctx: UiContext, a: string, arg: string): boolean {
  const s = ctx.profile.story;
  if (a === 'dial') { s.dial = (s.dial + +arg + 26) % 26; ctx.audio.click(); return true; }
  if (a === 'hint') { const [key, max] = arg.split(':'); takeHint(ctx.profile, key, +max); ctx.audio.click(); ctx.save(); return true; }
  return false;
}
export const notebookPanel = (ctx: UiContext): Panel => ({ title: 'Notebook', subtitle: 'The missing gold of Goldcreek', wide: true, render: () => { ctx.profile.story.unread = false; return notebookBody(ctx); }, act: (a, arg) => { notebookAct(ctx, a, arg); } });
