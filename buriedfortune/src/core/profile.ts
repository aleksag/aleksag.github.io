import type { Category, FoundItem, Profile, Settings } from './types';
import { BALANCE } from '../data/balance';
import { CATEGORIES } from '../data/treasures';
import { newStory } from '../systems/Story';

export const SAVE_VERSION = 1;
export const SLOTS = [1, 2, 3] as const;
const KEY = (slot: number) => `buried-fortune/save-${slot}`;
const SETTINGS_KEY = 'buried-fortune/settings';

export function newProfile(seed = Math.floor(Math.random() * 1e9)): Profile {
  const market = {} as Record<Category, number[]>;
  for (const c of Object.keys(CATEGORIES) as Category[]) market[c] = [1];
  return {
    version: SAVE_VERSION, money: BALANCE.startMoney, day: 1, seed,
    detector: 'd1', digger: 's1', ownedDetectors: ['d1'], ownedDiggers: ['s1'], accessories: [], permits: ['park'],
    stash: [], auctions: [], journal: {}, museum: [], dust: 0, pan: 'p1', ownedPans: ['p1'], setsClaimed: [], market,
    headline: 'Metal detecting now allowed in Willow Park.', ledger: [],
    stats: { expeditions: 0, found: 0, holes: 0, panned: 0, earned: 0, spent: 0, bestFind: 0, bestFindName: '' }, tutorialDone: false, panningTaught: false, story: newStory(),
  };
}

export const defaultSettings = (): Settings => ({ master: 0.8, music: 0.5, effects: 0.8, detector: 0.7, shadows: true });

/** localStorage persistence. Bad or foreign data never throws; it just reads as an empty slot. */
export class SaveManager {
  constructor(private store: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>) {}

  load(slot: number): Profile | null {
    try {
      const raw = this.store.getItem(KEY(slot));
      if (!raw) return null;
      const data = JSON.parse(raw) as Profile;
      if (!data || data.version !== SAVE_VERSION || typeof data.money !== 'number') return null;
      // Fields added after a save was written fall back to fresh defaults.
      const base = newProfile(data.seed);
      return { ...base, ...data, stats: { ...base.stats, ...data.stats }, market: { ...base.market, ...data.market }, story: { ...base.story, ...data.story } };
    } catch { return null; }
  }
  save(slot: number, p: Profile): boolean {
    try { this.store.setItem(KEY(slot), JSON.stringify(p)); return true; } catch { return false; }
  }
  remove(slot: number) { try { this.store.removeItem(KEY(slot)); } catch { /* storage unavailable */ } }

  loadSettings(): Settings {
    try { return { ...defaultSettings(), ...JSON.parse(this.store.getItem(SETTINGS_KEY) ?? '{}') }; } catch { return defaultSettings(); }
  }
  saveSettings(s: Settings) { try { this.store.setItem(SETTINGS_KEY, JSON.stringify(s)); } catch { /* storage unavailable */ } }
}

export function recordFind(p: Profile, item: FoundItem, value: number, name: string): boolean {
  const entry = p.journal[item.defId];
  p.journal[item.defId] = { count: (entry?.count ?? 0) + 1, best: Math.max(entry?.best ?? 0, value) };
  p.stats.found += 1;
  if (value > p.stats.bestFind) { p.stats.bestFind = value; p.stats.bestFindName = name; }
  return !entry;
}
