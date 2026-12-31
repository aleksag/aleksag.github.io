import { BufferGeometry, Color, CylinderGeometry, Shape } from 'three';
import { box, cyl, lathe, leaves, part, prism, puff, slab, sphere, torus, tube, type Surface } from '../geo';

export type P3 = [number, number, number];
export type Parts = BufferGeometry[];
export const GLASS = 0xffdf94, CREAM = 0xf3e5c8, TIMBER = 0x6a452c, IRON = 0x33393b, BRASS = 0xe8c558, STONE = 0x9b958a, LEAF = 0x44692f, LEAF_L = 0x6f913f;
const DIRTY = new Color(0x5a4a38);
/** Damp and dirt creeping up from the ground. */
export const damp = (base: number, h = 0.5) => (p: { y: number }, c: Color) => { c.lerp(DIRTY, Math.max(0, 1 - (p.y - base) / h) * 0.4); };
export const rep = <T>(n: number, f: (i: number) => T | T[]): T[] => Array.from({ length: n }, (_, i) => f(i)).flat() as T[];
export const both = (f: (s: number) => Parts): Parts => [...f(-1), ...f(1)];

export const flowers = (x: number, y: number, z: number, w: number, seed = 1, d = 0.13): Parts => [
  part(leaves(rep(Math.max(2, Math.round(w / 0.14)), (i) => ({ at: [x - w / 2 + 0.07 + i * 0.14, y, z] as P3, r: [0.12, 0.1, d] as P3 })), w * 330, 0.065, seed), LEAF, { surf: 'leaf' }),
  ...rep(Math.round(w * 17), (i) => { const a = i * 2.4 + seed, c = [0xe5668a, 0xf0c04a, 0xe8604c, 0xfdf6ea, 0x9a78c8][(i + seed) % 5], at: P3 = [x + Math.sin(a * 1.7) * w * 0.46, y + 0.07 + Math.sin(a) * 0.05, z + 0.07 + Math.cos(a) * d * 0.5]; return [part(sphere(0.034), c, { at, scale: [1, 0.6, 1] }), part(sphere(0.014), 0xf6d860, { at: [at[0], at[1] + 0.018, at[2] + 0.012] })]; }),
];
export const pot = (x: number, z: number, r: number, h: number, seed: number, y = 0): Parts => [
  part(lathe([[0, 0], [r * 0.7, 0], [r * 0.95, h * 0.8], [r * 1.08, h * 0.82], [r * 1.08, h], [r * 0.9, h], [r * 0.85, h * 0.85], [0, h * 0.85]], 24, false), 0xb9623c, { at: [x, y, z], surf: 'plaster' }), ...flowers(x, y + h + 0.06, z, r * 1.9, seed, r * 0.8),
];
/** Climbing leaves against a wall. */
export const ivy = (spots: [number, number, number, number][], z: number, count: number, seed: number): Parts => [part(leaves(spots.map(([x, y, w, h]) => ({ at: [x, y, z] as P3, r: [w, h, 0.09] as P3 })), count, 0.1, seed), LEAF, { surf: 'leaf' }), part(leaves(spots.map(([x, y, w, h]) => ({ at: [x, y, z + 0.03] as P3, r: [w * 0.9, h * 0.9, 0.09] as P3 })), count * 0.4, 0.09, seed + 5), LEAF_L, { surf: 'leaf' })];

export interface WindowOptions { frame?: number; shutters?: number; box?: number; bars?: [number, number]; curtain?: number; glass?: number; hood?: boolean }
/** Sash window with sill, glazing bars, drawn curtains and, if wanted, shutters and a flower box. */
export function win(x: number, y: number, z: number, w = 0.55, h = 0.65, o: WindowOptions = {}): Parts {
  const f = o.frame ?? CREAM, [nx, ny] = o.bars ?? [2, 2], out: Parts = [part(box(w, h, 0.06), o.glass ?? GLASS, { at: [x, y, z - 0.01] })];
  for (const s of [-1, 1]) out.push(part(box(0.075, h + 0.13, 0.12), f, { at: [x + s * (w / 2 + 0.03), y, z + 0.01], surf: 'paint' }), part(box(w + 0.13, 0.075, 0.12), f, { at: [x, y + s * (h / 2 + 0.03), z + 0.01], surf: 'paint' }));
  for (let i = 1; i < nx; i++) out.push(part(box(0.026, h, 0.035), f, { at: [x - w / 2 + (w * i) / nx, y, z + 0.035], surf: 'paint' }));
  for (let i = 1; i < ny; i++) out.push(part(box(w, i * 2 === ny ? 0.045 : 0.026, 0.045), f, { at: [x, y - h / 2 + (h * i) / ny, z + 0.035], surf: 'paint' }));
  out.push(part(box(w + 0.24, 0.05, 0.2), f, { at: [x, y - h / 2 - 0.09, z + 0.05], surf: 'paint' }));
  if (o.hood !== false) out.push(part(box(w + 0.22, 0.045, 0.17), f, { at: [x, y + h / 2 + 0.09, z + 0.04], surf: 'paint' }));
  if (o.curtain) for (const s of [-1, 1]) out.push(...rep(3, (i) => part(puff(w * 0.075, h * 0.96, 0.03, 0.45), o.curtain!, { at: [x + s * (w / 2 - w * 0.045 - i * w * 0.065), y, z + 0.022 - i * 0.003], surf: 'cloth' })));
  if (o.shutters) for (const s of [-1, 1]) { const sx = x + s * (w / 2 + 0.07 + w * 0.22); out.push(part(box(w * 0.42, h + 0.1, 0.045), o.shutters, { at: [sx, y, z + 0.01], surf: 'paint' }), ...rep(Math.round(h / 0.075), (i) => part(box(w * 0.32, 0.03, 0.03), o.shutters!, { at: [sx, y - h / 2 + 0.05 + i * 0.075, z + 0.038], rot: [0.5, 0, 0], surf: 'paint' })), ...[-0.35, 0.35].map((k) => part(box(0.07, 0.025, 0.02), IRON, { at: [sx - s * w * 0.19, y + k * h, z + 0.045] }))); }
  if (o.box) { const by = y - h / 2 - 0.22; out.push(part(box(w + 0.16, 0.17, 0.2), o.box, { at: [x, by, z + 0.13], surf: 'wood' }), ...[-1, 1].map((s) => part(box(0.03, 0.12, 0.15), IRON, { at: [x + s * w * 0.4, by - 0.1, z + 0.08] })), ...flowers(x, by + 0.12, z + 0.14, w + 0.1, Math.round(x * 7 + 20))); }
  return out;
}
/** Panelled door in a moulded frame, with a worn stone step. */
export function door(x: number, z: number, c: number, o: { w?: number; h?: number; frame?: number; light?: boolean; planks?: boolean; y?: number } = {}): Parts {
  const w = o.w ?? 0.78, h = o.h ?? 1.5, y = o.y ?? 0, f = o.frame ?? CREAM, out: Parts = [
    part(box(w, h, 0.09), c, { at: [x, y + h / 2 + 0.06, z], surf: 'wood' }), ...[-1, 1].map((s) => part(box(0.1, h + 0.12, 0.17), f, { at: [x + s * (w / 2 + 0.045), y + h / 2 + 0.06, z + 0.01], surf: 'paint' })), part(box(w + 0.28, 0.12, 0.2), f, { at: [x, y + h + 0.11, z + 0.015], surf: 'paint' }), part(box(w + 0.36, 0.045, 0.26), f, { at: [x, y + h + 0.19, z + 0.03], surf: 'paint' }),
    part(box(w + 0.3, 0.09, 0.36), STONE, { at: [x, y + 0.03, z + 0.16] }), part(cyl(0.012, 0.012, 0.05, 8), BRASS, { at: [x + w * 0.36, y + h * 0.47, z + 0.06], rot: [1.57, 0, 0], surf: 'metal' }), part(sphere(0.035), BRASS, { at: [x + w * 0.36, y + h * 0.47, z + 0.09], surf: 'metal' }), part(box(0.05, 0.13, 0.012), BRASS, { at: [x + w * 0.36, y + h * 0.45, z + 0.048], surf: 'metal' }),
    ...[0.2, 0.82].map((k) => part(box(o.planks ? w * 0.62 : 0.07, 0.045, 0.02), IRON, { at: [x - w / 2 + (o.planks ? w * 0.33 : 0.05), y + h * k, z + 0.055] })),
  ];
  if (o.planks) out.push(...rep(4, (i) => part(box(0.012, h * 0.97, 0.012), 0x2a1d14, { at: [x - w * 0.3 + i * w * 0.2, y + h / 2 + 0.06, z + 0.042], surf: 'plain' })));
  else out.push(...(o.light ? [0] : [0, 1]).flatMap((r) => [-1, 1].map((s) => part(puff(w * 0.34, h * 0.34, 0.03, 0.3), c, { at: [x + s * w * 0.22, y + h * (r ? 0.72 : 0.29), z + 0.045], surf: 'wood' }))));
  if (o.light) out.push(part(box(w * 0.68, h * 0.34, 0.03), GLASS, { at: [x, y + h * 0.73, z + 0.045] }), ...[-1, 1].map((s) => part(box(w * 0.74, 0.03, 0.05), f, { at: [x, y + h * 0.73 + s * h * 0.175, z + 0.045], surf: 'paint' })), ...[-1, 0, 1].map((s) => part(box(0.03, h * 0.36, 0.05), f, { at: [x + s * w * 0.355, y + h * 0.73, z + 0.045], surf: 'paint' })));
  return out;
}

/** Gable roof with its ridge running away from the viewer: real overlapping courses, bargeboards, ridge tiles and gutters. */
export function gable(w: number, h: number, d: number, y: number, color: number, o: { trim?: number; rows?: number; gutter?: boolean; infill?: [number, number, number, Surface]; surf?: Surface } = {}): Parts {
  const trim = o.trim ?? CREAM, L = Math.hypot(w / 2, h), a = Math.atan2(h, w / 2), rows = o.rows ?? Math.round(L / 0.24), out: Parts = [part(prism(w - 0.12, h - 0.07, d - 0.06), 0x4a3a30, { at: [0, y, 0], surf: 'wood' })];
  if (o.infill) out.push(part(prism(o.infill[0], o.infill[1], d - 0.12 + 0.02), o.infill[2], { at: [0, y + 0.02, 0.06], surf: o.infill[3] }));
  for (const s of [-1, 1]) {
    for (let i = 0; i < rows; i++) { const t = (i + 0.5) / rows, k = L / rows; out.push(part(box(k * 1.32, 0.045, d), color, { at: [s * (w / 2) * (1 - t) + s * Math.sin(a) * 0.028, y + h * t + Math.cos(a) * 0.028, 0], rot: [0, 0, -s * (a - 0.085)], surf: o.surf ?? 'roof', paint: (_, c) => { c.multiplyScalar(0.9 + ((i * 7) % 5) * 0.05); } })); }
    out.push(part(box(L + 0.05, 0.16, 0.055), trim, { at: [s * w * 0.25, y + h / 2 - 0.05, d / 2 + 0.01], rot: [0, 0, -s * a], surf: 'paint' }), part(box(L * 0.98, 0.045, 0.085), trim, { at: [s * w * 0.255, y + h / 2 + 0.02, d / 2 + 0.015], rot: [0, 0, -s * a], surf: 'paint' }));
    if (o.gutter !== false) out.push(part(new CylinderGeometry(0.075, 0.075, d + 0.04, 14, 1, true, 0, Math.PI), 0x59646a, { at: [s * (w / 2 + 0.05), y - 0.015, 0], rot: [1.57, s > 0 ? 1.57 : 1.57, 0], surf: 'metal' }));
  }
  out.push(...rep(Math.round(d / 0.3), (i) => part(cyl(0.075, 0.082, 0.33, 9), color, { at: [0, y + h + 0.025, -d / 2 + 0.17 + i * ((d - 0.3) / (Math.round(d / 0.3) - 1))], rot: [1.62, 0, 0], surf: 'plaster' })));
  return out;
}
/** A downpipe with brackets. */
export const pipe = (x: number, z: number, top: number): Parts => [part(tube([[x, 0.12, z + 0.13], [x, 0.2, z + 0.03], [x, 0.5, z], [x, top - 0.3, z], [x, top, z]], 0.035, 30, false, 9), 0x59646a, { surf: 'metal' }), ...[0.6, top * 0.7].map((y) => part(box(0.12, 0.035, 0.07), IRON, { at: [x, y, z - 0.01] }))];
export const chimney = (x: number, y: number, z: number, h: number, w = 0.42): Parts => [
  part(box(w, h, w), 0x94604a, { at: [x, y + h / 2, z] }), part(box(w + 0.1, 0.09, w + 0.1), 0x94604a, { at: [x, y + h - 0.12, z] }), part(box(w + 0.16, 0.07, w + 0.16), STONE, { at: [x, y + h, z] }), ...both((s) => [part(lathe([[0.06, 0], [0.085, 0.02], [0.065, 0.16], [0.085, 0.24], [0.06, 0.25]], 16, false), 0xb9623c, { at: [x + s * w * 0.24, y + h + 0.03, z], surf: 'plaster' })]),
];
/** Alternating corner stones. */
export const quoins = (x: number, z: number, y0: number, y1: number, color: number): Parts => rep(Math.floor((y1 - y0) / 0.21), (i) => part(box(i % 2 ? 0.22 : 0.33, 0.19, i % 2 ? 0.33 : 0.22), color, { at: [x - Math.sign(x) * (i % 2 ? 0.075 : 0.13), y0 + 0.105 + i * 0.21, z - 0.09], surf: 'stone' }));
/** Course of footing stones. */
export const footing = (w: number, z: number, h = 0.24, color = STONE): Parts => { let x = -w / 2, i = 0; const out: Parts = []; while (x < w / 2 - 0.05) { const l = Math.min(w / 2 - x, 0.26 + ((i * 37) % 11) * 0.022); out.push(part(puff(l - 0.012, h, 0.16, 0.2), color, { at: [x + l / 2, h / 2 - 0.02, z], jitter: 0.012, seed: i + 1, surf: 'stone', paint: (_, c) => { c.multiplyScalar(0.86 + ((i * 13) % 7) * 0.04); } })); x += l; i++; } return out; };
export const barrel = (x: number, z: number, r = 0.25, h = 0.62, y = 0): Parts => [part(lathe([[0, 0], [r * 0.82, 0], [r * 0.97, h * 0.25], [r, h * 0.5], [r * 0.97, h * 0.75], [r * 0.82, h], [r * 0.76, h], [r * 0.76, h - 0.03], [0, h - 0.03]], 26), 0x8c5a38, { at: [x, y, z] }), ...[0.1, 0.32, 0.68, 0.9].map((k) => part(torus(r * (0.86 + 0.145 * Math.sin(k * 3.14)), 0.014, 6, 16), IRON, { at: [x, y + h * k, z], rot: [1.57, 0, 0], scale: [1, 1, 1.8] }))];
export const crate = (x: number, y: number, z: number, w: number, h: number, d: number, rot = 0, c = 0xb98a52): Parts => {
  const cs = Math.cos(rot), sn = Math.sin(rot), at = (a: number, b: number, e: number): P3 => [x + a * cs + e * sn, y + b, z - a * sn + e * cs], n = Math.max(3, Math.round(h / 0.13)), out: Parts = [part(box(w * 0.93, h * 0.93, d * 0.93), 0x4a3524, { at: at(0, 0, 0), rot: [0, rot, 0], surf: 'wood' })];
  for (let i = 0; i < n; i++) { const yy = -h / 2 + (h * (i + 0.5)) / n; for (const s of [-1, 1]) out.push(part(box(w, (h / n) * 0.84, 0.03), c, { at: at(0, yy, (s * d) / 2), rot: [0, rot, 0], surf: 'wood' }), part(box(0.03, (h / n) * 0.84, d), c, { at: at((s * w) / 2, yy, 0), rot: [0, rot, 0], surf: 'wood' })); }
  for (const a of [-1, 1]) for (const b of [-1, 1]) out.push(part(box(0.06, h + 0.02, 0.06), 0x9b6a3e, { at: at((a * w) / 2, 0, (b * d) / 2), rot: [0, rot, 0] }));
  out.push(...rep(4, (i) => part(box((w / 4) * 0.88, 0.028, d), c, { at: at(-w / 2 + (w * (i + 0.5)) / 4, h / 2, 0), rot: [0, rot, 0], surf: 'wood' }))); return out;
};
/** Wrought-iron lamp on a wall bracket. */
export const wallLamp = (x: number, y: number, z: number): Parts => [part(tube([[x, y - 0.1, z], [x, y + 0.08, z + 0.05], [x, y + 0.12, z + 0.18], [x, y + 0.07, z + 0.22]], 0.013, 16), IRON), part(cyl(0.035, 0.035, 0.02, 10), IRON, { at: [x, y - 0.1, z + 0.01], rot: [1.57, 0, 0] }), part(cyl(0.062, 0.042, 0.14, 3), GLASS, { at: [x, y - 0.04, z + 0.22] }), part(lathe([[0, 0.09], [0.02, 0.08], [0.085, 0.01], [0.08, 0], [0, 0]], 14, false), IRON, { at: [x, y + 0.025, z + 0.22] }), part(cyl(0.05, 0.03, 0.025, 8), IRON, { at: [x, y - 0.12, z + 0.22] })];
export const arch = (r: number, inner: number, depth: number) => { const s = new Shape(); s.absarc(0, 0, r, 0, Math.PI, false); s.absarc(0, 0, inner, Math.PI, 0, true); return slab(s, depth, 0.02); };
/** Rough stone wall laid block by block, with a broken top. */
export function rubble(w: number, d: number, top: (x: number) => number, color: number, seed: number, along: 'x' | 'z' = 'x'): Parts {
  const out: Parts = []; let y = 0, row = 0;
  while (y < 4) {
    const h = 0.2 + ((row * 31 + seed * 7) % 5) * 0.022; let x = -w / 2, i = 0, any = false;
    while (x < w / 2 - 0.04) {
      const l = Math.min(w / 2 - x, 0.3 + ((i * 29 + row * 17 + seed * 11) % 9) * 0.035), m = x + l / 2;
      if (y + h * 0.5 < top(m)) { any = true; const k = i + row * 13 + seed; out.push(part(puff(l - 0.015, h - 0.012, d, 0.2, 2), color, { at: along === 'x' ? [m, y + h / 2, 0] : [0, y + h / 2, m], rot: [0, along === 'x' ? 0 : 1.57, ((k * 7) % 5 - 2) * 0.006], jitter: 0.022, seed: k, surf: 'stone', paint: (_, c) => { c.multiplyScalar(0.82 + ((k * 19) % 9) * 0.045); } })); }
      x += l; i++;
    }
    if (!any) break; y += h; row++;
  }
  return out;
}
export const move = (p: Parts, x: number, y: number, z: number, ry = 0): Parts => { for (const g of p) { if (ry) g.rotateY(ry); g.translate(x, y, z); } return p; };
