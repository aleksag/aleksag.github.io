import type { LocationDef, PanDef } from '../core/types';

/** What the pawn shop calls a gram of river gold on an ordinary day. */
export const GOLD_PER_GRAM = 16;

/** Tuning for the river. Times are seconds, distances metres. */
export const PANNING = {
  /** Gravel sits in cells this wide; each cell is worked down to bedrock separately. */
  cell: 1.3,
  /** Share of the cell's gold in each pan from the top down. Gold is heavy, so most of it lies on the rock. */
  layers: [0.5, 1, 1.9],
  /** Seconds to fill a pan with a trowel; better hand tools are quicker. */
  scoop: 2.3,
  /** The pan simulation. Lengths are in pan radii. */
  dt: 1 / 60,
  /** How far the hands can move the pan from rest. */
  reach: 0.3,
  /** Movement of the pan for movement of the hand. */
  hand: 0.4,
  tipTime: 1.1, levelTime: 0.45,
  /** Force of the shaking, against the weight of wet gravel, where the bed starts to loosen, is fully loose, and only stirs. */
  shake: { start: 0.09, good: 0.18, wild: 0.42 },
  /** Extra force of a sideways stroke, and how much a tap on the rim speeds up settling. */
  stroke: 0.9, tap: 1.2,
  /** How far the pan leans back for fanning, and the share of pale sand it can still be fanned with. */
  lean: -0.45, fanned: 0.4,
  /** How hard violent shaking mixes the bed back up. */
  churn: 0.3,
  /** How fast gold works down through a loose bed. */
  sink: 0.11,
  /** Share of the clay that proper shaking breaks up each second. Until it is gone the gravel sticks together. */
  clay: 0.5,
  /** Depth of the layer that running water can reach, and how much deeper hard water works. */
  skin: 0.03, scour: 0.135,
  /** How much a running current keeps gold from settling, and how strongly it churns the top of the bed once it passes a given speed. */
  unsettle: 0.3, rake: 0.25, stir: 2.2,
  /** Critical Shields number, friction of water over gravel, how fast waves die out, and middling grain width in mm. */
  shields: 0.027, rough: 0.025, still: 1.5, median: 1.5,
  /** Flakes catch more water than round grains of the same weight. */
  flat: 0.14,
  /** Unevenness of the current, and strength of its eddies against its speed. */
  gust: 0.3, eddy: 0.12,
  /** A grain rolls at this share of the speed above what it takes to move it, up to a limit. */
  drag: 3.8, haul: 4,
  /** How much pebbles lying on the sand shield it, how fast shaking levels it, and the speed and rate at which water lifts it into a cloud. */
  armour: 0.1, creep: 0.004, lift: 1.3, pick: 3,
  /** Extra sand in a sieved pan, and how much longer a bigger panful takes to wash. */
  sieved: 1.5, bulk: 1.1,
  /** How readily a swirl slides a thin bed round. */
  fan: 0.35,
  /** Extra grip of gold lying on bare metal. */
  cling: 3,
  /** How much of its grip gold loses in the middle of moving sand. */
  sweep: 0.8,
  /** Steepness at which packed gravel starts to slip, and how fast it goes. */
  repose: 0.7, slide: 1.3, slop: 2.5,
  /** Height of the water when level, how fast a level pan fills again, and how far the lip dips into the river on a push. */
  level: 0.22, refill: 0.5, lip: 0.05, dip: 0.15,
  /** Scales the water leaving the pan to a 0..3 strength for sound and picture. */
  pour: 0.12,
  /** Share of pale gravel and sand left when the pan counts as clean. */
  clean: 0.1,
};

export const PANS: PanDef[] = [
  {
    id: 'p1', tier: 1, name: 'Tin Pan', tagline: 'Smooth sides, 25 cm',
    perk: 'Comes with your first claim. Smooth all the way to the lip, so nothing stops loose gold.',
    price: 0, load: 1, grip: 0, color: 0x9aa3a6,
  },
  {
    id: 'p2', tier: 2, name: 'Riffled Pan', tagline: 'Blued steel, three riffles',
    perk: 'Heavy grains catch behind the ridges on their way to the lip.',
    price: 380, load: 1.25, grip: 0.3, color: 0x3f4d5c,
  },
  {
    id: 'p3', tier: 3, name: 'Prospector\'s Pan', tagline: 'Spun copper, 40 cm',
    perk: 'Holds twice the gravel of the Tin Pan, with deep riffles that catch more gold.',
    price: 2400, load: 2.1, grip: 0.5, color: 0xb8683a,
  },
];
export const panById = (id: string) => PANS.find((p) => p.id === id) ?? PANS[0];

/** The river claim. It shares the site format, but nothing here is buried for a detector. */
export const CREEK: LocationDef = {
  id: 'creek', name: 'Amber Creek', blurb: 'River claim below the old diggings',
  history: 'Prospectors worked these gravels in 1858 and left for Goldcreek. Every flood since has brought down more.',
  challenge: 'Pan the gravel by hand. Your detector stays in the truck.', permit: 900, fee: 40, duration: 210, width: 96, density: 0,
  rarity: { junk: 0, common: 0, uncommon: 72, rare: 28, legendary: 0 },
  tags: { river: 1 }, depthScale: 1, provenance: 1, mineralization: 0, corrosion: 0.05,
  maxSlope: 1.6, rocks: 0, roots: 0, roughness: 0, mapPos: [47, 24],
  layers: [{ color: 0x8f7d62, hardness: 0.8, until: 0.55 }, { color: 0x6f5a41, hardness: 1, until: 1.15 }, { color: 0x5b626b, hardness: 2, until: 2.6 }, { color: 0x474e58, hardness: 3, until: 99 }],
  theme: { skyTop: 0x4f97bd, skyBottom: 0xf8e2ba, sun: 0xffeac0, hills: [0x5d8a4e, 0x7a9d78, 0xa3b9ad], grass: [0x5f8f3e, 0x96ad4d], grassAmount: 0.95, props: [['pine', 26], ['birch', 9], ['bush', 9], ['rock', 8], ['tent', 1]], ambience: 'river', mountains: true, river: true },
};
