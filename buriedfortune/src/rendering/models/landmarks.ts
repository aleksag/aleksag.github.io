import * as THREE from 'three';
import type { Landmark, MarkKind } from '../../data/story';
import { boulder, box, build, cyl, lathe, mesh, part, puff, slab, sphere, torus, tube, warp } from '../geo';
import { both, IRON, rep, rubble, type Parts } from './details';

const STONE = 0x9b958a, STONE_L = 0xc9c0ab, WOOD = 0x7a5233, WOOD_D = 0x5d3d28, CUT = 0x3a342c;
type P2 = [number, number];
/** `rep` flattens what it gets, so points need their own list. */
const points = (n: number, f: (i: number) => P2): P2[] => Array.from({ length: n }, (_, i) => f(i));
const ring = (r: number, x = 0, y = 0, sx = 1, sy = 1, n = 18): P2[] => points(n, (i) => [x + Math.cos((i / n) * 6.283) * r * sx, y + Math.sin((i / n) * 6.283) * r * sy] as P2);
const mirror = (pts: P2[]): P2[] => pts.map(([x, y]) => [-x, y] as P2).reverse();

/** Carved signs, about one unit across. Flat shapes, so they read from the far side of the field. */
const SIGNS: Record<MarkKind, () => P2[][]> = {
  hare: () => { const ear: P2[] = [[0.03, 0.1], [0.08, 0.52], [0.2, 0.62], [0.27, 0.48], [0.2, 0.08]]; return [ring(0.27, 0, -0.17, 0.92, 1.08), ear, mirror(ear)]; },
  fox: () => { const ear: P2[] = [[0.1, 0.16], [0.36, 0.55], [0.42, 0.06]]; return [[[-0.44, 0.16], [0, 0.26], [0.44, 0.16], [0.3, -0.12], [0, -0.52], [-0.3, -0.12]], ear, mirror(ear)]; },
  owl: () => { const tuft: P2[] = [[0.08, 0.32], [0.34, 0.56], [0.37, 0.18]]; return [ring(0.2, -0.2, 0.18), ring(0.2, 0.2, 0.18), [[-0.09, 0.08], [0.09, 0.08], [0, -0.14]], [[-0.36, -0.1], [-0.14, -0.06], [0, -0.22], [0.14, -0.06], [0.36, -0.1], [0.26, -0.48], [0, -0.58], [-0.26, -0.48]], tuft, mirror(tuft)]; },
  stag: () => {
    const horn: P2[] = [[0.06, 0.02], [0.2, 0.2], [0.18, 0.42], [0.25, 0.42], [0.28, 0.26], [0.4, 0.36], [0.42, 0.6], [0.5, 0.58], [0.48, 0.28], [0.3, 0.12], [0.16, -0.02]], ear: P2[] = [[0.12, -0.06], [0.36, 0.02], [0.18, -0.18]];
    return [[[-0.15, 0.0], [0.15, 0.0], [0.13, -0.3], [0.07, -0.56], [-0.07, -0.56], [-0.13, -0.3]], horn, mirror(horn), ear, mirror(ear)];
  },
  plough: () => [[[-0.55, 0.42], [-0.44, 0.48], [0.02, -0.06], [0.52, 0.12], [0.55, 0.02], [0.06, -0.18], [-0.1, -0.16]], [[-0.12, -0.14], [0.12, -0.1], [0.38, -0.46], [-0.06, -0.4]], ring(0.13, 0.48, -0.12)],
  wave: () => [0.3, 0, -0.3].map((y) => { const top = points(17, (i) => [-0.52 + i * 0.065, y + Math.sin(i * 0.98) * 0.09 + 0.05] as P2); return [...top, ...top.map(([x, v]) => [x, v - 0.11] as P2).reverse()]; }),
  bell: () => [[[-0.1, 0.42], [0.1, 0.42], [0.22, 0.26], [0.27, -0.12], [0.44, -0.32], [-0.44, -0.32], [-0.27, -0.12], [-0.22, 0.26]], ring(0.1, 0, -0.45), ring(0.08, 0, 0.51)],
  mountain: () => [[[-0.56, -0.4], [-0.16, 0.42], [0.02, 0.1], [0.05, -0.4]], [[0.1, -0.4], [0.1, 0.02], [0.24, 0.24], [0.56, -0.4]]],
};
export const sign = (m: MarkKind, size: number, at: [number, number, number], color = CUT, rot: [number, number, number] = [0, 0, 0]): Parts =>
  SIGNS[m]().map((pts) => part(slab(pts.map(([x, y]) => [x * size, y * size] as P2), 0.03, 0.004), color, { at, rot, surf: 'plain' }));

const scatter = (n: number, w: number, z: number, c = STONE): Parts => rep(n, (i) => part(boulder(0.07 + ((i * 7) % 5) * 0.022, i + 2, 2), c, { at: [Math.sin(i * 2.4) * w, 0.03, z + Math.cos(i * 1.7) * 0.2] }));

const MODELS: Record<Landmark['kind'], (l: Landmark) => Parts> = {
  sundial: () => [
    part(puff(1.3, 0.16, 1.3, 0.2), STONE, { at: [0, 0.07, 0], jitter: 0.01 }), part(puff(0.95, 0.14, 0.95, 0.2), STONE, { at: [0, 0.21, 0], jitter: 0.01 }),
    part(lathe([[0, 0], [0.3, 0], [0.32, 0.06], [0.2, 0.14], [0.16, 0.32], [0.2, 0.5], [0.15, 0.66], [0.24, 0.76], [0, 0.76]], 40), STONE_L, { at: [0, 0.27, 0], surf: 'stone' }),
    part(cyl(0.46, 0.42, 0.1, 24), STONE_L, { at: [0, 1.08, 0.02], rot: [0.32, 0, 0], surf: 'stone' }), part(cyl(0.38, 0.38, 0.02, 24), 0x5f9b8f, { at: [0, 1.135, 0.038], rot: [0.32, 0, 0], surf: 'metal' }),
    ...rep(9, (i) => { const a = -1.7 + i * 0.425; return part(box(0.02, 0.012, 0.09), CUT, { at: [Math.sin(a) * 0.3, 1.148 - Math.cos(a) * -0.095, 0.04 - Math.cos(a) * 0.29], rot: [0.32, -a, 0], surf: 'plain' }); }),
    part(slab([[0, 0], [0.34, 0], [0, 0.3]], 0.03, 0.005), 0x8c6a34, { at: [0, 1.13, 0.2], rot: [0.32, 1.57, 0], surf: 'metal' }), part(box(0.3, 0.2, 0.02), 0x8c6a34, { at: [0, 0.62, 0.21], surf: 'metal' }), ...rep(3, (i) => part(box(0.2, 0.014, 0.01), 0xd9b75c, { at: [0, 0.67 - i * 0.05, 0.223], surf: 'metal' })),
  ],
  milestone: () => [
    part(slab([[-0.34, -0.2], [0.34, -0.2], [0.34, 0.9], ...points(9, (i) => [0.34 * Math.cos((i + 1) * 0.314), 0.9 + 0.34 * Math.sin((i + 1) * 0.314)] as P2), [-0.34, 0.9]], 0.26, 0.03), STONE_L, { at: [0, 0, 0], rot: [0, 0, 0.05], surf: 'stone' }),
    ...rep(3, (i) => part(box(0.4 - i * 0.05, 0.035, 0.02), CUT, { at: [-0.04, 0.86 - i * 0.2, 0.17], rot: [0, 0, 0.05], surf: 'plain' })), ...rep(3, (i) => part(box(0.06, 0.09, 0.02), CUT, { at: [0.22, 0.88 - i * 0.2, 0.17], rot: [0, 0, 0.05], surf: 'plain' })), ...scatter(9, 0.55, 0.15),
  ],
  // The end of a sluice box on trestles, with the tally board nailed to its post.
  sluice: () => [
    ...both((s) => both((t) => [part(box(0.11, 1.5, 0.11), WOOD_D, { at: [s * 0.95, 0.35, t * 0.3], rot: [t * 0.1, 0, s * 0.06], jitter: 0.01 })])), ...both((s) => [part(box(2.6, 0.32, 0.06), WOOD, { at: [0, 1.05, s * 0.3], rot: [0, 0, -0.09], jitter: 0.008 })]), part(box(2.6, 0.05, 0.58), WOOD_D, { at: [0, 0.92, 0], rot: [0, 0, -0.09] }),
    ...rep(8, (i) => part(box(0.05, 0.06, 0.54), WOOD, { at: [-1.1 + i * 0.31, 0.97 + (1.1 - i * 0.31) * 0.09, 0] })), part(box(0.12, 2.1, 0.12), WOOD_D, { at: [-0.45, 0.75, 0.42], jitter: 0.01 }),
    part(box(1.05, 0.62, 0.05), 0xa8703f, { at: [-0.45, 1.52, 0.5], rot: [0, 0, 0.04], jitter: 0.006 }), ...rep(6, (i) => part(box(0.045 * [2, 1.5, 2.6, 6.5, 7.4, 3.6][i], 0.035, 0.01), 0xf0e2c4, { at: [-0.84 + 0.022 * [2, 1.5, 2.6, 6.5, 7.4, 3.6][i], 1.74 - i * 0.085, 0.532], rot: [0, 0, 0.04], surf: 'plain' })),
  ],
  stone: (l) => [
    part(slab([[-0.46, -0.25], [0.48, -0.25], [0.44, 0.7], [0.34, 1.32], [0.05, 1.5], [-0.3, 1.38], [-0.43, 0.8]], 0.26, 0.05), STONE, { jitter: 0.03, seed: l.x, surf: 'stone' }), ...sign(l.mark!, 0.58, [0, 0.82, 0.185]), ...scatter(8, 0.6, 0.25),
    part(boulder(0.24, l.x, 3), 0xa8a197, { at: [0.55, 0.04, 0.1] }), part(boulder(0.18, l.x + 3, 3), 0xa8a197, { at: [-0.58, 0.03, 0.16] }),
  ],
  bellframe: () => [
    ...both((s) => [part(box(0.2, 3, 0.2), WOOD_D, { at: [s * 0.85, 1.4, 0], jitter: 0.015, seed: s + 2 }), part(box(0.12, 1.1, 0.12), WOOD, { at: [s * 1.12, 0.45, 0], rot: [0, 0, s * 0.5] }), part(box(0.1, 0.85, 0.1), WOOD, { at: [s * 0.56, 2.45, 0], rot: [0, 0, s * 0.8] }), part(puff(0.46, 0.22, 0.46, 0.2), STONE, { at: [s * 0.85, 0.06, 0] })]),
    part(box(2.35, 0.2, 0.24), WOOD, { at: [0, 2.92, 0], jitter: 0.012 }), part(torus(0.11, 0.025, 8, 14), IRON, { at: [0, 2.74, 0] }), part(cyl(0.03, 0.03, 0.2, 8), IRON, { at: [0, 2.84, 0] }),
    part(tube([[0.76, 2.2, 0.12], [0.7, 1.7, 0.15], [0.74, 1.2, 0.14], [0.66, 0.6, 0.16]], 0.02, 20), 0xc9a56a, { surf: 'straw' }), ...rep(5, (i) => part(torus(0.125, 0.018, 6, 12), 0xc9a56a, { at: [0.85, 2.14 + i * 0.035, 0], rot: [1.57, 0, 0], surf: 'straw' })), ...scatter(8, 1.1, 0.35),
  ],
  chapel: () => {
    const arch: P2[] = [[-0.62, 0], [-0.62, 1.7], [-0.45, 2.15], [0, 2.52], [0.45, 2.15], [0.62, 1.7], [0.62, 0]];
    return [
      ...rubble(0.95, 0.4, (x) => 2.5 + Math.sin(x * 5) * 0.2 - Math.max(0, -x) * 1.9, STONE, 3).map((g) => g.translate(-1.12, 0, 0)), ...rubble(0.95, 0.4, (x) => 1.9 + Math.sin(x * 4) * 0.2 - Math.max(0, x) * 1.7, STONE, 8).map((g) => g.translate(1.12, 0, 0)),
      ...both((s) => rep(7, (i) => part(puff(0.26, 0.23, 0.5, 0.15), STONE_L, { at: [s * 0.74, 0.12 + i * 0.24, 0], jitter: 0.01, seed: i + s }))), ...rep(9, (i) => { const u = i / 8, k = u < 0.5 ? u * 2 : 2 - u * 2, x = (u < 0.5 ? -1 : 1) * 0.74 * Math.cos(k * 1.45), y = 1.72 + Math.sin(k * 1.5) * 1.02; return part(puff(0.27, 0.27, 0.5, 0.15), STONE_L, { at: [x, y, 0], rot: [0, 0, (u < 0.5 ? 1 : -1) * (1.35 - k * 0.9)], jitter: 0.01, seed: i }); }),
      part(slab(arch, 0.09, 0.01), 0x4a2c22, { at: [0, 0.02, -0.04], surf: 'wood' }), ...rep(4, (i) => part(box(0.02, 2.1 - Math.abs(i - 1.5) * 0.25, 0.02), 0x2a1a10, { at: [-0.37 + i * 0.247, 1.08, 0.02], surf: 'plain' })), ...[0.55, 1.6].map((y) => part(box(0.9, 0.07, 0.03), IRON, { at: [-0.12, y, 0.03] })), part(torus(0.09, 0.016, 7, 14), IRON, { at: [0.38, 1.1, 0.06] }), part(puff(1.6, 0.14, 0.7, 0.2), STONE_L, { at: [0, 0.03, 0.2], jitter: 0.01 }), ...scatter(12, 1.6, 0.5),
    ];
  },
  // Stones step in towards the top and alternate in tone, so they can be counted from the path.
  cairn: (l) => rep(l.stones!, (i) => { const w = 1.25 - (i / l.stones!) * 0.72; return part(puff(w, 0.235, w * 0.72, 0.4, 3), [0x7c7974, 0xc9c0ab][i % 2], { at: [Math.sin(i * 2.3 + l.x) * 0.05, 0.13 + i * 0.235, 0], rot: [0, i * 0.7, 0], jitter: 0.02, seed: i + l.x, surf: 'stone' }); }),
  lamp: (l) => [
    part(puff(0.6, 0.22, 0.6, 0.2), STONE, { at: [0, 0.07, 0], jitter: 0.02 }), part(box(0.24, 1.75, 0.2), WOOD_D, { at: [0, 0.95, 0], jitter: 0.012 }), part(box(0.66, 0.66, 0.07), WOOD, { at: [0, 1.28, 0.11] }), ...sign(l.mark!, 0.5, [0, 1.28, 0.15], 0xf0e2c4),
    ...both((s) => both((t) => [part(cyl(0.016, 0.016, 0.44, 6), IRON, { at: [s * 0.15, 2.08, t * 0.15] })])), part(box(0.4, 0.05, 0.4), IRON, { at: [0, 1.86, 0] }), part(new THREE.ConeGeometry(0.32, 0.24, 4), IRON, { at: [0, 2.4, 0], rot: [0, 0.785, 0] }), part(torus(0.07, 0.015, 6, 12), IRON, { at: [0, 2.56, 0] }),
  ],
};

/** Stands where the story says, on every trip. */
export function createLandmark(l: Landmark): THREE.Mesh { return mesh(build(MODELS[l.kind](l))); }

export const LAMP_HEIGHT = 2.08;
/** The flame of a lamp, hidden until it is lit. */
export function createFlame(): THREE.Mesh {
  const f = new THREE.Mesh(warp(sphere(0.12, 14, 12), (p) => { if (p.y > 0) { p.y *= 1.9; p.x *= 1 - p.y * 2.6; p.z *= 1 - p.y * 2.6; } }), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 1.7, 0.55) }));
  f.visible = false; return f;
}
