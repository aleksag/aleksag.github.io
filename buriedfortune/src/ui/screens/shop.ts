import { money } from '../../core/format';
import type { AccessoryId } from '../../core/types';
import { ACCESSORIES, DETECTORS, DIGGERS } from '../../data/equipment';
import { PANS } from '../../data/panning';
import { accessoryDisplay, detectorDisplay, diggerDisplay, panDisplay } from '../../rendering/models/equipment';
import { buyAccessory, buyDetector, buyDigger, buyPan, has } from '../../systems/Economy';
import { btn, type Panel, type UiContext } from '../context';

const pips = (label: string, v: number) => `<div class="stat"><span>${label}</span><i class="pips">${[0, 1, 2, 3, 4, 5].map((i) => `<u class="${v > i + 0.01 ? 'on' : ''}"></u>`).join('')}</i></div>`;

export function shopPanel(ctx: UiContext): Panel {
  let tab = 'detectors';
  const p = ctx.profile;
  const card = (o: { id: string; img: string; name: string; tagline: string; perk: string; price: number; upkeep?: number; owned: boolean; equipped?: boolean; stats?: string; act: string; locked?: string }) => `
    <article class="gear ${o.equipped ? 'equipped' : ''} ${o.owned ? 'owned' : ''}">
      <img src="${o.img}" alt=""><h3>${o.name}</h3><p class="tagline">${o.tagline}</p><p class="perk">${o.perk}</p>${o.stats ? `<div class="stats">${o.stats}</div>` : ''}
      <footer>${o.equipped ? '<span class="tag">In use</span>' : o.owned ? (o.act === 'accessory' ? '<span class="tag">Owned</span>' : btn('equip-' + o.act, o.id, 'Use', { cls: 'ghost' })) : btn('buy-' + o.act, o.id, o.locked ?? money(o.price), { off: p.money < o.price || !!o.locked, cls: 'gold' })}
      ${o.upkeep ? `<small>${money(o.upkeep)} per trip</small>` : ''}</footer></article>`;
  return {
    title: 'Equipment Shop', subtitle: 'Detectors, digging tools and field gear', wide: true,
    render() {
      const tabs = [['detectors', 'Detectors'], ['diggers', 'Digging tools'], ['pans', 'Gold panning'], ['accessories', 'Accessories']].map(([id, l]) => `<button class="tab ${tab === id ? 'on' : ''}" data-act="tab" data-arg="${id}">${l}</button>`).join('');
      const cards = tab === 'detectors'
        ? DETECTORS.map((d) => card({ ...d, img: ctx.preview.thumbOf(d.id, () => detectorDisplay(d)), owned: p.ownedDetectors.includes(d.id), equipped: p.detector === d.id, act: 'detector', stats: pips('Depth', (d.maxDepth / 7.5) * 6) + pips('Clarity', d.stability * 6 - 1.8 + d.tier * 0.32) + pips('Reach', (d.radius - 0.7) * 4.6) }))
        : tab === 'diggers'
          ? DIGGERS.map((d) => card({ ...d, img: ctx.preview.thumbOf(d.id, () => diggerDisplay(d)), owned: p.ownedDiggers.includes(d.id), equipped: p.digger === d.id, act: 'digger', stats: pips('Depth', (d.maxDepth / 8) * 6) + pips('Speed', Math.min(6, (d.bite / d.strokeTime) * (d.radius / 0.4) * 1.7 + 0.4)) + pips('Care', (1 - d.roughness * 1.9) * 6) }))
          : [...(tab === 'pans' ? PANS.map((d) => card({ ...d, img: ctx.preview.thumbOf(d.id, () => panDisplay(d)), owned: p.ownedPans.includes(d.id), equipped: p.pan === d.id, act: 'pan', stats: pips('Load', d.load * 2.6) + pips('Hold', 1.2 + d.grip * 8) })) : []),
            ...ACCESSORIES.filter((a) => (a.id === 'sieve') === (tab === 'pans')).map((a) => card({ ...a, img: ctx.preview.thumbOf(a.id, () => accessoryDisplay(a.id)), owned: has(p, a.id), act: 'accessory', locked: a.requires && !has(p, a.requires) ? 'Needs Canvas Rucksack' : undefined }))];
      return `<nav class="tabs">${tabs}</nav><div class="gears">${cards.join('')}</div>`;
    },
    act(a, arg) {
      if (a === 'tab') { tab = arg; ctx.audio.click(); return; }
      if (a === 'equip-detector') { p.detector = arg; ctx.audio.click(); }
      if (a === 'equip-pan') { p.pan = arg; ctx.audio.click(); }
      if (a === 'equip-digger') { p.digger = arg; ctx.audio.click(); }
      const bought = a === 'buy-detector' ? buyDetector(p, arg) : a === 'buy-digger' ? buyDigger(p, arg) : a === 'buy-pan' ? buyPan(p, arg) : a === 'buy-accessory' ? buyAccessory(p, arg as AccessoryId) : null;
      if (bought) { ctx.audio.purchase(); ctx.toast('Bought. It\'s in the truck.', 'good'); } else if (bought === false) ctx.audio.deny();
      ctx.save();
    },
  };
}
