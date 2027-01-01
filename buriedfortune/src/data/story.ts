import type { LocationDef } from '../core/types';

/**
 * Ada Quill's trail: a hunt that runs beside the ordinary game. Positions are metres from the left edge of a site.
 * Landmarks stand in the same place on every trip, so a clue can be measured from them. One pace is one metre.
 */
export type MarkKind = 'plough' | 'wave' | 'hare' | 'bell' | 'mountain' | 'owl' | 'fox' | 'stag';
export type LandmarkKind = 'sundial' | 'milestone' | 'sluice' | 'stone' | 'bellframe' | 'chapel' | 'cairn' | 'lamp';
export interface Landmark {
  id: string; site: string; x: number; kind: LandmarkKind;
  /** Used in running text: "paces from the sundial". */
  name: string;
  /** Height of the model, for its label. */
  h: number;
  text: string;
  mark?: MarkKind;
  /** Number of stones in a cairn. */
  stones?: number;
}
const lm = (l: Landmark) => l;

export const LANDMARKS: Landmark[] = [
  lm({ id: 'sundial', site: 'park', x: 38, kind: 'sundial', name: 'the sundial', h: 1.5, text: 'Given by Ada Quill, 1884.\nWalk towards evening, one pace for every year I have kept silent.' }),
  lm({ id: 'milestone', site: 'farm', x: 62, kind: 'milestone', name: 'the milestone', h: 1.4, text: 'Tinker\'s Rest 9. Old Merrow 14. The Pass 31.' }),
  lm({ id: 'sluice', site: 'creek', x: 33, kind: 'sluice', name: 'the old sluice', h: 1.9, text: 'Ounces washed, last week of October.\nMonday 4. Tuesday 3. Wednesday 6.\nThursday 19. Friday 22. Saturday 9.' }),
  lm({ id: 'owl', site: 'forest', x: 28, kind: 'stone', name: 'the owl stone', h: 1.5, mark: 'owl', text: 'It lies under the fox.' }),
  lm({ id: 'stag', site: 'forest', x: 52, kind: 'stone', name: 'the stag stone', h: 1.5, mark: 'stag', text: 'It lies under me, or under the owl.' }),
  lm({ id: 'hare', site: 'forest', x: 76, kind: 'stone', name: 'the hare stone', h: 1.5, mark: 'hare', text: 'It does not lie under me.' }),
  lm({ id: 'fox', site: 'forest', x: 101, kind: 'stone', name: 'the fox stone', h: 1.5, mark: 'fox', text: 'It does not lie under me.' }),
  lm({ id: 'bellframe', site: 'village', x: 37, kind: 'bellframe', name: 'the bell frame', h: 3, text: 'An empty frame. The rope is still tied to the post.' }),
  lm({ id: 'chapel', site: 'village', x: 95, kind: 'chapel', name: 'the chapel door', h: 3.2, text: 'The door still stands, but the chapel behind it is gone.' }),
  lm({ id: 'cairn1', site: 'valley', x: 34, kind: 'cairn', name: 'the small cairn', h: 1.4, stones: 5, text: 'Flat stones, stacked one on another. No writing.' }),
  lm({ id: 'cairn2', site: 'valley', x: 74, kind: 'cairn', name: 'the tall cairn', h: 2.4, stones: 9, text: 'Flat stones, stacked one on another. No writing.' }),
  lm({ id: 'cairn3', site: 'valley', x: 100, kind: 'cairn', name: 'the middle cairn', h: 1.9, stones: 7, text: 'Flat stones, stacked one on another. No writing.' }),
  ...([['mountain', 24, 'a mountain'], ['hare', 40, 'a hare'], ['plough', 56, 'a plough'], ['wave', 88, 'a wave'], ['bell', 102, 'a bell']] as const)
    .map(([mark, x, a]) => lm({ id: `lamp-${mark}`, site: 'hollow', x, kind: 'lamp', name: `the ${mark} lamp`, h: 2.5, mark, text: `An iron lamp. ${a[0].toUpperCase()}${a.slice(1)} is cut into the post.` })),
];

/** Places where a piece of the trail is hidden. */
export interface Hiding {
  item: string; site: string; x: number; depth: number;
  /** Item that has to be found first. */
  after: string | null;
}
export const HIDINGS: Hiding[] = [
  { item: 'q_bottle', site: 'park', x: 38 + 26, depth: 0.75, after: null },
  { item: 'q_slate', site: 'farm', x: 62 - 21, depth: 1.15, after: 'q_bottle' },
  // The middle of a panning spot, so every way of counting nineteen paces lands in it.
  { item: 'q_plumb', site: 'creek', x: 33 + 19, depth: 0, after: 'q_bottle' },
  { item: 'q_horn', site: 'forest', x: 76, depth: 1.6, after: 'q_bottle' },
  { item: 'q_tinder', site: 'village', x: (37 + 95) / 2, depth: 1.9, after: 'q_bottle' },
  { item: 'q_key', site: 'valley', x: 74 - 21, depth: 2.3, after: 'q_tinder' },
];

export const CUTTING = {
  headline: 'Goldcreek\'s missing gold: did Ada Quill hide it?',
  title: 'From the Tinker\'s Rest Gazette',
  text: 'The claims office at Goldcreek burned on 9 November 1858. The savings of 212 miners were gone from the safe, and so was the clerk, Ada Quill. She settled here in Tinker\'s Rest and never spoke of it.\nDetector clubs have searched Willow Park for years, because of the sundial she gave the town. They found nothing. Glass and slate make no sound in a detector.',
};
export const LETTER = {
  title: 'Letter from the bottle',
  text: 'The company meant to keep the miners\' gold. On the night of the fire I moved it to a hollow in the hills. It is on no map. I drew the maps.\nWhat you need lies in five places. When you stand in the hollow, light the lamps in the order of this letter.\nA. Quill',
};
export const EPILOGUE = {
  title: 'Page from the strongbox',
  text: 'To whoever lit the lamps: it is all here, to the ounce. I meant to give it back, but the miners had scattered and the company was still looking. I hope you had to work for it. They did.\nA. Quill',
};
export const CIPHER_SHIFT = 9;
export const CIPHER_PLAIN = 'TWENTY ONE PACES TOWARDS MORNING';

export interface Clue {
  item: string; site: string;
  /** The passage that points here. */
  text: string;
  hints: string[];
}
export const CLUES: Clue[] = [
  { item: 'q_bottle', site: 'park', text: 'The newspaper mentions a sundial in Willow Park.', hints: ['Read the sundial. It asks for a number of years. The newspaper has one of the dates.', 'The sun sets on the right. From 1858 to 1884 is 26 years.'] },
  { item: 'q_slate', site: 'farm', text: 'The first is by the milestone at Harrow Farm. The rest is in office cipher: every letter is moved on by the day of the fire.', hints: ['The newspaper has the date of the fire.', 'Turn the dial to 9. The sun rises on the left.'] },
  { item: 'q_plumb', site: 'creek', text: 'The second is in Amber Creek. One day the river gave us more than on all the days before it put together. From our old sluice, go that many paces downstream and pan down to the rock.', hints: ['The tally is nailed to the sluice. Add up the days, one at a time.', 'Thursday: 19 ounces against 13 before it. The water runs to the right, and the third pan reaches the rock.'] },
  { item: 'q_horn', site: 'forest', text: 'The third is in Hollowroot Forest, at the foot of a stone. Four thieves each cut one, and only one of the four told the truth.', hints: ['Read all four stones. The owl and the fox contradict each other, so one of those two is the honest one.', 'That means the hare is lying.'] },
  { item: 'q_tinder', site: 'village', text: 'The fourth is in Old Merrow, exactly as far from the bell frame as from the chapel door.', hints: ['Read one of them, then walk to the other and count the paces.', 'It is 58 paces between them. Dig at 29.'] },
  { item: 'q_key', site: 'valley', text: 'The fifth went to Stormpeak with the mule train. What I know of it is in the fourth.', hints: ['The verse is on the lid of the tinderbox. Count the stones in all three cairns.', 'The cairns have 9, 7 and 5 stones. Go 21 paces left from the tall one.'] },
];
export const MAP_CLUE = {
  title: 'The hollow', text: 'The slate, the plumb bob and the horn each put the hollow on a line. Stretch threads on the map at the Land Office and mark the place where they cross.',
  hints: ['Two lines are enough. Pick one site and then another to stretch a thread between them.', 'Stretch one from Old Merrow to Far Goldcreek and one from Stormpeak Valley to the Temple of Oss.'],
};
export const LAMP_CLUE = {
  title: 'Lantern Hollow', text: 'Five lamps, each with a mark on the post. Light them in the order of the letter.',
  hints: ['Each thing you found carries one of the marks. The letter lists the places in order.', 'Plough, wave, hare, bell, mountain.'],
};
export const LAMP_ORDER: MarkKind[] = ['plough', 'wave', 'hare', 'bell', 'mountain'];
export const VAULT = { x: 72, depth: 3.5, slabDepth: 2.1 };

/** Off every map. Its place is where the lines from the slate, the plumb bob and the horn cross. */
export const HOLLOW: LocationDef = {
  id: 'hollow', name: 'Lantern Hollow', blurb: 'A valley left off the maps',
  history: 'Ada Quill hid the miners\' gold here in 1858. The gate has been locked since.',
  challenge: 'The sun never gets over the ridge.', permit: 0, fee: 0, duration: 260, width: 120, density: 1.9,
  rarity: { junk: 26, common: 24, uncommon: 31, rare: 16, legendary: 2 },
  tags: { mining: 1, wild: 0.5 }, depthScale: 1.25, provenance: 1.2, mineralization: 0.3, corrosion: 0.35,
  maxSlope: 4.5, rocks: 1.6, roots: 1, roughness: 0.3, mapPos: [72.8, 25.8],
  layers: [{ color: 0x46382e, hardness: 0.9, until: 1 }, { color: 0x6b5440, hardness: 1.1, until: 2.6 }, { color: 0x857257, hardness: 1.4, until: 4.8 }, { color: 0x565a63, hardness: 2.4, until: 99 }],
  theme: { skyTop: 0x33506e, skyBottom: 0xb9a99a, sun: 0xd8d6e8, hills: [0x3b5a48, 0x54706a, 0x7e929a], grass: [0x43704a, 0x74904f], grassAmount: 0.95, props: [['pine', 30], ['deadtree', 6], ['bush', 9], ['rock', 9], ['minecart', 3], ['reeds', 6]], ambience: 'wind', mountains: true, gloom: 0.5 },
};
