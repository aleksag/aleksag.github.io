/** Shared domain types. Everything in here is plain, serialisable data. */

export type Rarity = 'junk' | 'common' | 'uncommon' | 'rare' | 'legendary';
export type Category = 'junk' | 'coins' | 'jewelry' | 'relics' | 'gold' | 'curios';
export type Metal =
  | 'iron' | 'steel' | 'aluminium' | 'nickel' | 'gold' | 'lead' | 'bronze' | 'copper' | 'silver';

/** Loot tags connect a location's history to what can be found there. */
export type LootTag =
  | 'modern' | 'rural' | 'sea' | 'wild' | 'village' | 'noble' | 'mining' | 'desert' | 'ancient';

export type ModelKind =
  | 'coin' | 'coins' | 'ring' | 'gemring' | 'cap' | 'nail' | 'can' | 'scrap' | 'hammer' | 'foil' | 'watch'
  | 'cup' | 'necklace' | 'nugget' | 'brooch' | 'helmet' | 'sword' | 'chest' | 'hoard' | 'idol' | 'crown'
  | 'mask' | 'bell' | 'key' | 'spoon' | 'horseshoe' | 'bar' | 'dagger' | 'kettle' | 'compass' | 'disc';

export interface TreasureDef {
  id: string;
  name: string;
  category: Category;
  rarity: Rarity;
  /** Base market value range in dollars for a pristine example. */
  value: [number, number];
  /** Kilograms. */
  weight: number;
  /** Physical radius in world units: drives model scale and signal size. */
  size: number;
  /** Backpack slots taken. */
  slots: number;
  metal: Metal;
  /** Burial depth range in metres, before location scaling. */
  depth: [number, number];
  period?: string;
  desc: string;
  model: ModelKind;
  tags: LootTag[];
  /** Relative frequency within its rarity. Default 1. */
  weightFactor?: number;
}

export interface DetectorDef {
  id: string;
  tier: number;
  name: string;
  tagline: string;
  perk: string;
  price: number;
  upkeep: number;
  /** Lateral reach of the coil in metres. */
  radius: number;
  /** Maximum depth for a coin-sized target in neutral soil. */
  maxDepth: number;
  /** 0..1, how steady the reading is. */
  stability: number;
  /** 0..1, how well the ground is balanced against mineralised soil. */
  groundBalance: number;
  /** Metres of sideways error in where the signal seems to peak. */
  pinpointError: number;
  /** Error in target ID (0..99 scale); null means no target ID at all. */
  idError: number | null;
  tones: 1 | 2 | 3;
  canDiscriminate: boolean;
  showsDepth: boolean;
  showsSize: boolean;
  groundScan: boolean;
  color: number;
}

export interface DiggerDef {
  id: string;
  tier: number;
  name: string;
  tagline: string;
  perk: string;
  price: number;
  upkeep: number;
  /** Half width of one bite, metres. */
  radius: number;
  /** Soil removed at the centre of one bite in soft soil, metres. */
  bite: number;
  /** Seconds per stroke. */
  strokeTime: number;
  /** Depth below which the tool becomes very slow. */
  maxDepth: number;
  stamina: number;
  /** Damage per stroke to rocks and roots. */
  rockPower: number;
  rootPower: number;
  /** 0..1 chance-weighted damage when a stroke hits an object. */
  roughness: number;
  powered: boolean;
  color: number;
}

export type AccessoryId =
  | 'pinpointer' | 'backpack1' | 'backpack2' | 'batteries' | 'gloves' | 'mineralScanner'
  | 'cleaningKit' | 'appraisalKit' | 'historicalMaps';

export interface AccessoryDef {
  id: AccessoryId;
  name: string;
  tagline: string;
  perk: string;
  price: number;
  requires?: AccessoryId;
}

export interface SoilLayer { color: number; hardness: number; until: number }

export type PropKind =
  | 'oak' | 'pine' | 'birch' | 'palm' | 'cactus' | 'deadtree' | 'bush' | 'rock' | 'bench' | 'lamp' | 'fence'
  | 'hay' | 'barn' | 'umbrella' | 'boat' | 'ruinhouse' | 'well' | 'column' | 'statue' | 'hedge' | 'manor'
  | 'tent' | 'minecart' | 'obelisk' | 'reeds';

export interface LocationTheme {
  skyTop: number; skyBottom: number; sun: number; hills: number[]; grass: [number, number];
  /** 0..1 grass density */
  grassAmount: number;
  props: [PropKind, number][];
  ambience: 'birds' | 'waves' | 'forest' | 'wind' | 'desert';
  mountains?: boolean; sea?: boolean;
}

export interface LocationDef {
  id: string;
  name: string;
  blurb: string;
  history: string;
  /** One-off price of the digging permit; unlocks the location. */
  permit: number;
  /** Paid for each expedition. */
  fee: number;
  /** Seconds of daylight. */
  duration: number;
  width: number;
  /** Buried metallic objects per 10 metres. */
  density: number;
  rarity: Record<Rarity, number>;
  tags: Partial<Record<LootTag, number>>;
  depthScale: number;
  /** Extra value multiplier: provenance of the site. */
  provenance: number;
  mineralization: number;
  /** 0..1 how much burial damages objects. */
  corrosion: number;
  /** Steepest stable wall (rise/run). Low values slump, like sand. */
  maxSlope: number;
  rocks: number;
  roots: number;
  roughness: number;
  layers: SoilLayer[];
  challenge: string;
  mapPos: [number, number];
  theme: LocationTheme;
}

export interface FoundItem {
  uid: string;
  defId: string;
  /** 0..1 */
  condition: number;
  /** Rolled pristine value before condition and market. */
  baseValue: number;
  /** Seeds the width/offset of the pre-appraisal estimate. */
  estimateSeed: number;
  appraised: boolean;
  restored: boolean;
  foundAt: string;
  day: number;
}

export interface AuctionLot { item: FoundItem; reserve: number; settlesOn: number }
export interface LedgerEntry { day: number; label: string; amount: number }

export interface Settings { music: number; effects: number; detector: number; master: number; shadows: boolean }

/** Everything that persists between sessions. */
export interface Profile {
  version: number;
  money: number;
  day: number;
  seed: number;
  detector: string;
  digger: string;
  ownedDetectors: string[];
  ownedDiggers: string[];
  accessories: AccessoryId[];
  permits: string[];
  stash: FoundItem[];
  auctions: AuctionLot[];
  /** defId -> number found, drives the journal. */
  journal: Record<string, { count: number; best: number }>;
  museum: string[];
  setsClaimed: string[];
  market: Record<Category, number[]>;
  headline: string;
  ledger: LedgerEntry[];
  stats: { expeditions: number; found: number; holes: number; earned: number; spent: number; bestFind: number; bestFindName: string };
  tutorialDone: boolean;
}
