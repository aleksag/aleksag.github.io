import { money } from '../../core/format';
import type { Category } from '../../core/types';
import { GOLD_PER_GRAM } from '../../data/panning';
import { dustDisplay } from '../../rendering/models/equipment';
import { CATEGORIES, MUSEUM_SETS, treasureById } from '../../data/treasures';
import { appraisalFee, appraise, canAuction, claimSets, consign, donate, dustOffer, has, marketRate, pawnOffer, restore, restoreCost, sell, sellAll, sellDust } from '../../systems/Economy';
import { btn, empty, itemRow, type Panel, type UiContext } from '../context';

const byValue = (ctx: UiContext) => [...ctx.profile.stash].sort((a, b) => pawnOffer(ctx.profile, b) - pawnOffer(ctx.profile, a));
const NOTHING = empty('Nothing to show', 'Finds you bring home appear here.');

function sparkline(v: number[]) {
  const w = 74, h = 22, xs = v.length > 1 ? v : [v[0], v[0]];
  const pts = xs.map((y, i) => `${((i / (xs.length - 1)) * w).toFixed(1)},${(h - ((y - 0.5) / 1.3) * h).toFixed(1)}`).join(' ');
  const base = (h - (0.5 / 1.3) * h).toFixed(1);
  return `<svg class="spark" viewBox="0 0 ${w} ${h}"><line x1="0" x2="${w}" y1="${base}" y2="${base}"/><polyline points="${pts}"/></svg>`;
}

export function pawnPanel(ctx: UiContext): Panel {
  const p = ctx.profile;
  return {
    title: 'Pawn Shop', subtitle: 'Pays 82% of market value, in cash', wide: true,
    render() {
      const market = (Object.keys(CATEGORIES) as Category[]).map((c) => { const r = marketRate(p, c), d = Math.round((r - 1) * 100); return `<li><span>${CATEGORIES[c]}</span>${sparkline(p.market[c])}<b class="${d > 4 ? 'up' : d < -4 ? 'down' : ''}">${d > 0 ? '+' : ''}${d}%</b></li>`; }).join('');
      const items = byValue(ctx), junk = items.filter((i) => treasureById(i.defId).rarity === 'junk');
      const dust = p.dust > 0 ? `<li class="item"><img class="thumb" src="${ctx.preview.thumbOf('dust', dustDisplay)}" alt=""><div class="item-main"><b>Gold dust</b><small>${p.dust.toFixed(1)} g, sold by weight</small></div><div class="item-value"><b>${money(p.dust * GOLD_PER_GRAM * marketRate(p, 'gold'))}</b><small>Today's gold price</small></div><div class="item-actions">${btn('dust', '', `Sell ${money(dustOffer(p))}`, { cls: 'gold' })}</div></li>` : '';
      const rows = dust + items.map((i) => itemRow(ctx, i, `${i.appraised ? '' : btn('appraise', i.uid, `Appraise ${money(appraisalFee(p, i))}`, { cls: 'ghost', off: p.money < appraisalFee(p, i), title: 'Shows the exact value. Appraised items sell for more.' })}${btn('sell', i.uid, `Sell ${money(pawnOffer(p, i))}`, { cls: 'gold' })}`)).join('');
      return `<div class="split"><section>${rows ? `<ul class="items">${rows}</ul>` : NOTHING}</section>
        <aside><h3>Market prices</h3><p class="news">${p.headline}</p><ul class="market">${market}</ul>
        <p class="hint">Prices change after every trip.</p>
        ${junk.length ? btn('junk', '', `Sell scrap (${junk.length})`, { cls: 'ghost' }) : ''}${items.length > 1 ? btn('all', '', `Sell all for ${money(items.reduce((a, i) => a + pawnOffer(p, i), 0))}`, { cls: 'gold' }) : ''}</aside></div>`;
    },
    act(a, arg) {
      if (a === 'sell') { ctx.toast(`Sold for ${money(sell(p, arg))}`, 'good'); ctx.audio.coins(); }
      if (a === 'dust') { ctx.toast(`Sold for ${money(sellDust(p))}`, 'good'); ctx.audio.coins(); }
      if (a === 'junk') { ctx.toast(`Scrap sold for ${money(sellAll(p, (i) => treasureById(i.defId).rarity === 'junk'))}`, 'good'); ctx.audio.coins(); }
      if (a === 'all') { ctx.toast(`All sold for ${money(sellAll(p, () => true))}`, 'good'); ctx.audio.coins(); }
      if (a === 'appraise') appraise(p, arg) ? ctx.audio.uncover() : ctx.audio.deny();
      ctx.save();
    },
  };
}

export function auctionPanel(ctx: UiContext): Panel {
  const p = ctx.profile;
  return {
    title: 'Auction House', subtitle: 'Rare and legendary finds only',
    render() {
      const ok = byValue(ctx).filter(canAuction), need = byValue(ctx).filter((i) => !i.appraised && ['rare', 'legendary'].includes(treasureById(i.defId).rarity));
      const lots = p.auctions.map((l) => itemRow(ctx, l.item, '<span class="tag">Sells after next trip</span>')).join('');
      return `${lots ? `<h3>In the next sale</h3><ul class="items">${lots}</ul>` : ''}<h3>Ready to consign</h3>
        ${ok.length ? `<ul class="items">${ok.map((i) => itemRow(ctx, i, btn('consign', i.uid, 'Consign', { cls: 'gold' }))).join('')}</ul>` : empty('Nothing to consign', need.length ? `Your ${treasureById(need[0].defId).name} qualifies once the Pawn Shop has appraised it.` : 'Bring rare or legendary finds that have been appraised.')}
        <p class="hint">Lots sell for 72% to 175% of market value, less an 8% fee.</p>`;
    },
    act(a, arg) { if (a === 'consign' && consign(p, arg)) { ctx.audio.purchase(); ctx.toast('Consigned. It sells after your next trip.', 'info'); ctx.save(); } },
  };
}

export function museumPanel(ctx: UiContext): Panel {
  const p = ctx.profile;
  return {
    title: 'Museum', subtitle: 'Complete a collection and the museum pays a grant', wide: true,
    render() {
      return `<div class="sets">${MUSEUM_SETS.map((s) => {
        const done = p.setsClaimed.includes(s.id), n = s.items.filter((i) => p.museum.includes(i)).length;
        return `<section class="set ${done ? 'done' : ''}"><header><div><h3>${s.name}</h3><p>${s.blurb}</p></div><b>${done ? 'Complete' : `${n} of ${s.items.length}, pays ${money(s.reward)}`}</b></header><div class="cases">${s.items.map((id) => {
          const inMuseum = p.museum.includes(id), mine = p.stash.filter((i) => i.defId === id).sort((a, b) => pawnOffer(p, a) - pawnOffer(p, b))[0], known = inMuseum || p.journal[id];
          return `<div class="case ${inMuseum ? 'in' : ''}"><img class="${known ? '' : 'unknown'} ${inMuseum ? '' : 'faded'}" src="${ctx.preview.thumb(id)}" alt=""><small>${known ? treasureById(id).name : 'Not found yet'}</small>${!inMuseum && mine ? btn('donate', mine.uid, 'Donate', { cls: 'gold small' }) : ''}</div>`;
        }).join('')}</div></section>`;
      }).join('')}</div>`;
    },
    act(a, arg) {
      if (a !== 'donate' || !donate(p, arg)) return;
      const sets = claimSets(p);
      if (sets.length) { ctx.audio.fanfare('rare'); ctx.toast(`Collection complete. The museum paid ${money(sets[0].reward)}.`, 'good'); } else { ctx.audio.uncover(); ctx.toast('Donated to the museum.', 'good'); }
      ctx.save();
    },
  };
}

export function workshopPanel(ctx: UiContext): Panel {
  const p = ctx.profile;
  return {
    title: 'Workshop', subtitle: 'Restored finds sell for more',
    render() {
      const items = byValue(ctx).filter((i) => treasureById(i.defId).rarity !== 'junk');
      return `<p class="notice ${has(p, 'cleaningKit') ? 'good' : ''}">${has(p, 'cleaningKit') ? 'You have the Restoration Kit. Restoring always improves a find.' : 'Without a Restoration Kit, restoring can also damage a find.'}</p>
        ${items.length ? `<ul class="items">${items.map((i) => itemRow(ctx, i, `<div class="cond"><i style="width:${Math.round(i.condition * 100)}%"></i></div>${i.restored ? '<span class="tag">Restored</span>' : btn('restore', i.uid, `Restore ${money(restoreCost(p, i))}`, { cls: 'gold', off: p.money < restoreCost(p, i) || i.condition > 0.97 })}`)).join('')}</ul>` : NOTHING}`;
    },
    act(a, arg) {
      if (a !== 'restore') return;
      const d = restore(p, arg); if (d === null) { ctx.audio.deny(); return; }
      if (d >= 0) { ctx.audio.uncover(); ctx.toast(`Condition up ${Math.round(d * 100)} points.`, 'good'); } else { ctx.audio.damage(); ctx.toast(`It went wrong. Condition down ${Math.round(-d * 100)} points.`, 'bad'); }
      ctx.save();
    },
  };
}
