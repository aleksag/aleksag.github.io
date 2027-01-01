import type { Category, Metal, Rarity, TreasureDef } from '../core/types';

/** Conductivity on the 0..99 target-ID scale. Gold overlaps with foil on purpose: that is the classic dilemma. */
export const METALS: Record<Metal, { name: string; id: number; corrodes: number; color: number }> = {
  iron: { name: 'Iron', id: 8, corrodes: 1, color: 0x7a4a33 },
  steel: { name: 'Steel', id: 17, corrodes: 0.8, color: 0x8d9194 },
  aluminium: { name: 'Aluminium', id: 33, corrodes: 0.3, color: 0xc4c9cc },
  nickel: { name: 'Nickel', id: 38, corrodes: 0.3, color: 0xb5b1a3 },
  gold: { name: 'Gold', id: 47, corrodes: 0, color: 0xffc53d },
  lead: { name: 'Lead', id: 55, corrodes: 0.4, color: 0x6e7480 },
  bronze: { name: 'Bronze', id: 66, corrodes: 0.45, color: 0xb07a3c },
  copper: { name: 'Copper', id: 78, corrodes: 0.5, color: 0xc96f43 },
  silver: { name: 'Silver', id: 90, corrodes: 0.2, color: 0xdfe5ea },
};

export const RARITIES: Record<Rarity, { name: string; color: string; order: number }> = {
  junk: { name: 'Junk', color: '#9a8f7e', order: 0 },
  common: { name: 'Common', color: '#7da453', order: 1 },
  uncommon: { name: 'Uncommon', color: '#3f93b5', order: 2 },
  rare: { name: 'Rare', color: '#a25bc4', order: 3 },
  legendary: { name: 'Legendary', color: '#eb9b1c', order: 4 },
};

export const CATEGORIES: Record<Category, string> = {
  junk: 'Scrap', coins: 'Coins', jewelry: 'Jewelry', relics: 'Relics', gold: 'Gold', curios: 'Curios',
};

const t = (d: TreasureDef) => d;

export const TREASURES: TreasureDef[] = [
  // ---- Junk -------------------------------------------------------------
  t({ id: 'cap', name: 'Bottle Cap', category: 'junk', rarity: 'junk', value: [1, 2], weight: 0.01, size: 0.13, slots: 1, metal: 'steel', depth: [0.2, 0.9], desc: 'Crown cork from a beer bottle. The lining has gone.', model: 'cap', tags: ['modern', 'sea'], weightFactor: 1.4 }),
  t({ id: 'nail', name: 'Rusty Nail', category: 'junk', rarity: 'junk', value: [1, 2], weight: 0.02, size: 0.14, slots: 1, metal: 'iron', depth: [0.2, 1.4], desc: 'Hand-forged, square in section, bent at the tip.', model: 'nail', tags: ['rural', 'village', 'noble', 'mining'], weightFactor: 1.5 }),
  t({ id: 'can', name: 'Tin Can', category: 'junk', rarity: 'junk', value: [2, 4], weight: 0.1, size: 0.2, slots: 1, metal: 'steel', depth: [0.3, 1.3], desc: 'Opened with a knife. Traces of the label remain.', model: 'can', tags: ['modern', 'wild', 'mining', 'desert', 'sea'] }),
  t({ id: 'scrap', name: 'Scrap Metal', category: 'junk', rarity: 'junk', value: [4, 9], weight: 1.5, size: 0.24, slots: 1, metal: 'iron', depth: [0.4, 1.8], desc: 'Cast fragment, probably from a plough or stove.', model: 'scrap', tags: ['rural', 'village', 'mining', 'modern', 'desert', 'ancient'] }),
  t({ id: 'hammer', name: 'Old Hammer', category: 'junk', rarity: 'junk', value: [6, 14], weight: 1.1, size: 0.26, slots: 1, metal: 'iron', depth: [0.4, 1.8], desc: 'Claw hammer head. The handle has rotted away.', model: 'hammer', tags: ['rural', 'village', 'mining', 'noble'] }),
  t({ id: 'foil', name: 'Aluminum Foil', category: 'junk', rarity: 'junk', value: [1, 1], weight: 0.01, size: 0.13, slots: 1, metal: 'aluminium', depth: [0.15, 0.7], desc: 'Folded kitchen foil. Gives nearly the same reading as gold.', model: 'foil', tags: ['modern', 'sea', 'wild', 'rural', 'desert'], weightFactor: 1.3 }),
  t({ id: 'musket', name: 'Lead Shot', category: 'junk', rarity: 'junk', value: [3, 8], weight: 0.05, size: 0.12, slots: 1, metal: 'lead', depth: [0.4, 1.6], period: '18th century', desc: 'Musket ball, flattened on one side by impact.', model: 'nugget', tags: ['wild', 'noble', 'ancient', 'rural'] }),

  // ---- Common -----------------------------------------------------------
  t({ id: 'moderncoin', name: 'Modern Coins', category: 'coins', rarity: 'common', value: [12, 26], weight: 0.05, size: 0.15, slots: 1, metal: 'nickel', depth: [0.2, 1.1], desc: 'Loose change, a few decades old.', model: 'coins', tags: ['modern', 'sea'], weightFactor: 1.6 }),
  t({ id: 'copperpenny', name: 'Copper Penny', category: 'coins', rarity: 'common', value: [16, 34], weight: 0.02, size: 0.14, slots: 1, metal: 'copper', depth: [0.3, 1.4], period: '19th century', desc: 'The date is worn, but the portrait is still clear.', model: 'coin', tags: ['modern', 'rural', 'village', 'noble'], weightFactor: 1.4 }),
  t({ id: 'horseshoe', name: 'Lucky Horseshoe', category: 'curios', rarity: 'common', value: [18, 36], weight: 0.6, size: 0.25, slots: 1, metal: 'iron', depth: [0.4, 1.5], period: '19th century', desc: 'Fits a working horse. Two nails are still in place.', model: 'horseshoe', tags: ['rural', 'village', 'wild', 'mining'] }),
  t({ id: 'spoon', name: 'Silver-Plated Spoon', category: 'curios', rarity: 'common', value: [20, 42], weight: 0.05, size: 0.18, slots: 1, metal: 'nickel', depth: [0.3, 1.4], period: 'Edwardian', desc: 'Teaspoon with a shell pattern. The plating is worn at the bowl.', model: 'spoon', tags: ['modern', 'village', 'noble', 'rural'] }),
  t({ id: 'key', name: 'Iron Key', category: 'curios', rarity: 'common', value: [18, 40], weight: 0.1, size: 0.18, slots: 1, metal: 'iron', depth: [0.3, 1.6], period: '18th century', desc: 'Large door key with a kidney-shaped bow.', model: 'key', tags: ['village', 'noble', 'rural', 'ancient'] }),
  t({ id: 'kettle', name: 'Copper Kettle', category: 'curios', rarity: 'common', value: [34, 70], weight: 1.4, size: 0.3, slots: 2, metal: 'copper', depth: [0.6, 1.9], period: '19th century', desc: 'Riveted copper. The spout is dented and the lid is missing.', model: 'kettle', tags: ['village', 'mining', 'wild', 'rural', 'desert'] }),
  t({ id: 'costumering', name: 'Costume Ring', category: 'jewelry', rarity: 'common', value: [14, 38], weight: 0.01, size: 0.13, slots: 1, metal: 'nickel', depth: [0.2, 1.0], desc: 'Plated band with a glass stone.', model: 'gemring', tags: ['modern', 'sea'] }),
  t({ id: 'bronzebuckle', name: 'Bronze Buckle', category: 'relics', rarity: 'common', value: [28, 60], weight: 0.08, size: 0.16, slots: 1, metal: 'bronze', depth: [0.5, 1.9], period: 'Medieval', desc: 'Belt buckle with traces of gilding.', model: 'brooch', tags: ['ancient', 'noble', 'wild', 'desert'] }),

  // ---- Uncommon ---------------------------------------------------------
  t({ id: 'silvercoin', name: 'Silver Half Dollar', category: 'coins', rarity: 'uncommon', value: [60, 130], weight: 0.03, size: 0.16, slots: 1, metal: 'silver', depth: [0.5, 1.9], period: '1890s', desc: '90 percent silver. Little wear on the reverse.', model: 'coin', tags: ['modern', 'rural', 'village', 'noble', 'mining', 'sea'], weightFactor: 1.6 }),
  t({ id: 'wristwatch', name: 'Steel Wristwatch', category: 'jewelry', rarity: 'uncommon', value: [55, 150], weight: 0.08, size: 0.17, slots: 1, metal: 'steel', depth: [0.3, 1.4], period: '1960s', desc: 'Hand-wound. Stopped at 4:17.', model: 'watch', tags: ['modern', 'sea', 'wild'] }),
  t({ id: 'silverlocket', name: 'Silver Locket', category: 'jewelry', rarity: 'uncommon', value: [80, 190], weight: 0.03, size: 0.16, slots: 1, metal: 'silver', depth: [0.4, 1.7], period: 'Victorian', desc: 'Opens to two painted portraits, both still legible.', model: 'necklace', tags: ['modern', 'sea', 'village', 'noble'] }),
  t({ id: 'bell', name: 'Bronze Hand Bell', category: 'curios', rarity: 'uncommon', value: [90, 200], weight: 0.9, size: 0.26, slots: 2, metal: 'bronze', depth: [0.7, 2.2], period: '18th century', desc: 'Table bell for calling servants. The clapper is intact.', model: 'bell', tags: ['village', 'noble', 'rural', 'desert'] }),
  t({ id: 'compass', name: 'Brass Field Compass', category: 'curios', rarity: 'uncommon', value: [100, 220], weight: 0.2, size: 0.18, slots: 1, metal: 'copper', depth: [0.5, 2.0], period: '1840s', desc: 'Surveyor\'s compass. The needle still settles north.', model: 'compass', tags: ['sea', 'wild', 'mining', 'desert'] }),
  t({ id: 'roman_coin', name: 'Bronze Sestertius', category: 'coins', rarity: 'uncommon', value: [110, 240], weight: 0.03, size: 0.17, slots: 1, metal: 'bronze', depth: [0.9, 2.6], period: 'Roman, 2nd century', desc: 'Struck in Rome. Emperor on the front, Fortuna on the back.', model: 'coin', tags: ['ancient', 'rural', 'wild', 'desert'] }),
  t({ id: 'dagger', name: 'Bronze Dagger', category: 'relics', rarity: 'uncommon', value: [140, 320], weight: 0.5, size: 0.28, slots: 1, metal: 'bronze', depth: [1.0, 2.7], period: 'Bronze Age', desc: 'Leaf-shaped blade with four rivet holes at the grip.', model: 'dagger', tags: ['ancient', 'wild', 'desert'] }),
  t({ id: 'goldflake', name: 'Small Gold Nugget', category: 'gold', rarity: 'uncommon', value: [120, 280], weight: 0.02, size: 0.13, slots: 1, metal: 'gold', depth: [0.7, 2.4], desc: 'River-worn gold, about 20 grams.', model: 'nugget', tags: ['mining', 'wild', 'desert', 'river'], weightFactor: 1.4 }),
  t({ id: 'goblet', name: 'Pewter Goblet', category: 'relics', rarity: 'uncommon', value: [90, 210], weight: 0.6, size: 0.24, slots: 1, metal: 'lead', depth: [0.7, 2.2], period: '17th century', desc: 'Tavern cup with the maker\'s mark under the foot.', model: 'cup', tags: ['noble', 'village', 'ancient'] }),
  t({ id: 'goldtooth', name: 'Gold Tooth', category: 'curios', rarity: 'uncommon', value: [90, 190], weight: 0.004, size: 0.12, slots: 1, metal: 'gold', depth: [0.4, 1.2], period: '1850s', desc: 'A molar crown, hammered from a coin. The owner is not on record.', model: 'tooth', tags: ['river'], weightFactor: 0.9 }),

  // ---- Rare -------------------------------------------------------------
  t({ id: 'goldring', name: 'Gold Wedding Ring', category: 'jewelry', rarity: 'rare', value: [320, 680], weight: 0.01, size: 0.14, slots: 1, metal: 'gold', depth: [0.6, 1.9], desc: 'Plain band, engraved inside with two initials and a date.', model: 'ring', tags: ['modern', 'sea', 'village', 'noble'], weightFactor: 1.5 }),
  t({ id: 'goldcoin', name: 'Gold Eagle Coin', category: 'coins', rarity: 'rare', value: [480, 980], weight: 0.03, size: 0.16, slots: 1, metal: 'gold', depth: [1.0, 2.8], period: '1870s', desc: 'Ten-dollar piece from the San Francisco mint.', model: 'coin', tags: ['rural', 'mining', 'village', 'desert', 'sea'] }),
  t({ id: 'nugget', name: 'Gold Nugget', category: 'gold', rarity: 'rare', value: [620, 1500], weight: 0.12, size: 0.17, slots: 1, metal: 'gold', depth: [1.2, 3.4], desc: 'Smooth and heavy, with quartz still attached.', model: 'nugget', tags: ['mining', 'wild', 'desert', 'river'], weightFactor: 1.5 }),
  t({ id: 'emeraldring', name: 'Emerald Signet Ring', category: 'jewelry', rarity: 'rare', value: [700, 1600], weight: 0.02, size: 0.15, slots: 1, metal: 'gold', depth: [1.0, 2.9], period: 'Georgian', desc: 'Carved with a crest. Used to seal letters in wax.', model: 'gemring', tags: ['noble', 'sea', 'village'] }),
  t({ id: 'fibula', name: 'Gilded Brooch', category: 'relics', rarity: 'rare', value: [600, 1400], weight: 0.05, size: 0.18, slots: 1, metal: 'silver', depth: [1.2, 3.1], period: 'Early medieval', desc: 'Two animals, each biting the other. Silver under the gilding.', model: 'brooch', tags: ['ancient', 'wild', 'rural', 'noble'] }),
  t({ id: 'helmet', name: 'Legionary Helmet', category: 'relics', rarity: 'rare', value: [1100, 2600], weight: 2.2, size: 0.38, slots: 3, metal: 'bronze', depth: [1.6, 3.7], period: 'Roman, 1st century', desc: 'Infantry pattern. One cheek guard survives.', model: 'helmet', tags: ['ancient', 'rural', 'desert', 'wild'] }),
  t({ id: 'raredollar', name: 'Misprinted Silver Dollar', category: 'coins', rarity: 'rare', value: [800, 1900], weight: 0.03, size: 0.17, slots: 1, metal: 'silver', depth: [0.9, 2.6], period: '1804', desc: 'The eagle was struck twice. Four others are known.', model: 'coin', tags: ['modern', 'village', 'noble', 'mining'], weightFactor: 0.6 }),
  t({ id: 'pocketwatch', name: 'Gold Pocket Watch', category: 'jewelry', rarity: 'rare', value: [650, 1400], weight: 0.12, size: 0.18, slots: 1, metal: 'gold', depth: [0.9, 2.6], period: '1880s', desc: 'Hunter case, signed movement. It still runs.', model: 'compass', tags: ['noble', 'mining', 'village', 'modern'], weightFactor: 0.8 }),
  t({ id: 'mask', name: 'Ceremonial Mask', category: 'relics', rarity: 'rare', value: [1400, 3200], weight: 1.2, size: 0.34, slots: 2, metal: 'copper', depth: [1.8, 4.2], period: 'c. 900 BC', desc: 'Beaten copper with inlaid eyes. Made to be worn.', model: 'mask', tags: ['ancient', 'desert'] }),
  t({ id: 'leafgold', name: 'Crystalline Gold', category: 'gold', rarity: 'rare', value: [900, 2000], weight: 0.03, size: 0.17, slots: 1, metal: 'gold', depth: [0.8, 1.2], desc: 'Grown as a fern-like crystal. Most are ground flat by the river.', model: 'leafgold', tags: ['river'], weightFactor: 0.7 }),

  // ---- Legendary --------------------------------------------------------
  t({ id: 'chest', name: 'Buried Treasure Chest', category: 'gold', rarity: 'legendary', value: [3800, 8500], weight: 24, size: 0.55, slots: 5, metal: 'gold', depth: [2.0, 4.4], period: '18th century', desc: 'Iron-bound oak, still locked. Something shifts inside.', model: 'chest', tags: ['sea', 'wild', 'village', 'noble', 'modern'] }),
  t({ id: 'hoard', name: 'Ancient Coin Hoard', category: 'coins', rarity: 'legendary', value: [4500, 9800], weight: 9, size: 0.45, slots: 4, metal: 'silver', depth: [1.9, 4.4], period: 'Roman, 3rd century', desc: 'Several hundred coins in a broken pot, buried in one go.', model: 'hoard', tags: ['ancient', 'rural', 'wild', 'desert', 'village'] }),
  t({ id: 'crown', name: 'The Drowned Crown', category: 'relics', rarity: 'legendary', value: [12000, 26000], weight: 1.6, size: 0.36, slots: 2, metal: 'gold', depth: [2.8, 5.6], period: '7th century', desc: 'Gold circlet with garnets and sapphires. The chronicles say it was lost at a river crossing.', model: 'crown', tags: ['ancient', 'noble', 'sea'], weightFactor: 0.55 }),
  t({ id: 'idol', name: 'Golden Sun Idol', category: 'relics', rarity: 'legendary', value: [15000, 32000], weight: 3.8, size: 0.4, slots: 3, metal: 'gold', depth: [3.0, 6.2], period: 'c. 1400 BC', desc: 'Cast in one piece. The face is worn smooth by hands.', model: 'idol', tags: ['ancient', 'desert'], weightFactor: 0.7 }),
  t({ id: 'motherlode', name: 'Mother Lode Nugget', category: 'gold', rarity: 'legendary', value: [9000, 24000], weight: 11, size: 0.44, slots: 3, metal: 'gold', depth: [2.8, 6.2], desc: 'Eleven kilograms in a single piece.', model: 'nugget', tags: ['mining', 'wild'] }),
  t({ id: 'kingsword', name: "The Wanderer's Sword", category: 'relics', rarity: 'legendary', value: [7000, 16000], weight: 1.9, size: 0.5, slots: 3, metal: 'steel', depth: [2.2, 5.0], period: '9th century', desc: 'Pattern-welded, with runes along the fuller. It reads as iron, so most people walk past it.', model: 'sword', tags: ['ancient', 'wild', 'rural'], weightFactor: 0.8 }),
  t({ id: 'skydisc', name: 'Star-Reader Disc', category: 'relics', rarity: 'legendary', value: [16000, 38000], weight: 2.1, size: 0.4, slots: 2, metal: 'bronze', depth: [2.8, 5.8], period: 'c. 1600 BC', desc: 'Bronze inlaid with gold: sun, moon and thirty-two stars.', model: 'disc', tags: ['ancient', 'desert', 'wild'], weightFactor: 0.4 }),
  t({ id: 'goldbar', name: 'Stagecoach Gold Bar', category: 'gold', rarity: 'legendary', value: [6500, 13000], weight: 12.4, size: 0.34, slots: 3, metal: 'gold', depth: [2.0, 4.6], period: '1870s', desc: 'Assay stamp and serial number match a robbery reported in 1874.', model: 'bar', tags: ['mining', 'desert', 'rural', 'modern'], weightFactor: 0.8 }),
];

/** The pieces of Ada Quill's trail. Kept out of TREASURES, so they never turn up at random and never show as missing. */
const q = (id: string, name: string, model: TreasureDef['model'], metal: Metal, size: number, desc: string, o: Partial<TreasureDef> = {}): TreasureDef => ({ id, name, category: 'curios', rarity: 'rare', value: [0, 0], weight: 0.5, size, slots: 0, metal, depth: [1, 1], desc, model, tags: [], story: true, ...o });
export const STORY_ITEMS: TreasureDef[] = [
  q('q_bottle', 'Sealed Bottle', 'bottle', 'lead', 0.24, 'Green glass, stopped with wax. There is a letter inside.', { silent: true }),
  q('q_slate', 'Quill\'s Slate', 'slate', 'lead', 0.26, 'Scratched on the front: "The hollow lies on a straight line between Old Merrow and Far Goldcreek." On the back, a plough.', { silent: true }),
  q('q_plumb', 'Brass Plumb Bob', 'plumb', 'copper', 0.2, 'Engraved round the top: "The hollow lies on a straight line between Stormpeak Valley and the Temple of Oss." Below it, a wave.'),
  q('q_horn', 'Carved Horn', 'horn', 'lead', 0.27, 'Cut into the side: "The hollow lies due north of Ashcombe Estate." Beneath the words, a hare.', { silent: true }),
  q('q_tinder', 'Quill\'s Tinderbox', 'tinderbox', 'copper', 0.22, 'Flint and steel, still dry. On the lid: "Three cairns at Stormpeak. From the tallest, walk towards the smallest, one pace for every stone in all three." Inside, a bell.'),
  q('q_key', 'Gate Key', 'key', 'iron', 0.26, 'Heavy iron, made for a gate. A mountain is stamped on the bow.'),
  // The prize itself is an ordinary find once it is out of the ground: it can be sold.
  q('q_reserve', 'The Goldcreek Reserve', 'reserve', 'gold', 0.62, 'The savings of 212 miners, in bars and coin, with every name on the list.', { category: 'gold', rarity: 'legendary', value: [270000, 300000], weight: 160, slots: 5, period: '1858', story: false }),
];

const byId = new Map([...TREASURES, ...STORY_ITEMS].map((d) => [d.id, d]));
export function treasureById(id: string): TreasureDef {
  const def = byId.get(id);
  if (!def) throw new Error(`Unknown treasure: ${id}`);
  return def;
}

export interface MuseumSet { id: string; name: string; blurb: string; items: string[]; reward: number }
export const MUSEUM_SETS: MuseumSet[] = [
  { id: 'pockets', name: 'Lost from pockets', blurb: 'Everyday losses from the last 150 years', items: ['moderncoin', 'copperpenny', 'silvercoin', 'wristwatch'], reward: 500 },
  { id: 'parlour', name: 'The parlour', blurb: 'Household goods from one village', items: ['spoon', 'key', 'kettle', 'bell', 'goblet'], reward: 1500 },
  { id: 'river', name: 'Amber Creek', blurb: 'What the river carried down', items: ['goldflake', 'goldtooth', 'leafgold'], reward: 3000 },
  { id: 'promises', name: 'Given and lost', blurb: 'Rings and keepsakes', items: ['costumering', 'silverlocket', 'goldring', 'emeraldring'], reward: 5000 },
  { id: 'legion', name: 'The garrison', blurb: 'Equipment and pay of a Roman garrison', items: ['roman_coin', 'dagger', 'helmet', 'hoard'], reward: 18000 },
  { id: 'fever', name: 'Goldfields', blurb: 'Gold from flake to bullion', items: ['goldflake', 'nugget', 'goldcoin', 'goldbar', 'motherlode'], reward: 40000 },
  { id: 'kings', name: 'Kings and gods', blurb: 'Regalia and ritual objects', items: ['mask', 'crown', 'idol', 'skydisc', 'kingsword'], reward: 120000 },
];
