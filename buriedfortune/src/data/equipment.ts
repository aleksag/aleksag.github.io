import type { AccessoryDef, DetectorDef, DiggerDef } from '../core/types';

/*
 * Each tier adds a *capability*, not only bigger numbers. `perk` is the line the shop shows for it.
 */
export const DETECTORS: DetectorDef[] = [
  {
    id: 'd1', tier: 1, name: 'Marlow 100', tagline: 'Second-hand, single coil',
    perk: 'Beeps at any metal, and sometimes at nothing. Reaches 1.5 m.',
    price: 0, upkeep: 0, radius: 0.95, maxDepth: 1.5, stability: 0.45, groundBalance: 0.1, pinpointError: 0.62,
    idError: null, tones: 1, canDiscriminate: false, showsDepth: false, showsSize: false, groundScan: false, color: 0xa2603a,
  },
  {
    id: 'd2', tier: 2, name: 'Marlow Fieldmate', tagline: 'Needle meter, two tones',
    perk: 'Low tone for iron, high tone for the rest. Iron can be muted.',
    price: 240, upkeep: 4, radius: 1.05, maxDepth: 2.2, stability: 0.62, groundBalance: 0.3, pinpointError: 0.5,
    idError: null, tones: 2, canDiscriminate: true, showsDepth: false, showsSize: false, groundScan: false, color: 0x5f7f45,
  },
  {
    id: 'd3', tier: 3, name: 'Marlow Pathfinder', tagline: 'Digital, with target ID',
    perk: 'Shows a number for each signal, so you can guess the metal before digging.',
    price: 1100, upkeep: 14, radius: 1.15, maxDepth: 3.0, stability: 0.76, groundBalance: 0.5, pinpointError: 0.3,
    idError: 9, tones: 3, canDiscriminate: true, showsDepth: false, showsSize: false, groundScan: false, color: 0x3f7391,
  },
  {
    id: 'd4', tier: 4, name: 'Halden Spectra', tagline: 'Multi-frequency',
    perk: 'Shows how deep the target is. Works in mineralized ground.',
    price: 5200, upkeep: 45, radius: 1.3, maxDepth: 4.1, stability: 0.88, groundBalance: 0.86, pinpointError: 0.13,
    idError: 5, tones: 3, canDiscriminate: true, showsDepth: true, showsSize: false, groundScan: false, color: 0xd9973a,
  },
  {
    id: 'd5', tier: 5, name: 'Halden Deepcoil', tagline: 'Large coil, deep search',
    perk: 'Estimates target size. Tells a chest from a coin.',
    price: 24000, upkeep: 160, radius: 1.6, maxDepth: 5.6, stability: 0.94, groundBalance: 0.92, pinpointError: 0.09,
    idError: 3, tones: 3, canDiscriminate: true, showsDepth: true, showsSize: true, groundScan: false, color: 0xb23a35,
  },
  {
    id: 'd6', tier: 6, name: 'Halden Groundscan', tagline: 'Ground-penetrating radar',
    perk: 'Draws the ground beneath you on a screen as you sweep.',
    price: 95000, upkeep: 550, radius: 2.0, maxDepth: 7.5, stability: 0.98, groundBalance: 0.97, pinpointError: 0.04,
    idError: 2, tones: 3, canDiscriminate: true, showsDepth: true, showsSize: true, groundScan: true, color: 0xf0e6cf,
  },
];

export const DIGGERS: DiggerDef[] = [
  {
    id: 's1', tier: 1, name: 'Hand Trowel', tagline: 'Steel, wooden handle',
    perk: 'Slow, but never damages a find. You keep it as tool 3.',
    price: 0, upkeep: 0, radius: 0.36, bite: 0.095, strokeTime: 0.38, maxDepth: 1.3, stamina: 2.4,
    rockPower: 0.35, rootPower: 0.5, roughness: 0, powered: false, color: 0xb5652f,
  },
  {
    id: 's2', tier: 2, name: 'Garden Shovel', tagline: 'Long handle, round point',
    perk: 'Moves twice as much soil per stroke. Digs to 2.2 m.',
    price: 120, upkeep: 2, radius: 0.48, bite: 0.165, strokeTime: 0.44, maxDepth: 2.2, stamina: 3.2,
    rockPower: 0.7, rootPower: 0.9, roughness: 0.3, powered: false, color: 0x7f8c93,
  },
  {
    id: 's3', tier: 3, name: 'Reinforced Shovel', tagline: 'Hardened steel blade',
    perk: 'Breaks rocks. Digs to 3.2 m.',
    price: 650, upkeep: 8, radius: 0.52, bite: 0.21, strokeTime: 0.42, maxDepth: 3.2, stamina: 3.0,
    rockPower: 2.2, rootPower: 1.4, roughness: 0.34, powered: false, color: 0x44545e,
  },
  {
    id: 's4', tier: 4, name: 'Relic Spade', tagline: 'Serrated edges, narrow blade',
    perk: 'Cuts through roots and rarely damages finds. Digs to 4.3 m.',
    price: 3200, upkeep: 26, radius: 0.55, bite: 0.27, strokeTime: 0.38, maxDepth: 4.3, stamina: 2.4,
    rockPower: 2.8, rootPower: 5, roughness: 0.12, powered: false, color: 0xd1a13b,
  },
  {
    id: 's5', tier: 5, name: 'Powered Auger', tagline: 'Petrol engine, screw bit',
    perk: 'Drills a narrow shaft without tiring you. Often damages finds. Digs to 6 m.',
    price: 14000, upkeep: 95, radius: 0.4, bite: 0.15, strokeTime: 0.13, maxDepth: 6, stamina: 0,
    rockPower: 1.6, rootPower: 2, roughness: 0.4, powered: true, color: 0xd0522c,
  },
  {
    id: 's6', tier: 6, name: 'Mini Excavator', tagline: 'Rubber tracks, diesel',
    perk: 'Opens a pit over two metres wide. Digs to 8 m.',
    price: 60000, upkeep: 340, radius: 1.1, bite: 0.27, strokeTime: 0.24, maxDepth: 8, stamina: 0,
    rockPower: 6, rootPower: 6, roughness: 0.3, powered: true, color: 0xe8b62c,
  },
];

export const ACCESSORIES: AccessoryDef[] = [
  { id: 'pinpointer', name: 'Pinpointer Probe', price: 160, tagline: 'Handheld probe', perk: 'Points to metal within 1.4 m while you dig.' },
  { id: 'backpack1', name: 'Canvas Rucksack', price: 90, tagline: 'Holds 12 finds', perk: 'Five more spaces than your starting bag.' },
  { id: 'backpack2', name: 'Expedition Pack', price: 1400, requires: 'backpack1', tagline: 'Holds 20 finds', perk: 'Room for a chest and everything else.' },
  { id: 'batteries', name: 'Lantern & Batteries', price: 420, tagline: 'One extra minute of digging', perk: 'Work for 60 seconds after sunset.' },
  { id: 'gloves', name: 'Leather Work Gloves', price: 130, tagline: 'Cowhide, reinforced palm', perk: 'Digging takes 40% less stamina. You climb out of holes faster.' },
  { id: 'mineralScanner', name: 'Mineral Scanner', price: 900, tagline: 'Clips onto any detector', perk: 'Labels hot rocks as false signals.' },
  { id: 'cleaningKit', name: 'Restoration Kit', price: 550, tagline: 'Brushes, picks and distilled water', perk: 'Restoring a find always improves it, and by more.' },
  { id: 'appraisalKit', name: 'Field Appraisal Kit', price: 2600, tagline: 'Loupe, scale and price guide', perk: 'Every find is appraised for free when you dig it up.' },
  { id: 'sieve', name: 'Gravel Sieve', price: 260, tagline: 'Wire mesh in an ash hoop', perk: 'For gold panning. Keeps the big stones out, so each pan has 40% less gravel to wash.' },
  { id: 'historicalMaps', name: 'Historical Maps', price: 1800, tagline: 'Parish and estate surveys', perk: 'Marks the richest ground on the strip at the top of the screen.' },
];

export const BASE_CAPACITY = 7;
export const detectorById = (id: string) => DETECTORS.find((d) => d.id === id) ?? DETECTORS[0];
export const diggerById = (id: string) => DIGGERS.find((d) => d.id === id) ?? DIGGERS[0];
