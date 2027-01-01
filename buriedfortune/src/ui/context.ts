import type { AudioEngine } from '../audio/AudioEngine';
import type { FoundItem, Profile, Settings } from '../core/types';
import type { ItemPreview } from '../rendering/ItemPreview';
import { estimate } from '../systems/Economy';
import { RARITIES, treasureById } from '../data/treasures';
import { conditionName, range } from '../core/format';

/** What every screen may touch. Screens change the profile only through Economy functions. */
export interface UiContext {
  readonly profile: Profile;
  readonly settings: Settings;
  readonly audio: AudioEngine;
  readonly preview: ItemPreview;
  save(): void;
  toast(text: string, tone?: 'good' | 'bad' | 'info'): void;
  startExpedition(locationId: string): void;
}

export interface Panel {
  title: string;
  subtitle?: string;
  wide?: boolean;
  render(): string;
  /** Handle a click on `[data-act]`. Return false to skip the re-render. */
  act?(action: string, arg: string, el: HTMLElement, e: MouseEvent): void | false;
  input?(name: string, value: number): void;
  closable?: boolean;
}

export const itemThumb = (ctx: UiContext, i: FoundItem) => `<img class="thumb r-${treasureById(i.defId).rarity}" src="${ctx.preview.thumb(i.defId, i.condition)}" alt="">`;

export function itemRow(ctx: UiContext, i: FoundItem, actions: string) {
  const d = treasureById(i.defId);
  return `<li class="item">${itemThumb(ctx, i)}<div class="item-main"><b>${d.name}</b><small><span style="color:${RARITIES[d.rarity].color}">${RARITIES[d.rarity].name}</span>, ${conditionName(i.condition).toLowerCase()}${i.restored ? ', restored' : ''}</small></div>
    <div class="item-value"><b>${range(estimate(ctx.profile, i))}</b><small>${i.appraised ? 'Appraised' : 'Estimate'}</small></div><div class="item-actions">${actions}</div></li>`;
}
export const empty = (title: string, text: string) => `<div class="empty"><b>${title}</b><p>${text}</p></div>`;
export const btn = (act: string, arg: string, label: string, o: { cls?: string; off?: boolean; title?: string } = {}) => `<button class="btn ${o.cls ?? ''}" data-act="${act}" data-arg="${arg}" ${o.off ? 'disabled' : ''} ${o.title ? `title="${o.title}"` : ''}>${label}</button>`;

/** Put a label over a point in the scene, but never partly off the screen, where a finger could not reach it. */
export function pinLabel(e: HTMLElement, at: { x: number; y: number }) {
  const half = e.offsetWidth / 2 + 10, x = Math.max(half, Math.min(innerWidth - half, at.x)), y = Math.max(e.offsetHeight + 60, at.y);
  e.style.transform = `translate(${x}px,${y}px) translate(-50%,-100%)`;
}
