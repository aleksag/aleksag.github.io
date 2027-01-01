import { describe, expect, test } from 'vitest';
import { newProfile, SaveManager } from '../src/core/profile';
import type { Profile } from '../src/core/types';
import { DETECTORS, DIGGERS } from '../src/data/equipment';
import { LOCATIONS, SITES, locationById } from '../src/data/locations';
import { CIPHER_SHIFT, CLUES, HIDINGS, HOLLOW, LANDMARKS, LAMP_ORDER, VAULT } from '../src/data/story';
import { STORY_ITEMS, TREASURES } from '../src/data/treasures';
import { sense } from '../src/systems/Detection';
import * as eco from '../src/systems/Economy';
import { cellAt, fillPan, generateRiver } from '../src/systems/Panning';
import { PANS } from '../src/data/panning';
import { digStroke, exposure } from '../src/systems/Excavation';
import { buryStory, decipher, hearRumour, hiddenItem, hidingAt, holds, keepStoryItem, markMap, openClues, openGate } from '../src/systems/Story';
import { generateDeposit } from '../src/systems/TreasureGenerator';
import { TerrainData } from '../src/world/TerrainData';

const at = (id: string) => LANDMARKS.find((l) => l.id === id)!, spot = (id: string) => HIDINGS.find((h) => h.item === id)!;
const player = (...found: string[]): Profile => { const p = newProfile(1); p.tutorialDone = true; p.stats.expeditions = 2; p.story.found = found; return p; };
const setup = (p: Profile, site: string, seed = 5) => { const loc = locationById(site), t = new TerrainData(loc, seed), d = generateDeposit(loc, t, seed, 3); return { loc, t, d, ...buryStory(p, loc, t, d, seed) }; };

describe('the puzzles agree with where things are hidden', () => {
  test('park: years of silence', () => { expect(spot('q_bottle').x - at('sundial').x).toBe(1884 - 1858); });
  test('farm: the dial turned to the day of the fire', () => { expect(decipher(CIPHER_SHIFT)).toBe('TWENTY ONE PACES TOWARDS MORNING'); expect(at('milestone').x - spot('q_slate').x).toBe(21); });
  test('creek: exactly one day beats all the days before it', () => {
    const days = [...at('sluice').text.matchAll(/day (\d+)/g)].map((m) => +m[1]); expect(days).toHaveLength(6);
    const big = days.filter((d, i) => i > 0 && d > days.slice(0, i).reduce((a, b) => a + b, 0)); expect(big).toEqual([19]);
    const river = generateRiver(locationById('creek'), 9, 1), cells = [18.5, 19, 19.49].map((n) => cellAt(river, at('sluice').x + n)); expect(new Set(cells).size).toBe(1); expect(cells[0]).not.toBeNull();
  });
  test('forest: one honest thief leaves one possible stone', () => {
    const says: Record<string, (x: string) => boolean> = { owl: (x) => x === 'fox', stag: (x) => x === 'stag' || x === 'owl', hare: (x) => x !== 'hare', fox: (x) => x !== 'fox' };
    const fits = Object.keys(says).filter((x) => Object.values(says).filter((f) => f(x)).length === 1); expect(fits).toEqual(['hare']); expect(spot('q_horn').x).toBe(at('hare').x);
  });
  test('village: halfway', () => { expect(spot('q_tinder').x - at('bellframe').x).toBe(at('chapel').x - spot('q_tinder').x); });
  test('stormpeak: every stone in all three cairns, from the tallest towards the smallest', () => {
    const c = LANDMARKS.filter((l) => l.kind === 'cairn').sort((a, b) => b.stones! - a.stones!), n = c.reduce((a, l) => a + l.stones!, 0); expect(spot('q_key').x).toBe(c[0].x + Math.sign(c[2].x - c[0].x) * n);
  });
  test('map: the three lines cross at the hollow', () => {
    const pos = (id: string) => locationById(id).mapPos, off = (a: string, b: string) => { const [x, y] = pos(a), [u, v] = pos(b), [h, k] = HOLLOW.mapPos; return Math.abs((u - x) * (k - y) - (v - y) * (h - x)) / Math.hypot(u - x, v - y); };
    expect(off('village', 'goldcreek')).toBeLessThan(0.3); expect(off('valley', 'ruins')).toBeLessThan(0.3); expect(Math.abs(pos('estate')[0] - HOLLOW.mapPos[0])).toBeLessThan(1.5); expect(pos('estate')[1]).toBeGreaterThan(HOLLOW.mapPos[1]);
    expect(SITES.every((s) => Math.hypot(s.mapPos[0] - HOLLOW.mapPos[0], s.mapPos[1] - HOLLOW.mapPos[1]) > 7)).toBe(true);
  });
  test('everything lies inside its site, clear of the truck', () => { for (const s of [...HIDINGS, ...LANDMARKS, { site: 'hollow', x: VAULT.x }]) { expect(s.x).toBeGreaterThan(12); expect(s.x).toBeLessThan(locationById(s.site).width - 4); } });
});

describe('the trail', () => {
  test('starts with a rumour after two trips, and hands over nothing', () => {
    const p = newProfile(1); expect(hearRumour(p)).toBe(false); p.tutorialDone = true; p.stats.expeditions = 1; expect(hearRumour(p)).toBe(false); p.stats.expeditions = 2;
    expect(hearRumour(p)).toBe(true); expect(hearRumour(p)).toBe(false); expect(p.story.found).toEqual([]); expect(p.stash).toEqual([]); expect(openClues(p).map((c) => c.site)).toEqual(['park']);
  });
  test('each piece appears only when its turn has come', () => {
    expect(hidingAt(player(), 'farm')).toBeNull(); expect(hidingAt(player(), 'park')?.item).toBe('q_bottle'); expect(hidingAt(player('q_bottle'), 'park')).toBeNull();
    for (const s of ['farm', 'creek', 'forest', 'village']) expect(hidingAt(player('q_bottle'), s), s).not.toBeNull();
    expect(hidingAt(player('q_bottle'), 'valley')).toBeNull(); expect(hidingAt(player('q_bottle', 'q_tinder'), 'valley')?.item).toBe('q_key');
  });
  test('detectors hear nothing over glass, slate and horn, but do hear the metal pieces', () => {
    const ctx = { detector: DETECTORS[5], mineralization: 0, discriminate: false, mineralScanner: false, time: 1 };
    for (const c of CLUES) { if (c.site === 'creek') continue; const { t, d, spot: s } = setup(player(...['q_bottle', 'q_tinder'].filter((i) => i !== c.item)), c.site); expect(s?.item).toBe(c.item); const only = d.buried.filter((b) => b.def.id === c.item), r = sense(s!.x, t.heightAt(s!.x), only, [], ctx); expect(r.strength > 0.2, c.item).toBe(!only[0].def.silent); }
  });
  test('a shovel of the right class gets each piece out', () => {
    for (const [site, tier, found] of [['park', 1, []], ['farm', 2, ['q_bottle']], ['forest', 3, ['q_bottle']], ['village', 3, ['q_bottle']], ['valley', 4, ['q_bottle', 'q_tinder']]] as [string, number, string[]][]) {
      const { t, d, spot: s } = setup(player(...found), site), b = d.buried.find((x) => x.def.id === s!.item)!; let n = 0; while (exposure(t, b) < 0.42 && n < 120) { digStroke(t, d.buried, s!.x + ((n % 3) - 1) * 0.2, DIGGERS[tier - 1], () => 0.5); for (let k = 0; k < 5; k++) t.settle(4); n++; }
      expect(n, site).toBeLessThan(80); expect(n, site).toBeGreaterThan(2);
    }
  });
  test('the plumb bob comes up in the third pan', () => {
    const p = player('q_bottle'), loc = locationById('creek'), river = generateRiver(loc, 3, 1), h = hidingAt(p, 'creek')!, cell = cellAt(river, h.x)!; cell.item = hiddenItem(h, loc, 1, 3);
    const pans = [1, 2, 3].map((s) => fillPan(cell, PANS[0], s, false).gold.some((g) => g.item?.defId === 'q_plumb')); expect(pans).toEqual([false, false, true]);
  });
  test('the slab keeps every tool off the reserve until the lamps are lit', () => {
    const p = player('q_bottle', 'q_tinder', 'q_key'), dig = (s: ReturnType<typeof setup>) => { const b = s.d.buried.find((x) => x.def.id === 'q_reserve')!; if (s.slab) s.t.obstacles.push(s.slab); for (let n = 0; n < 260; n++) { digStroke(s.t, s.d.buried, VAULT.x + ((n % 7) - 3) * 0.3, DIGGERS[5], () => 0.5); for (let k = 0; k < 4; k++) s.t.settle(4); } return exposure(s.t, b); };
    const shut = setup(p, 'hollow'); expect(shut.slab).not.toBeNull(); expect(dig(shut)).toBe(0); p.story.lit = true; const open = setup(p, 'hollow'); expect(open.slab).toBeNull(); expect(dig(open)).toBeGreaterThan(0.42);
    p.story.done = true; expect(setup(p, 'hollow').d.buried.some((b) => b.def.id === 'q_reserve')).toBe(false); expect(LAMP_ORDER).toHaveLength(5);
  });
  test('the hollow needs both the right mark on the map and the key', () => {
    const p = player(), [x, y] = HOLLOW.mapPos; expect(markMap(p, x, y)).toBe(false); keepStoryItem(p, 'q_bottle'); expect(markMap(p, x + 6, y)).toBe(false); expect(markMap(p, x + 1, y - 1)).toBe(true);
    expect(openGate(p)).toBe(false); keepStoryItem(p, 'q_key'); expect(openGate(p)).toBe(true); expect(p.permits).toContain('hollow');
  });
});

describe('story items and money', () => {
  const pieces = STORY_ITEMS.filter((d) => d.story);
  test('cannot be sold, auctioned or donated, even if one ended up in the stash', () => {
    expect(pieces).toHaveLength(6); const p = player(); p.money = 100; p.stash = pieces.map((d) => ({ uid: d.id, defId: d.id, condition: 1, baseValue: 500, estimateSeed: 0.5, appraised: true, restored: false, foundAt: 'park', day: 1 }));
    for (const d of pieces) { expect(eco.sell(p, d.id)).toBe(0); expect(eco.consign(p, d.id)).toBe(false); expect(eco.donate(p, d.id)).toBe(false); } expect(eco.sellAll(p, () => true)).toBe(0); expect(p.stash).toHaveLength(6); expect(p.money).toBe(100);
  });
  test('never turn up at random', () => { expect(TREASURES.some((t) => t.id.startsWith('q_'))).toBe(false); for (const l of [...LOCATIONS, HOLLOW]) for (let s = 1; s < 8; s++) expect(generateDeposit(l, new TerrainData(l, s), s, 1).buried.some((b) => b.def.id.startsWith('q_'))).toBe(false); });
  test('older saves load with the trail not yet begun', () => {
    const box = new Map<string, string>(), store = { getItem: (k: string) => box.get(k) ?? null, setItem: (k: string, v: string) => { box.set(k, v); }, removeItem: (k: string) => { box.delete(k); } }, saves = new SaveManager(store);
    const old = { ...newProfile(2), money: 777 } as Partial<Profile>; delete old.story; store.setItem('buried-fortune/save-1', JSON.stringify(old)); const p = saves.load(1)!; expect(p.money).toBe(777); expect(p.story.found).toEqual([]); expect(p.story.heard).toBe(false);
    keepStoryItem(p, 'q_bottle'); saves.save(1, p); expect(holds(saves.load(1)!, 'q_bottle')).toBe(true);
  });
});
