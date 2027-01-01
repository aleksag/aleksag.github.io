import type { DiggerDef, FoundItem, LocationDef, PanDef } from '../core/types';
import { Rng, clamp, damp, smooth } from '../core/rng';
import { PANNING as P } from '../data/panning';
import { makeItem, pickDef, type HotSpot } from './TreasureGenerator';

/** One stretch of river bed, worked from the surface down to bedrock. */
export interface Cell {
  x: number;
  /** Grams in an average pan from here, before depth is counted. */
  grams: number;
  /** Pans taken so far; the cell is finished when every layer is gone. */
  taken: number;
  /** What the player got from each pan. This is the prospecting record shown on the strip. */
  results: number[];
  item: FoundItem | null;
}
export interface RiverRock { x: number; z: number; r: number; seed: number }
export interface River { cells: Cell[]; rocks: RiverRock[]; blackSand: { x: number; amount: number }[]; hotSpots: HotSpot[] }

export const START_X = 13, END = 6;

/**
 * Lays out the claim. The current runs left to right and drops its gold where it slows down: behind boulders.
 * The clues are honest but not perfect: some boulders shelter nothing, and only washing a pan tells you.
 */
export function generateRiver(loc: LocationDef, seed: number, day: number, first = false): River {
  const rng = new Rng(seed), W = loc.width, rocks: RiverRock[] = [], streaks: { x: number; half: number; k: number }[] = [];
  const spots = 6, seg = (W - START_X - END - 4) / spots, dry = new Set<number>();
  while (dry.size < 2) dry.add(rng.int(first ? 1 : 0, spots - 1));
  for (let i = 0; i < spots; i++) {
    const x = i === 0 && first ? START_X + 3 : START_X + 2 + seg * (i + rng.range(0.1, 0.7)), n = rng.int(2, 3);
    for (let k = 0; k < n; k++) rocks.push({ x: x + rng.range(-0.8, 0.8) * k, z: -rng.range(2.7, 4.6) - k * 0.5, r: rng.range(0.55, 0.95) * (1 - k * 0.2), seed: rng.int(1, 90) });
    if (!dry.has(i)) streaks.push({ x: x + rng.range(1.2, 2.4), half: rng.range(1.7, 3.1), k: rng.range(2.2, 4.8) });
  }
  const richness = (x: number) => 0.45 + streaks.reduce((a, s) => a + s.k * Math.exp(-(((x - s.x) / s.half) ** 2)), 0);
  const cells: Cell[] = [];
  for (let x = START_X; x < W - END; x += P.cell) {
    const rich = richness(x), g = rich * rng.range(0.85, 1.8);
    const item = rng.chance(0.03 + rich * 0.024) ? makeItem(pickDef(loc, rng.weighted([['uncommon', loc.rarity.uncommon], ['rare', loc.rarity.rare]] as const), rng), loc, rng, day) : null;
    cells.push({ x, grams: g, taken: 0, results: [], item });
  }
  const blackSand = cells.filter((c) => richness(c.x) > 1.9 ? rng.chance(0.85) : rng.chance(0.08)).map((c) => ({ x: c.x, amount: clamp(richness(c.x) / 4.5, 0.25, 1) }));
  return { cells, rocks, blackSand, hotSpots: streaks.map((s) => ({ x: s.x, half: s.half })) };
}

export const cellAt = (r: River, x: number) => r.cells.find((c) => Math.abs(c.x - x) <= P.cell / 2) ?? null;
export const workedOut = (c: Cell) => c.taken >= P.layers.length;
/** Better hand tools fill the pan quicker. Engines stay out of the river. */
export const scoopTime = (tool: DiggerDef) => P.scoop * (tool.powered ? 0.5 : [1, 1, 0.72, 0.6, 0.5][tool.tier]);

export type GrainKind = 'pebble' | 'gold';
export interface Grain {
  kind: GrainKind;
  /** Place in the pan, in pan radii. The lip that tips down is at +z. */
  x: number; z: number;
  /** Height inside the bed: 0 on the metal, the bed's depth at the surface, more while the water carries it. */
  y: number;
  /** Share of the bed this parcel makes up. Gold takes no room to speak of. */
  vol: number;
  /** Density against water, and width in millimetres. Everything below follows from these two. */
  rho: number; d: number;
  /** How strongly it works downwards in a loose bed, the push of water it takes to move it, and how fast it falls through water. */
  sink: number; hold: number; fall: number;
  size: number; seed: number;
  grams: number; item: FoundItem | null;
  state: 'in' | 'lost' | 'taken';
}
/** Where the hands are taking the pan, in pan radii from rest, and how far it is tipped: 0..1 away from the player, below 0 back towards them. */
export interface PanInput { x: number; z: number; tilt: number }

/**
 * What the hands are doing, in the old prospectors' terms. Shaking a level pan from side to side layers the gravel,
 * swirling it breaks up clay and carries light grains round, pushing the tipped pan to and fro washes the top away,
 * and with the pan leaned back a little water fans the black sand off the gold. Tapping the rim settles gold.
 */
export type Technique = 'still' | 'shake' | 'swirl' | 'push' | 'fan' | 'tap';

const N = 13, CELL = 2 / (N - 1), AREA = CELL * CELL, BASE = 0.6;
/** Steepest lean of the pan, in radians, the slope of its side and the height of its rim. */
export const LEAN = 0.62; const WALL = 0.75; export const RIM = (1 - BASE) * WALL;
/** Metres in a pan radius, and gravity in pan radii a second squared. */
const METRE = 0.14, G = 9.81 / METRE;
/** The water has its own, finer grid. */
const M = 17, DX = 2 / (M - 1), SUB = 2;
const INSIDE = Uint8Array.from({ length: M * M }, (_, k) => (Math.hypot((k % M) * DX - 1, ((k / M) | 0) * DX - 1) <= 1.001 ? 1 : 0));
const BOWL = Float32Array.from({ length: M * M }, (_, k) => Math.max(0, Math.hypot((k % M) * DX - 1, ((k / M) | 0) * DX - 1) - BASE) * WALL);

/** Sand is far too fine to count grain by grain, so it is two layers of changing depth on the finest grid. */
const F = 25, DF = 2 / (F - 1), FAREA = DF * DF;
const SANDY = Uint8Array.from({ length: F * F }, (_, k) => (Math.hypot((k % F) * DF - 1, ((k / F) | 0) * DF - 1) <= 0.985 ? 1 : 0));
/** The sand's cells inside the pan, and where each one falls on the two other grids. */
const CELLS = Array.from({ length: F * F }, (_, k) => k).filter((k) => SANDY[k]);
const onto = (n: number) => { const at = new Int32Array(F * F), w = new Float32Array(F * F * 4); for (let q = 0; q < F * F; q++) { const c = ((n - 1) * DF) / 2, u = Math.min(n - 1.001, (q % F) * c), v = Math.min(n - 1.001, ((q / F) | 0) * c), i = u | 0, j = v | 0, a = u - i, b = v - j; at[q] = j * n + i; w.set([(1 - a) * (1 - b), a * (1 - b), (1 - a) * b, a * b], q * 4); } return { n, at, w }; };
const ON_N = onto(N), ON_M = onto(M);
const from = (o: { n: number; at: Int32Array; w: Float32Array }, f: Float32Array, q: number) => { const k = o.at[q], i = q * 4, w = o.w; return f[k] * w[i] + f[k + 1] * w[i + 1] + f[k + o.n] * w[i + 2] + f[k + o.n + 1] * w[i + 3]; };
const SAND_VOLUME = 0.15, BLACK_VOLUME = 0.024;

/** Speed at which a grain falls through still water (Ferguson and Church 2004), in pan radii a second. */
export function fallSpeed(rho: number, mm: number, flat = 1) { const r = (rho - 1) * 9.81 * flat, d = mm / 1000; return (r * d * d) / (18e-6 + Math.sqrt(0.75 * r * d ** 3)) / METRE; }
/**
 * Square of the water speed that starts a grain moving (the Shields criterion). Small grains shelter between
 * larger ones and big ones stand proud, so size counts for less than it would on a bed all of one kind.
 */
export function moveSpeed2(rho: number, mm: number, shape = 1) { return (P.shields * (rho - 1) * 9.81 * (P.median / 1000) * (mm / P.median) ** 0.35 * shape) / P.rough / (METRE * METRE); }
/** In a loose bed dense grains sink and small ones slip down between big ones. Fine gold is slower than flakes. */
const sinkOf = (rho: number, mm: number) => Math.sqrt(Math.max(0, rho - 2.65) / 14.35) * Math.min(1, (mm / 0.6) ** 0.45) - 0.12 * Math.log(mm / P.median);

/** Pale sand is 0.5 to 2.5 mm, black sand finer but twice as dense. Each is held by three sizes, so it lets go bit by bit. */
const pale = { need: [0.55, 1, 2].map((d) => Math.sqrt(moveSpeed2(2.65, d))), fall: fallSpeed(2.65, 0.8), sink: sinkOf(2.65, 1.1) };
const iron = { need: [0.16, 0.26, 0.42].map((d) => Math.sqrt(moveSpeed2(5.1, d, 0.8))), fall: fallSpeed(5.1, 0.24), sink: sinkOf(5.1, 0.26) };

/**
 * A panful of gravel under water.
 *
 * The water is a shallow layer that really flows: it sloshes as the pan is moved, drains over the lip when that is
 * tipped down, and comes back in when the lip is pushed under the river. Each grain is moved by the water running
 * past it, according to its size and density. Pebbles and gold are single grains. Sand is a layer that the water
 * strips from the top in thin sheets, carries as a cloud, and drops where it slows; it slumps when it stands too steep. Shaking loosens the bed, and then dense grains work down while pebbles
 * ride up. So gold is safe only while it is buried: tip before it has sunk, wash down to it, or let the water run
 * hard, and it goes over the lip with everything else. Fine gold goes first.
 */
export class PanLoad {
  readonly grains: Grain[] = [];
  /** The pan's own movement. */
  px = 0; pz = 0; vx = 0; vz = 0; tip = 0;
  /** Lean of the water surface as it sloshes. */
  sx = 0; sz = 0;
  /** 0..1 water in the pan, and how hard it is running over the lip. */
  water = 1; flow = 0;
  /** 0..1 clay still binding the gravel, and how cloudy the water is. */
  clay = 1; mud = 0.5;
  /** Speed of the hands and force of the shaking, smoothed. */
  motion = 0; force = 0;
  /** 0..1 how loose the bed is, and how far past useful the shaking has gone. */
  loose = 0; wild = 0;
  /** 0..1 how much of the movement goes round, and how much of the rest is from side to side. */
  round = 0; sideways = 0;
  /** Fades from 1 after a tap on the rim. */
  jolt = 0;
  /** Turning of the water, radians a second. */
  spin = 0;
  /** Depth of the whole bed, and how black its surface is, on a fine grid across the pan. */
  readonly bed = new Float32Array(F * F); readonly dark = new Float32Array(F * F);
  /** Depth of pale and of black sand, and how much of each the water is carrying. */
  readonly sand = new Float64Array(F * F); readonly iron = new Float64Array(F * F); readonly cloud = new Float64Array(F * F); readonly haze = new Float64Array(F * F);
  /** How fast the top of the sand is moving. */
  readonly rx = new Float32Array(F * F); readonly rz = new Float32Array(F * F);
  /** 0..1 how far the black sand has settled under the pale. */
  private layered = new Float32Array(F * F); private stones = new Float32Array(F * F); private next = [0, 1, 2, 3].map(() => new Float64Array(F * F));
  /** Depth of the water and its velocity, and the ground under it. */
  readonly deep = new Float32Array(M * M); readonly wx = new Float32Array(M * M); readonly wz = new Float32Array(M * M); private ground = new Float32Array(M * M);
  /** Velocity through the faces between the water's cells: towards +x and +z of each. */
  private fx = new Float32Array(M * M); private fz = new Float32Array(M * M); private qx = new Float32Array(M * M); private qz = new Float32Array(M * M); private out = new Float32Array(M * M);
  private coarse = new Float32Array(N * N); private coarseSink = new Float32Array(N * N); private mean = new Float32Array(F * F); private meanY = new Float32Array(N * N);
  private going = 0; private sx2 = 0; private sz2 = 0;
  private rng: Rng; private light0 = 0; private black0 = 0; private carry = 0; private full = 1;

  constructor(readonly pan: PanDef, grams: number, item: FoundItem | null, seed: number, sieved = false) {
    const rng = this.rng = new Rng(seed);
    const add = (kind: GrainKind, vol: number, rho: number, d: number, shape: number, size: number, g = 0, it: FoundItem | null = null) => { const a = rng.range(0, 6.283), r = Math.sqrt(rng.next()) * 0.78; this.grains.push({ kind, x: Math.cos(a) * r, z: Math.sin(a) * r, y: rng.range(0, 0.2), vol, rho, d, sink: sinkOf(rho, d), hold: moveSpeed2(rho, d, shape), fall: fallSpeed(rho, d, kind === 'gold' ? 0.5 : 1), size, seed: rng.next(), grams: g, item: it, state: 'in' }); };
    // Round pebbles roll, so they start sooner than their weight suggests. Gold is hammered flat and hugs the bottom, but catches more water.
    for (let i = 0; i < (sieved ? 50 : 130); i++) { const b = rng.next() ** 2.2; add('pebble', 0.0006 + b * 0.0016, 2.65, 4 + b * 14, 0.5, 0.024 + b * 0.075); }
    // Sand as it was shovelled in: an uneven heap, the black mixed through it.
    // A sieved pan is filled up with sand where the stones would have been.
    const more = sieved ? P.sieved : 1, a1 = rng.range(0, 6), a2 = rng.range(0, 6); let heap = 0;
    for (let q = 0; q < F * F; q++) { const x = (q % F) * DF - 1, z = ((q / F) | 0) * DF - 1, edge = 0.8 + 0.05 * Math.sin(Math.atan2(z, x) * 3 + a1); this.sand[q] = SANDY[q] * smooth(edge + 0.06, edge - 0.1, Math.hypot(x, z)) * (1 + 0.14 * Math.sin(x * 5 + a1) * Math.sin(z * 4 + a2) + rng.range(-0.06, 0.06)); heap += this.sand[q]; }
    for (let q = 0; q < F * F; q++) { const k = this.sand[q] / (heap * FAREA); this.sand[q] = k * SAND_VOLUME * more; this.iron[q] = k * BLACK_VOLUME * more * rng.range(0.7, 1.3); }
    // Mostly dust and small flakes, with a few heavier ones making up much of the weight.
    const n = clamp(Math.round(4 + grams * 1.7 + rng.range(-1, 2)), 2, 26), w = Array.from({ length: n }, () => 0.12 + rng.next() ** 3 * 2.4), sum = w.reduce((a, b) => a + b, 0);
    for (const k of w) { const g = (grams * k) / sum, c = Math.cbrt(g); add('gold', 0, 17, 0.1 + 1.9 * g ** 0.9, P.flat, 0.011 + 0.041 * c, g); }
    if (item) add('gold', 0, 9, 14, 0.7, 0.14, 0, item);
    this.measure(); this.light0 = this.light; this.black0 = this.black; this.light = this.black = 1;
    for (const g of this.grains) g.y = rng.next() * this.at(this.bed, g.x, g.z);
    let sum0 = 0; for (let k = 0; k < M * M; k++) if (INSIDE[k]) { this.ground[k] = BOWL[k] + this.at(this.bed, (k % M) * DX - 1, ((k / M) | 0) * DX - 1); this.deep[k] = Math.max(0, P.level - this.ground[k]); sum0 += this.deep[k]; } this.full = sum0;
  }

  /** Pebbles and pale sand still in the pan, and black sand, as shares of what went in. */
  light = 1; black = 1;
  get gold() { return this.grains.filter((g) => g.kind === 'gold' && g.state === 'in'); }
  get lost() { return this.grains.reduce((a, g) => a + (g.state === 'lost' ? g.grams : 0), 0); }
  get taken() { return this.grains.reduce((a, g) => a + (g.state === 'taken' ? g.grams : 0), 0); }
  /** Nothing pale left: the rest is black sand and gold, and the gold can be picked out. */
  get clean() { return this.light < P.clean; }
  /** Leaned back towards the player, out of the river, with what water it holds. */
  get back() { return this.tip < -0.1; }
  get technique(): Technique {
    if (this.jolt > 0.25) return 'tap'; if (this.motion < 0.22) return 'still'; if (this.back) return 'fan';
    return this.round > 0.5 ? 'swirl' : this.sideways > 0.6 ? 'shake' : this.sideways < 0.4 ? 'push' : 'swirl';
  }
  /** Knock the rim with the heel of the hand. */
  tap() { if (this.jolt > 0.45) return false; this.jolt = 1; return true; }
  /** Bed lying on top of a grain. A few stones left in the pan lie apart, and do not hide what is between them. */
  cover(g: Grain) { const c = this.at(this.stones, g.x, g.z); return Math.max(0, this.at(this.sand, g.x, g.z) + this.at(this.iron, g.x, g.z) + c * smooth(0.02, 0.07, c) - g.y); }
  /** Lying open, so it can be seen and picked up. */
  visible(g: Grain) { return g.state === 'in' && this.cover(g) < 0.004 + g.size * 0.7; }
  /** Share of the gold, by weight, with nothing over it. */
  get exposed() { let a = 0, w = 0; for (const g of this.grains) if (g.kind === 'gold' && g.state === 'in') { const k = g.grams + 0.05; w += k; if (this.cover(g) < P.skin * 0.6) a += k; } return w ? a / w : 0; }
  /** How far down the gold has worked, by weight: 0 mixed through or lying on top, 1 on the metal. */
  get settled() { let s = 0, w = 0; for (const g of this.grains) if (g.kind === 'gold' && g.state === 'in') { const k = g.grams + 0.05, h = this.at(this.bed, g.x, g.z); s += k * (h < 0.02 ? 1 : 1 - clamp(g.y / h)); w += k; } return w ? s / w : 1; }

  at(f: Float32Array | Float64Array, x: number, z: number) {
    const n = f.length === N * N ? N : f.length === F * F ? F : M, c = 2 / (n - 1), u = clamp((x + 1) / c, 0, n - 1.001), v = clamp((z + 1) / c, 0, n - 1.001), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * n + i;
    return (f[k] * (1 - a) + f[k + 1] * a) * (1 - b) + (f[k + n] * (1 - a) + f[k + n + 1] * a) * b;
  }
  private k = 0; private a = 0; private b = 0;
  /** Point the sampler at a place on a grid of n by n, then read any number of fields there with `read`. */
  private seek(n: number, x: number, z: number) { const c = (n - 1) / 2, u = Math.min(n - 1.001, Math.max(0, (x + 1) * c)), v = Math.min(n - 1.001, Math.max(0, (z + 1) * c)), i = u | 0, j = v | 0; this.a = u - i; this.b = v - j; this.k = j * n + i; }
  private read(f: Float32Array | Float64Array, n: number) { const { k, a, b } = this; return (f[k] * (1 - a) + f[k + 1] * a) * (1 - b) + (f[k + n] * (1 - a) + f[k + n + 1] * a) * b; }
  /** Add up the bed: how deep it lies, and what it is made of, everywhere. */
  private measure() {
    const { bed, dark, mean, meanY, coarse, coarseSink, stones, sand, iron: black } = this; coarse.fill(0); coarseSink.fill(0); meanY.fill(0); let light = 0, dense = 0;
    for (const g of this.grains) {
      if (g.state !== 'in' || !g.vol) continue; light += g.vol;
      const u = clamp((g.x + 1) / CELL, 0, N - 1.001), v = clamp((g.z + 1) / CELL, 0, N - 1.001), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * N + i;
      for (let c = 0; c < 4; c++) { const q = k + (c & 1) + (c > 1 ? N : 0), m = g.vol * (c & 1 ? a : 1 - a) * (c > 1 ? b : 1 - b); coarse[q] += m; coarseSink[q] += m * g.sink; meanY[q] += m * g.y; }
    }
    for (let q = 0; q < N * N; q++) { meanY[q] /= coarse[q] || 1; coarse[q] /= AREA; coarseSink[q] /= AREA; }
    for (const q of CELLS) {
      const c = from(ON_N, coarse, q), s = sand[q], b = black[q], H = c + s + b; stones[q] = c; bed[q] = H;
      mean[q] = H > 1e-5 ? (from(ON_N, coarseSink, q) + s * pale.sink + b * iron.sink) / H : 0; const mixed = b / (s + b + 1e-5), open = s < 0.06 ? Math.exp(-s / 0.008) * Math.min(1, b / 0.003) : 0; dark[q] = mixed + (Math.max(mixed, open) - mixed) * this.layered[q];
      light += (s + this.cloud[q]) * FAREA; dense += (b + this.haze[q]) * FAREA;
    }
    this.light = light / (this.light0 || 1); this.black = dense / (this.black0 || 1);
  }

  /** Move the sand: stripped and rolled along by the water, lifted into it, dropped again, and slumping where it is too steep. */
  private runSand(dt: number, lean: number, spill: number) {
    const { sand, iron: black, cloud, haze, bed, stones, layered, rx, rz, loose, wild } = this, [s1, b1, c1, h1] = this.next, slope = Math.tan(lean), rate = this.pan.load ** -P.bulk, open = this.tip > 0.2, k = dt / DF, tilted = Math.hypot(this.sx, this.sz) || 1;
    s1.set(sand); b1.set(black); c1.set(cloud); h1.set(haze);
    // Hand `q` depth of a layer on to the next cell along. At the lip it is gone; at the rest of the rim it stays.
    const pass = (to: Float64Array, q: number, n: number, m: number) => { if (SANDY[n]) { to[q] -= m; to[n] += m; } else if (open && n >= F * ((F * 0.66) | 0)) to[q] -= m; };
    const send = (to: Float64Array, q: number, have: number, vx: number, vz: number) => { const ax = Math.abs(vx) * k, az = Math.abs(vz) * k, t = ax + az; if (t < 1e-7) return; const m = have * Math.min(1, 0.9 / t); if (ax) pass(to, q, vx > 0 ? q + 1 : q - 1, m * ax); if (az) pass(to, q, vz > 0 ? q + F : q - F, m * az); };
    const pace = (need: number[], speed: number, grade: number) => { let v = 0; for (const n of need) v += Math.max(0, speed - n * grade); return (Math.min(P.haul, v / 3) * P.drag * rate) / (speed || 1); };
    for (const q of CELLS) {
      const s = sand[q], b = black[q], c = cloud[q], z0 = haze[q]; if (s + b + c + z0 < 1e-7) { rx[q] = rz[q] = 0; continue; }
      const x = (q % F) * DF - 1, z = ((q / F) | 0) * DF - 1, r = Math.sqrt(x * x + z * z) || 1e-4; const ux = from(ON_M, this.wx, q), uz = from(ON_M, this.wz, q), u = Math.sqrt(ux * ux + uz * uz), deep = from(ON_M, this.deep, q);
      // What the water can reach: a skin that grows with its speed, shielded by the pebbles lying on top.
      const skin = P.skin * (1 + P.scour * u * u), shield = Math.exp((-P.armour * stones[q]) / skin), under = Math.exp(-s / skin), all = skin * (1 - Math.exp(-(s + b) / skin)), part = s / (s + b + 1e-9), lay = layered[q];
      const topS = shield * (all * part * (1 - lay) + skin * (1 - under) * lay), topB = shield * (all * (1 - part) * (1 - lay) + skin * under * (1 - Math.exp(-b / skin)) * lay);
      const L = SANDY[q - 1] ? bed[q - 1] : bed[q], R = SANDY[q + 1] ? bed[q + 1] : bed[q], U = SANDY[q - F] ? bed[q - F] : bed[q], D = SANDY[q + F] ? bed[q + F] : bed[q], wall = r > BASE ? WALL / r : 0, hx = (R - L) / (2 * DF), hz = (D - U) / (2 * DF), gx = hx + wall * x, gz = hz + wall * z - slope, along = u > 0.01 ? (gx * ux + gz * uz) / u : 0, grade = Math.sqrt(clamp(1 + along * 0.9, 0.35, 2));
      // Rolled along in a thin sheet.
      const ps = u > 0.3 ? pace(pale.need, u, grade) : 0, pb = u > 0.3 ? pace(iron.need, u, grade) : 0; rx[q] = ux * ps; rz[q] = uz * ps; send(s1, q, Math.min(s, topS), ux * ps, uz * ps); send(b1, q, Math.min(b, topB), ux * pb, uz * pb);
      // Slumping: steeper than it can stand, the sand runs downhill. Shaken wet sand hardly stands at all.
      const steep = Math.sqrt(gx * gx + gz * gz), rub = P.repose * (1 - 0.8 * loose), fast = steep > rub ? (P.slide * (steep - rub) * 0.56) / steep : 0; if (fast) { send(s1, q, s, -gx * fast, -gz * fast); send(b1, q, b, -gx * fast * 0.75, -gz * fast * 0.75); rx[q] -= gx * fast; rz[q] -= gz * fast; }
      // Shaking also levels small heaps, and a swirl slides a thin layer round.
      const creep = P.creep * loose; if (creep) { const e = 1 / (s + b + 0.01); send(s1, q, s, -hx * creep * e, -hz * creep * e); send(b1, q, b, -hx * creep * e, -hz * creep * e); }
      const turn = this.spin * (loose * 0.18 + (1 - smooth(0.03, 0.09, bed[q])) * P.fan * Math.min(1, this.motion / 0.5)); if (turn) { send(s1, q, s, -z * turn, x * turn); send(b1, q, b, -z * turn, x * turn); rx[q] -= z * turn; rz[q] += x * turn; }
      // Lifted into the water where it runs hard, and settling out again as fast as the grains fall.
      const lift = Math.max(0, u - P.lift) * P.pick, es = Math.min(s, topS * Math.min(1, lift * dt)), eb = Math.min(b, topB * Math.min(1, lift * 0.45 * dt)), film = Math.max(0.03, deep), ds = c * Math.min(1, (pale.fall * 0.5 * dt) / film), db = z0 * Math.min(1, (iron.fall * 0.5 * dt) / film);
      s1[q] += ds - es; c1[q] += es - ds; b1[q] += db - eb; h1[q] += eb - db; send(c1, q, c - ds, ux * 0.85, uz * 0.85); send(h1, q, z0 - db, ux * 0.85, uz * 0.85);
      // Slopped out over the side the water has climbed.
      if (spill > 0 && r > 0.6 && (x * this.sx + z * this.sz) / (r * tilted) > 0.3) { const m = spill * P.slop * dt; s1[q] -= Math.min(s, topS) * m; b1[q] -= Math.min(b, topB) * m * 0.8; c1[q] -= c * m; }
      // In a loose bed the black works down under the pale; violence and hard water stir them together.
      layered[q] = clamp(lay + (loose * (1 - wild) * 0.9 * (1 - lay) - (wild * 2 + Math.max(0, u - P.stir) * 0.5) * lay) * dt);
    }
    for (const [to, got] of [[sand, s1], [black, b1], [cloud, c1], [haze, h1]]) for (const q of CELLS) to[q] = got[q] > 0 ? got[q] : 0;
  }

  /** Advance the pan. Returns the gold that went over the lip. */
  step(dt: number, input: PanInput): Grain[] {
    const lost: Grain[] = []; this.carry = Math.min(0.1, this.carry + dt);
    while (this.carry >= P.dt - 1e-6) { this.carry -= P.dt; this.tick(P.dt, input, lost); }
    return lost;
  }

  /**
   * Shallow-water flow in the moving, leaning pan. Between two cells the water is driven by the slope of its surface,
   * by gravity along the lean and by the pan's own acceleration, and held back by the rough gravel. Returns the water that left over the rim.
   */
  private runWater(dt: number, ax: number, az: number, lean: number) {
    const { deep, ground, fx, fz, qx, qz, out } = this, g = G * Math.cos(lean), pull = G * Math.sin(lean) - az, tan = Math.tan(lean), tipped = this.tip > 0.1;
    // The river outside: the lip of a tipped pan rests at its surface, and dips under it as the pan is pushed forward.
    const dip = tipped ? P.lip + P.dip * clamp(this.vz * 1.6, -1, 1) : -1; let gone = 0, came = 0;
    const face = (k: number, n: number, v: number, force: number, outward: number, zo: number) => {
      const a = INSIDE[k], b = INSIDE[n]; if (!a && !b) return 0;
      if (a && b) {
        const crest = Math.max(ground[k], ground[n]), ea = Math.max(crest, ground[k] + deep[k]), eb = Math.max(crest, ground[n] + deep[n]), h = Math.max(ea, eb) - crest; if (h < 0.002) return 0;
        v += dt * (-g * (eb - ea) / DX + force); return v / (1 + dt * (P.still + (P.rough * Math.abs(v)) / h));
      }
      // The rim works as a weir.
      const e = a ? ground[k] + deep[k] : ground[n] + deep[n], river = RIM + dip - tan * (1 - Math.min(1, zo)), crest = Math.max(RIM, a ? ground[k] : ground[n]);
      if (e > crest && e >= river) return outward * Math.max(Math.sqrt(g * (e - crest)), v * outward * 0.9); if (river > crest) return -outward * 0.7 * Math.sqrt(g * (river - Math.max(crest, e))); return 0;
    };
    for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) { const k = j * M + i, z = j * DX - 1; if (i < M - 1) fx[k] = face(k, k + 1, fx[k], -ax, INSIDE[k] ? 1 : -1, z); if (j < M - 1) fz[k] = face(k, k + M, fz[k], pull, INSIDE[k] ? 1 : -1, z + DX); }
    // Volumes through each face, limited so that no cell gives away more than it has.
    out.fill(0); const river = (z: number) => RIM + dip - tan * (1 - Math.min(1, z));
    const through = (k: number, n: number, v: number, z: number) => {
      if (!v) return 0; const u = v > 0 ? k : n, d = v > 0 ? n : k; let h: number;
      if (!INSIDE[u]) h = Math.max(0, river(z) - RIM); else h = Math.max(0, ground[u] + deep[u] - (INSIDE[d] ? Math.max(ground[u], ground[d]) : Math.max(RIM, ground[u])));
      const q = (v * h * dt) / DX; out[u] += Math.abs(q); return q;
    };
    for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) { const k = j * M + i, z = j * DX - 1; qx[k] = i < M - 1 ? through(k, k + 1, fx[k], z) : 0; qz[k] = j < M - 1 ? through(k, k + M, fz[k], z + DX) : 0; }
    for (let k = 0; k < M * M; k++) out[k] = INSIDE[k] && out[k] > deep[k] ? deep[k] / out[k] : 1;
    const move = (k: number, n: number, q: number) => { if (!q) return; const u = q > 0 ? k : n, d = q > 0 ? n : k, m = Math.abs(q) * out[u]; if (INSIDE[u]) { deep[u] -= m; if (!INSIDE[d]) gone += m; } else came += m; if (INSIDE[d]) deep[d] += m; };
    for (let k = 0; k < M * M; k++) { if (qx[k]) move(k, k + 1, qx[k]); if (qz[k]) move(k, k + M, qz[k]); }
    this.mud *= 1 - Math.min(0.5, (came * 0.25) / this.full); return gone;
  }

  private tick(dt: number, input: PanInput, lost: Grain[]) {
    const { rng, deep, ground, wx, wz } = this, reach = Math.hypot(input.x, input.z), k = reach > P.reach ? P.reach / reach : 1;
    this.tip += clamp(input.tilt - this.tip, -dt / P.levelTime, dt / P.tipTime);
    // The arms pull the pan along like a stiff spring; the water inside is left behind and sloshes.
    const ax = 170 * (input.x * k - this.px) - 22 * this.vx, az = 170 * (input.z * k - this.pz) - 22 * this.vz, lean = this.tip * LEAN;
    this.vx += ax * dt; this.vz += az * dt; this.px += this.vx * dt; this.pz += this.vz * dt;
    this.motion = damp(this.motion, Math.hypot(this.vx, this.vz), 7, dt); this.jolt = Math.max(0, this.jolt - dt * 4.5);
    // Round or to and fro? A circle keeps turning the same way; a stroke passes through the middle.
    this.going = damp(this.going, (this.px * this.vz - this.pz * this.vx) / (Math.hypot(this.px, this.pz) * Math.hypot(this.vx, this.vz) + 0.004), 4, dt); this.sx2 = damp(this.sx2, this.vx * this.vx, 4, dt); this.sz2 = damp(this.sz2, this.vz * this.vz, 4, dt);
    this.round = clamp(Math.abs(this.going) * 1.25 - 0.15); this.sideways = this.sx2 / (this.sx2 + this.sz2 + 1e-4); const stroke = (1 - this.round) * smooth(0.5, 0.85, this.sideways);

    this.measure();
    for (let q = 0; q < M * M; q++) if (INSIDE[q]) { this.seek(F, (q % M) * DX - 1, ((q / M) | 0) * DX - 1); ground[q] = BOWL[q] + this.read(this.bed, F); }
    let gone = 0; for (let i = 0; i < SUB; i++) gone += this.runWater(dt / SUB, ax, az, lean);
    // Held level it sits in the stream and fills again.
    let room = 0; for (let q = 0; q < M * M; q++) if (INSIDE[q]) room += Math.max(0, P.level - ground[q]) - deep[q]; const fill = Math.abs(this.tip) < 0.12 && room > 0 ? Math.min(P.refill * dt, room / 150) : 0;
    let sum = 0, mx = 0, mz = 0, m2 = 0, wet = 0, level = 0;
    for (let q = 0; q < M * M; q++) { if (!INSIDE[q]) continue; if (fill && ground[q] < P.level) deep[q] += fill; sum += deep[q]; if (deep[q] > 0.004) { wet++; level += ground[q] + deep[q]; } }
    level /= wet || 1;
    for (let q = 0; q < M * M; q++) {
      if (!INSIDE[q]) { wx[q] = wz[q] = 0; continue; } const x = (q % M) * DX - 1, z = ((q / M) | 0) * DX - 1;
      if (deep[q] > 0.004) { const e = ground[q] + deep[q] - level; mx += e * x; mz += e * z; m2 += x * x; }
      const film = Math.min(1, deep[q] / 0.012); wx[q] = clamp((this.fx[q] + (q % M ? this.fx[q - 1] : 0)) / 2, -6, 6) * film; wz[q] = clamp((this.fz[q] + (q >= M ? this.fz[q - M] : 0)) / 2, -6, 6) * film;
    }
    // Carry the velocity just past the rim, so grains on the lip feel it in full.
    for (let q = 0; q < M * M; q++) if (!INSIDE[q]) { let n = 0, a = 0, b = 0; for (const o of [q - 1, q + 1, q - M, q + M]) if (INSIDE[o]) { n++; a += wx[o]; b += wz[o]; } if (n) { wx[q] = a / n; wz[q] = b / n; } }
    const sx = m2 ? mx / m2 : 0, sz = m2 ? mz / m2 : 0, s = Math.hypot(sx, sz), turning = this.tip < 0.3 ? (this.sx * sz - this.sz * sx) / dt : 0; this.sx = sx; this.sz = sz;
    this.spin = damp(this.spin, clamp((turning * 8) / (0.1 + s), -9, 9), 3, dt);
    this.water = sum / this.full; this.flow = damp(this.flow, Math.min(3.4, (gone / dt) * P.pour), 14, dt);
    // Shaking works by force, not by speed: the bed comes loose when the jolts outweigh the gravel's weight under water. A drained bed stays packed.
    // Each end of a sideways stroke is a jolt, so short quick strokes do more than their speed suggests. Steeply tipped, the bed lies packed against the lip.
    this.force = damp(this.force, (1.6 * Math.hypot(ax, az) * (1 + P.stroke * stroke)) / G, 7, dt); const soaked = this.back ? smooth(0.05, 0.2, this.water) : smooth(0.45, 0.9, this.water);
    this.loose = Math.max(smooth(P.shake.start, P.shake.good, this.force) * soaked * (1 - 0.6 * smooth(0.3, 0.55, this.tip)), this.jolt * smooth(0.02, 0.1, this.water)); this.wild = smooth(P.shake.wild, P.shake.wild * 1.9, this.force);
    const freed = Math.min(this.clay, this.loose * P.clay * (0.45 + 0.6 * this.round) * dt); this.clay -= freed; this.mud = clamp(this.mud + freed * 0.9 - this.mud * (this.tip < 0.12 ? 0.05 + this.motion * 0.07 : 0) * dt);
    const spill = Math.abs(this.tip) < 0.15 ? smooth(0.02, 0.3, gone / dt / 10) : 0;

    this.runSand(dt, lean, spill);

    const slope = Math.tan(lean), { loose, wild } = this, bind = 1 - 0.5 * this.clay, grip = this.pan.grip, rate = 1 / Math.sqrt(this.pan.load), h = CELL * 0.6;
    for (const g of this.grains) {
      if (g.state !== 'in') continue;
      const r = Math.hypot(g.x, g.z) || 1e-4, heavy = g.kind === 'gold' ? 1 : 0; this.seek(M, g.x, g.z);
      const cx = this.read(wx, M), cz = this.read(wz, M), speed = Math.sqrt(cx * cx + cz * cz), depth = this.read(deep, M); this.seek(F, g.x, g.z); const H = this.read(this.bed, F), mean = this.read(this.mean, F), dark = heavy ? this.read(this.dark, F) : 0; this.seek(N, g.x, g.z); const my = this.read(this.meanY, N), room = this.read(this.coarse, N);
      let vx = 0, vz = 0, up = 1, open = 1;
      if (g.y > H + 1e-4) {
        // Up in the water: carried along with it, and falling as fast as its size and weight allow.
        vx = cx * 0.85; vz = cz * 0.85; g.y = Math.max(H, g.y - (g.fall * 0.5 - speed * P.eddy * rng.next()) * dt); g.y = Math.min(g.y, H + Math.max(0.01, depth));
      } else {
        // Up and down. In a loose bed grains sort themselves by weight; shaken too hard, or churned by fast water, they mix again.
        const calm = 1 / (1 + speed * speed * P.unsettle), rake = speed > P.stir ? P.rake * Math.min(1, 1.5 / g.hold) * (speed - P.stir) ** 2 * Math.exp((g.y - H) / 0.05) : 0;
        g.y += -(g.sink - mean) * P.sink * (1 + 0.5 * stroke + P.tap * this.jolt) * loose * (1 - wild) * bind * calm * dt + (rng.next() - 0.5) * 2 * (0.012 * loose + P.churn * wild * (1 - heavy * 0.35) + rake) * Math.sqrt(dt);
        // Pebbles take up room, so they cannot all lie in the same place, at the top or at the bottom.
        if (g.vol && my > 1e-4) g.y *= 1 + (clamp(my, room / 2, Math.max(room / 2, H - room / 2)) / my - 1) * Math.min(1, dt * 5);
        g.y = clamp(g.y, 0, H);
        // Harder water works deeper into the bed.
        const push = speed * (1 + P.gust * (rng.next() * 2 - 1)), cover = H - g.y; open = Math.exp(-cover / (P.skin * (1 + P.scour * push * push))); up = H > 0.004 ? g.y / H : 1;

        // Downhill, from the shape of the bed, the side of the pan and the tilt. Loose grains creep long before dry ones would.
        const wall = r > BASE ? WALL : 0, gx = (this.at(this.bed, g.x + h, g.z) - this.at(this.bed, g.x - h, g.z)) / (2 * h) + (wall * g.x) / r, gz = (this.at(this.bed, g.x, g.z + h) - this.at(this.bed, g.x, g.z - h)) / (2 * h) + (wall * g.z) / r - slope;
        const steep = Math.sqrt(gx * gx + gz * gz), rub = P.repose * (1 - 0.8 * loose) + heavy * 0.12, slide = steep > rub ? (P.slide * (steep - rub) * (0.12 + 0.88 * up) * (1 - heavy * 0.45)) / steep : 0;
        vx = -gx * slide; vz = -gz * slide;

        // The water rolls a grain along once it pushes hard enough, more easily downhill than up.
        // Gold caught in a moving bed of sand travels with it. Flat on nearly bare metal it lies in the slow film at the bottom and holds its ground.
        const sandy = g.kind === 'gold' ? smooth(0.015, 0.07, H) * (1 - dark) : 0, swept = g.kind === 'gold' ? P.cling * (1 - sandy) + (1 - P.sweep) * sandy : 1, along = speed > 0.01 ? (gx * cx + gz * cz) / speed : 0;
        const need = Math.sqrt(g.hold * swept * clamp(1 + along * 0.9, 0.35, 2));
        if (push > need) {
          const m = (Math.min(P.haul, push - need) * P.drag * open * rate) / speed; vx += cx * m; vz += cz * m;
          // Eddies stronger than its fall lift it clear of the bed.
          if (open > 0.4 && push * P.eddy > g.fall * 0.5 && rng.next() < 8 * dt) g.y = H + 0.02 + rng.next() * 0.03;
        }
        // Where the bed is thin a swirl slides it over the gold, which stays put: that is how black sand is fanned out.
        const thin = 1 - smooth(0.03, 0.09, H), turn = this.spin * (loose * 0.3 * (0.2 + 0.8 * up) * (1 - heavy * 0.6) + (g.kind === 'gold' ? 0 : thin * P.fan * Math.min(1, this.motion / 0.5))); vx += -g.z * turn; vz += g.x * turn;
      }
      // Riffles: ridges near the lip that dense grains drop behind.
      if (heavy && grip && g.z > 0 && r > 0.64 && vz > 0) vz *= 1 - grip * heavy;
      const j = loose * 0.1 * Math.sqrt(dt) * (0.3 + up); g.x += vx * dt + (rng.next() - 0.5) * j; g.z += vz * dt + (rng.next() - 0.5) * j;

      const q = Math.hypot(g.x, g.z);
      // Slopped out: thrown over the side the water has climbed. Gold lies too heavy for that unless the shaking is violent.
      if (spill > 0 && open > 0.3 && (g.x * sx + g.z * sz) / (r * (s || 1)) > 0.3 && rng.next() < spill * open * P.slop * (heavy ? 0.6 * wild : 1) * dt) this.drop(g, lost);
      else if (q > 0.985) { if (g.z > 0.35 && this.tip > 0.2) this.drop(g, lost); else { g.x *= 0.985 / q; g.z *= 0.985 / q; } }
    }
  }
  private drop(g: Grain, lost: Grain[]) { g.state = 'lost'; if (g.kind === 'gold') lost.push(g); }
}

/** Shovel the next layer of a cell into the pan. */
export function fillPan(cell: Cell, pan: PanDef, seed: number, sieved: boolean): PanLoad {
  const layer = cell.taken++, last = workedOut(cell), load = new PanLoad(pan, cell.grams * P.layers[layer] * pan.load, last ? cell.item : null, seed, sieved);
  if (last) cell.item = null;
  return load;
}
