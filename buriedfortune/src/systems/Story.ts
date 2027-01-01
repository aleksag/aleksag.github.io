import { Rng } from '../core/rng';
import type { FoundItem, LocationDef, Profile, StoryState } from '../core/types';
import { CIPHER_PLAIN, CIPHER_SHIFT, CLUES, CUTTING, HIDINGS, HOLLOW, LANDMARKS, VAULT, type Hiding } from '../data/story';
import { treasureById } from '../data/treasures';
import type { Obstacle, TerrainData } from '../world/TerrainData';
import { makeItem, type Deposit } from './TreasureGenerator';

/** Rules of Ada Quill's trail. Plain functions on the profile, like the economy. */
export const newStory = (): StoryState => ({ heard: false, unread: false, found: [], read: [], hints: {}, dial: 0, mapped: false, lit: false, done: false });

export const holds = (p: Profile, item: string) => p.story.found.includes(item);
export const landmarksAt = (site: string) => LANDMARKS.filter((l) => l.site === site);

/** The paper prints the old story once the player knows the ropes. It gives nothing away but the rumour. */
export function hearRumour(p: Profile): boolean {
  if (p.story.heard || !p.tutorialDone || p.stats.expeditions < 2) return false;
  p.story.heard = p.story.unread = true; p.headline = CUTTING.headline;
  return true;
}

/** What is hidden at a site right now, if anything. */
export function hidingAt(p: Profile, site: string): Hiding | null {
  if (!p.tutorialDone) return null;
  return HIDINGS.find((h) => h.site === site && !holds(p, h.item) && (!h.after || holds(p, h.after))) ?? null;
}
export const openClues = (p: Profile) => CLUES.filter((c) => !holds(p, c.item) && (c.item === 'q_bottle' ? p.story.heard : holds(p, 'q_bottle')));

const storyItem = (id: string, loc: LocationDef, day: number, seed: number): FoundItem => ({ ...makeItem(treasureById(id), loc, new Rng(seed), day), condition: 0.9, appraised: true });
export const hiddenItem = (h: Hiding, loc: LocationDef, day: number, seed: number) => storyItem(h.item, loc, day, seed);

/** Puts the trail into a freshly generated site, and clears a little room around it. */
export function buryStory(p: Profile, loc: LocationDef, terrain: TerrainData, dep: Deposit, seed: number): { spot: Hiding | null; slab: Obstacle | null } {
  const put = (id: string, x: number, depth: number) => {
    const def = treasureById(id);
    dep.buried = dep.buried.filter((b) => Math.abs(b.x - x) > b.def.size + def.size + 0.7);
    dep.hotRocks = dep.hotRocks.filter((r) => Math.abs(r.x - x) > 1.2);
    dep.buried.push({ item: storyItem(id, loc, p.day, seed), def, x, y: terrain.originalAt(x) - depth, bias: 0.2, collected: false });
  };
  const spot = loc.theme.river ? null : hidingAt(p, loc.id);
  if (spot) put(spot.item, spot.x, spot.depth);
  let slab: Obstacle | null = null;
  if (loc.id === HOLLOW.id && !p.story.done) {
    put('q_reserve', VAULT.x, VAULT.depth);
    if (!p.story.lit) {
      dep.buried = dep.buried.filter((b) => b.def.id === 'q_reserve' || Math.abs(b.x - VAULT.x) > 2.2);
      slab = { kind: 'rock', slab: true, x: VAULT.x, y: terrain.originalAt(VAULT.x) - VAULT.slabDepth, rx: 1.7, ry: 0.3, hp: Infinity, maxHp: Infinity, alive: true, seed: 0.5 };
    }
  }
  return { spot, slab };
}

/** Story finds go straight into the notebook. They never enter the stash, so no shop can take them. */
export function keepStoryItem(p: Profile, id: string): boolean {
  if (holds(p, id)) return false;
  p.story.found.push(id); p.story.heard = p.story.unread = true;
  return true;
}
export function readLandmark(p: Profile, id: string) { if (!p.story.read.includes(id)) p.story.read.push(id); }
export function takeHint(p: Profile, key: string, max: number) { p.story.hints[key] = Math.min(max, (p.story.hints[key] ?? 0) + 1); }

const turn = (s: string, by: number) => s.replace(/[A-Z]/g, (c) => String.fromCharCode(65 + (((c.charCodeAt(0) - 65 + by) % 26) + 26) % 26));
export const CIPHER_TEXT = turn(CIPHER_PLAIN, CIPHER_SHIFT);
export const decipher = (dial: number) => turn(CIPHER_TEXT, -dial);

/** Map work opens with the letter. Marking the right spot is all it takes; nothing tells the player they are close. */
export const canMark = (p: Profile) => holds(p, 'q_bottle') && !p.story.mapped;
export function markMap(p: Profile, x: number, y: number): boolean {
  if (!canMark(p) || Math.hypot(x - HOLLOW.mapPos[0], y - HOLLOW.mapPos[1]) > 3.4) return false;
  p.story.mapped = p.story.unread = true;
  return true;
}
export const gateOpen = (p: Profile) => p.permits.includes(HOLLOW.id);
export function openGate(p: Profile): boolean {
  if (!p.story.mapped || !holds(p, 'q_key') || gateOpen(p)) return false;
  p.permits.push(HOLLOW.id); return true;
}
