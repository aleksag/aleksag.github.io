import { compact, money } from '../../core/format';
import { RARITIES, TREASURES, treasureById } from '../../data/treasures';
import { netWorth, pawnOffer } from '../../systems/Economy';
import { notebookAct, notebookBody } from './notebook';
import { btn, empty, itemRow, type Panel, type UiContext } from '../context';

export function homePanel(ctx: UiContext): Panel {
  const p = ctx.profile;
  let tab = p.story.unread ? 'notebook' : 'journal', selected = '';
  return {
    title: 'Home', subtitle: 'Your finds, records and accounts', wide: true,
    render() {
      const tabs = [['journal', 'Journal'], ...(p.story.heard ? [['notebook', 'Notebook']] : []), ['stash', `Stash (${p.stash.length})`], ['ledger', 'Ledger']].map(([id, l]) => `<button class="tab ${tab === id ? 'on' : ''}" data-act="tab" data-arg="${id}">${l}</button>`).join('');
      let body = '';
      if (tab === 'notebook') { p.story.unread = false; body = notebookBody(ctx); }
      else if (tab === 'journal') {
        const all = p.journal.q_reserve ? [...TREASURES, treasureById('q_reserve')] : TREASURES, found = all.filter((t) => p.journal[t.id]).length, sel = all.find((t) => t.id === selected && p.journal[t.id]);
        body = `<p class="count">${found} of ${all.length} found</p><div class="journal">${all.map((t) => { const j = p.journal[t.id]; return `<button class="entry ${selected === t.id ? 'on' : ''}" data-act="entry" data-arg="${t.id}" ${j ? '' : 'disabled'} style="--r:${RARITIES[t.rarity].color}"><img class="${j ? '' : 'unknown'}" src="${ctx.preview.thumb(t.id)}" alt=""><small>${j ? t.name : 'Not found'}</small></button>`; }).join('')}</div>
          ${sel ? `<div class="detail"><b>${sel.name}</b><span style="color:${RARITIES[sel.rarity].color}">${RARITIES[sel.rarity].name}</span>${sel.period ? `<span>${sel.period}</span>` : ''}<span>Found ${p.journal[sel.id].count}×</span><span>Best ${money(p.journal[sel.id].best)}</span><p>${sel.desc}</p></div>` : ''}`;
      } else if (tab === 'stash') body = p.stash.length ? `<ul class="items">${p.stash.map((i) => itemRow(ctx, i, `<small>Pawn offer ${money(pawnOffer(p, i))}</small>`)).join('')}</ul>` : empty('Nothing stored', 'Finds you bring home are kept here until you sell them.');
      else {
        const s = p.stats;
        body = `<div class="tiles"><div><small>Net worth</small><b>${compact(netWorth(p))}</b></div><div><small>Earned</small><b class="up">${compact(s.earned)}</b></div><div><small>Spent</small><b class="down">${compact(s.spent)}</b></div><div><small>Trips</small><b>${s.expeditions}</b></div><div><small>Holes dug</small><b>${s.holes}</b></div><div><small>Best find</small><b>${s.bestFindName || 'None yet'}</b></div></div>
          ${p.ledger.length ? `<ul class="ledger">${p.ledger.map((l) => `<li><small>Day ${l.day}</small><span>${l.label}</span><b class="${l.amount >= 0 ? 'up' : 'down'}">${l.amount >= 0 ? '+' : ''}${money(l.amount)}</b></li>`).join('')}</ul>` : ''}`;
      }
      return `<nav class="tabs">${tabs}</nav>${body}<footer class="row">${btn('save', '', 'Save game', { cls: 'ghost' })}<small>Also saves after every purchase, sale and trip.</small></footer>`;
    },
    act(a, arg) { if (notebookAct(ctx, a, arg)) return; ctx.audio.click(); if (a === 'tab') tab = arg; if (a === 'entry') selected = arg; if (a === 'save') { ctx.save(); ctx.toast('Saved.', 'good'); } },
  };
}
