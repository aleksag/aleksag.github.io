import * as THREE from 'three';
import { mergeGeometries, toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { surfaces } from './Surfaces';

type V3 = [number, number, number];
/** What a part is made of. The number is what the shader sees. */
export const SURFACES = { plain: 0, wood: 1, stone: 2, roof: 3, brick: 4, siding: 5, plaster: 6, glass: 7, metal: 8, leaf: 9, paint: 10, lamp: 11, cloth: 12, leather: 13, skin: 14, straw: 15, gloss: 16, rubber: 17 } as const;
export type Surface = keyof typeof SURFACES;
export interface PartOptions { at?: V3; rot?: V3; scale?: V3 | number; sway?: number; jitter?: number; seed?: number; surf?: Surface; paint?: (p: THREE.Vector3, c: THREE.Color) => void }

/** The palette: each colour in the models stands for one material. Anything unlisted is plain cloth or skin. */
const PALETTE = new Map<number, Surface>(Object.entries({
  wood: [0x7a5233, 0x5d3d28, 0xa8703f, 0x946741, 0x6a452c, 0x9b6a3e, 0x8c5a38, 0xb98a52, 0xa57545, 0x9a7148, 0x86603c, 0x7d4f2c, 0x7b6a5a, 0x6b5c4e, 0x9a7850, 0xe8e2d3, 0x3d5a4a, 0x4a2c22, 0x5b3626, 0x6b3f2a, 0x3f7391, 0x8b3426],
  stone: [0x9b958a, 0xc9c0ab, 0xe0d7c0, 0xd2c8b0, 0xa9a294, 0x938d84, 0xa8a197, 0xd6b98a, 0xcfc4ab, 0xe0d6bf, 0xf4ecd8, 0xd6cbb2, 0x8c867e, 0x7c7974, 0x9a9084, 0x8a8078],
  roof: [0xb4553a, 0x5d3f38, 0x54784f, 0xb9512f, 0x9d5437, 0x5e6770, 0x56616b, 0x5b4a42],
  brick: [0xb77b4b, 0x9b4a3f, 0x94604a, 0xa86a4c], siding: [0xa8402f, 0x4e8a86, 0x3b6d6b, 0x737e83], plaster: [0xcdb489, 0xe6d2a8, 0xf0dcb4, 0xd9c7a5, 0xe4d5b7],
  glass: [0xbfe3e4, 0x4c6675], lamp: [0xffdf94, 0xffe6a0, 0xfff0b8], paint: [0x4f8a8b, 0x3f6f70, 0xf0e2c4, 0xf3e5c8],
  metal: [0x35403f, 0x3c4446, 0x565f63, 0x33393b, 0x7d8589, 0x3a3f42, 0x7f8c93, 0xf0b93a, 0xf0c24a, 0x59646a, 0x3b4246, 0xd9d2c2, 0x5f9b8f, 0xe8c558],
}).flatMap(([k, list]) => list.map((c) => [c, k as Surface] as const)));

/** One coloured piece of a model. Merge several with `build` to get a single draw call. */
export function part(geo: THREE.BufferGeometry, color: number, o: PartOptions = {}): THREE.BufferGeometry {
  let g = geo.index ? geo.toNonIndexed() : geo.clone();
  const sc: V3 = o.scale === undefined ? [1, 1, 1] : typeof o.scale === 'number' ? [o.scale, o.scale, o.scale] : o.scale;
  g.computeBoundingBox();
  const size = g.boundingBox!.getSize(new THREE.Vector3());
  if (o.jitter) {
    // Smooth lumps in proportion to the part, so nothing looks machine-made.
    const p = g.attributes.position as THREE.BufferAttribute, s = (o.seed ?? 1) * 1.7, f = 5 / Math.max(size.x, size.y, size.z);
    const w = (a: number, b: number, c: number) => (Math.sin(a * f + s + 2 * Math.sin(b * f * 0.8 + s * 2)) + 0.6 * Math.sin(b * f * 1.9 + c * f * 1.3 + s * 3)) * o.jitter! * 0.75;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); p.setXYZ(i, x + w(y, z, x), y + w(z, x, y), z + w(x, y, z)); }
    g.computeVertexNormals(); g = toCreasedNormals(g, 0.9);
  }
  const surf = o.surf ?? PALETTE.get(color) ?? 'plain', painted = new THREE.Color(), spot = new THREE.Vector3(), n = g.attributes.position.count, c = new THREE.Color(color);
  // Coordinates in metres on the part itself, with wood grain always along its longest side.
  const lp = g.attributes.position, local = new Float32Array(n * 3), ext = [size.x * sc[0], size.y * sc[1], size.z * sc[2]];
  const long = surf !== 'wood' ? 1 : ext[0] > ext[1] && ext[0] > ext[2] ? 0 : ext[2] > ext[1] ? 2 : 1, order = long === 0 ? [1, 0, 2] : long === 2 ? [0, 2, 1] : [0, 1, 2];
  const off = ((o.at?.[0] ?? 0) * 1.37 + (o.at?.[2] ?? 0) * 2.11) % 7;
  for (let i = 0; i < n; i++) { const q = [lp.getX(i) * sc[0], lp.getY(i) * sc[1], lp.getZ(i) * sc[2]]; for (let k = 0; k < 3; k++) local[i * 3 + k] = q[order[k]] + (surf === 'wood' ? off : 0); }
  const raw = o.paint ? (lp.array as Float32Array).slice() : null;
  g.applyMatrix4(new THREE.Matrix4().compose(
    new THREE.Vector3(...(o.at ?? [0, 0, 0])), new THREE.Quaternion().setFromEuler(new THREE.Euler(...(o.rot ?? [0, 0, 0]))), new THREE.Vector3(...sc)));
  g.normalizeNormals();
  const col = new Float32Array(n * 3), extra = new Float32Array(n * 2), tint = g.attributes.color;
  for (let i = 0; i < n; i++) { const k = tint ? tint.getX(i) : 1; painted.copy(c); if (raw) o.paint!(spot.fromArray(raw, i * 3), painted); col[i * 3] = painted.r * k; col[i * 3 + 1] = painted.g * k; col[i * 3 + 2] = painted.b * k; extra[i * 2] = o.sway ?? 0; extra[i * 2 + 1] = SURFACES[surf]; }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', g.attributes.position);
  out.setAttribute('normal', g.attributes.normal);
  out.setAttribute('color', new THREE.BufferAttribute(col, 3));
  out.setAttribute('aLocal', new THREE.BufferAttribute(local, 3));
  out.setAttribute('aExtra', new THREE.BufferAttribute(extra, 2));
  return out;
}
export const build = (parts: THREE.BufferGeometry[]) => mergeGeometries(parts)!;

/** Edges are always slightly rounded: that thin highlight is most of what makes a model look solid. */
export const box = (w: number, h: number, d: number): THREE.BufferGeometry => new RoundedBoxGeometry(w, h, d, 1, Math.min(0.03, Math.min(w, h, d) * 0.22));
// Three or four sides are deliberate shapes; anything rounder gets a smooth outline.
const round = (s: number) => (s <= 4 ? s : Math.max(14, s * 2));
export const cyl = (rt: number, rb: number, h: number, s = 8) => new THREE.CylinderGeometry(rt, rb, h, Math.max(rt, rb) < 0.03 && s > 4 ? 10 : round(s));
export const cone = (r: number, h: number, s = 7) => new THREE.ConeGeometry(r, h, round(s));
export const ico = (r: number, d = 0) => new THREE.IcosahedronGeometry(r, d ? d + 1 : 0);
export const sphere = (r: number, w = 10, h = 8) => (r < 0.022 ? new THREE.SphereGeometry(r, 9, 6) : r < 0.06 ? new THREE.SphereGeometry(r, 14, 10) : new THREE.SphereGeometry(r, Math.max(14, w * 2), Math.max(10, h * 2)));
export const torus = (r: number, t: number, a = 6, b = 14, arc = Math.PI * 2) => new THREE.TorusGeometry(r, t, t < 0.01 ? 5 : Math.max(8, a), b * 2, arc);

export const rnd = (seed: number) => { let s = Math.floor(Math.abs(seed) * 9301 + 49297) % 233280; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };
/** A weathered boulder: a sphere cleaved by random planes, then roughened. */
export function boulder(r: number, seed = 1, detail = 4): THREE.BufferGeometry {
  const g = new THREE.IcosahedronGeometry(1, detail), p = g.attributes.position, R = rnd(seed), v = new THREE.Vector3();
  const cuts = Array.from({ length: 13 }, () => ({ n: new THREE.Vector3(R() - 0.5, R() - 0.5, R() - 0.5).normalize(), d: 0.62 + R() * 0.24 })), o = R() * 20;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    for (const c of cuts) { const over = v.dot(c.n) - c.d; if (over > 0) v.addScaledVector(c.n, -over * 0.93); }
    v.multiplyScalar(r * (1.12 + 0.035 * Math.sin(v.x * 7 + o + Math.sin(v.y * 6)) + 0.025 * Math.sin(v.z * 13 + v.y * 11 + o)));
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return toCreasedNormals(g, 0.55);
}
/** An arching palm frond: a rib with paired, drooping leaflets. */
export function frond(angle: number, length: number, rise: number, drop: number, width: number): THREE.BufferGeometry {
  const pos: number[] = [], col: number[] = [], n = 30, ca = Math.cos(angle), sa = Math.sin(angle);
  const at = (t: number, side: number, sag: number): [number, number, number] => { const r = length * t; return [ca * r - sa * side, rise * Math.sin(t * 2.4) - drop * t * t - sag, sa * r + ca * side]; };
  for (let i = 1; i < n; i++) for (const s of [-1, 1]) {
    const t = i / n, w = width * Math.sin(Math.PI * Math.min(1, t * 0.85 + 0.15)), a = at(t, 0, 0), b = at(t + 0.034, 0, 0), c = at(Math.min(1.08, t + 0.13), s * w, w * 0.55);
    pos.push(...a, ...b, ...c); const k = 0.75 + 0.35 * ((i * 7 + s) % 5) / 5; col.push(k * 0.8, k * 0.8, k * 0.8, k, k, k, k * 1.1, k * 1.1, k * 1.1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => [ca * 0.3, 1, sa * 0.3 + 0.3][i % 3]), 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return g;
}
/** Bare branches that keep forking until they are twigs. */
export function branches(height: number, thickness: number, depth: number, seed: number): { a: THREE.Vector3; b: THREE.Vector3; r0: number; r1: number }[] {
  const R = rnd(seed), out: { a: THREE.Vector3; b: THREE.Vector3; r0: number; r1: number }[] = [];
  const grow = (a: THREE.Vector3, dir: THREE.Vector3, len: number, r: number, d: number) => {
    const steps = 3; let p = a; const v = dir.clone();
    for (let i = 0; i < steps; i++) { v.x += (R() - 0.5) * 0.5; v.z += (R() - 0.5) * 0.4; v.y += 0.06; v.normalize(); const q = p.clone().addScaledVector(v, len / steps), r0 = r * (1 - (i / steps) * 0.4), r1 = r * (1 - ((i + 1) / steps) * 0.4); out.push({ a: p, b: q, r0, r1 }); p = q;
      if (d > 0 && i > 0) grow(q, v.clone().add(new THREE.Vector3((R() - 0.5) * 2.2, R() * 0.5, (R() - 0.5) * 1.6)).normalize(), len * (0.5 + R() * 0.25), r1 * 0.62, d - 1); }
    if (d > 0) grow(p, v.clone().add(new THREE.Vector3((R() - 0.5) * 1.4, 0.2, (R() - 0.5))).normalize(), len * 0.66, r * 0.55, d - 1);
  };
  grow(new THREE.Vector3(0, -0.05, 0), new THREE.Vector3(0, 1, 0), height, thickness, depth);
  return out;
}
/** A tapered stick between two points. */
export function limb(a: THREE.Vector3, b: THREE.Vector3, r0: number, r1: number, color: number, o: PartOptions = {}) {
  const d = new THREE.Vector3().subVectors(b, a), e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()));
  return part(new THREE.CylinderGeometry(r1, r0, d.length() * 1.06, r0 > 0.05 ? 12 : 5), color, { at: [(a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2], rot: [e.x, e.y, e.z], surf: 'wood', ...o });
}
/** Loose leaves over a set of rounded clumps, shaded as one soft mass like model-railway foliage. */
export function leaves(clumps: { at: V3; r: V3 }[], count: number, size: number, seed = 1): THREE.BufferGeometry {
  const R = rnd(seed), pos: number[] = [], nor: number[] = [], col: number[] = [], area = clumps.map((c) => c.r[0] * c.r[1]), total = area.reduce((a, b) => a + b, 0);
  const d = new THREE.Vector3(), n = new THREE.Vector3(), t = new THREE.Vector3(), b = new THREE.Vector3();
  clumps.forEach((c, ci) => {
    for (let i = 0; i < (count * area[ci]) / total; i++) {
      const y = 1 - 2 * R(), a = R() * 6.283, q = Math.sqrt(1 - y * y), lump = 0.93 + 0.13 * Math.sin(a * 5 + ci) * Math.sin(y * 7 + ci * 2);
      d.set(Math.cos(a) * q, y, Math.sin(a) * q); const k = lump + (R() - 0.35) * 0.16, s = size * (0.6 + R() * 0.7);
      const x0 = c.at[0] + d.x * c.r[0] * k, y0 = c.at[1] + d.y * c.r[1] * k, z0 = c.at[2] + d.z * c.r[2] * k;
      n.copy(d).add(t.set(R() - 0.5, R() - 0.5, R() - 0.5).multiplyScalar(1.5)).normalize(); t.set(R() - 0.5, R() - 0.5, R() - 0.5).cross(n).normalize(); b.crossVectors(n, t);
      const P = (u: number, w: number) => pos.push(x0 + t.x * u * s + b.x * w * s, y0 + t.y * u * s + b.y * w * s, z0 + t.z * u * s + b.z * w * s);
      P(-0.5, 0); P(0, -0.27); P(0.5, 0); P(-0.5, 0); P(0.5, 0); P(0, 0.27);
      const shade = (0.62 + 0.3 * (d.y * 0.5 + 0.5) + 0.22 * R()) * (0.75 + (k - 0.75) * 0.9);
      for (let j = 0; j < 6; j++) { nor.push(d.x, d.y + 0.25, d.z); col.push(shade, shade, shade); }
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return g;
}
/** Bent tube through a few points: straps, cables, handles, ropes, seams. */
export const tube = (pts: V3[], r: number, steps = 0, closed = false, sides = 7) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), closed, 'centripetal'), steps || Math.max(6, pts.length * 5), r, sides, closed);
/** A tapering lock, for hair, tufts and claws. */
export function lock(pts: V3[], r: number, flat = 0.7): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), n = 10, k = 7, g = new THREE.TubeGeometry(curve, n, r, k), p = g.attributes.position, c = new THREE.Vector3(), q = new THREE.Vector3();
  for (let i = 0; i <= n; i++) { curve.getPointAt(i / n, c); const t = i / n, s = Math.sqrt(1 - t) * Math.min(1, 0.55 + t * 2.5); for (let j = 0; j <= k; j++) { const a = i * (k + 1) + j; q.fromBufferAttribute(p, a).sub(c).multiplyScalar(s).add(c); p.setXYZ(a, q.x, q.y, c.z + (q.z - c.z) * (flat + (1 - flat) * t)); } }
  g.computeVertexNormals(); return g;
}
/** A flat ribbon along a path, for belts, straps and scarf tails. Its width runs along `side`. */
export function ribbon(pts: V3[], width: number, thick: number, side: V3 = [1, 0, 0], steps = 24): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'centripetal'), S = new THREE.Vector3(...side).normalize(), pos: number[] = [], idx: number[] = [], t = new THREE.Vector3(), n = new THREE.Vector3(), w = new THREE.Vector3();
  const ring = [[-1, -0.6], [-0.86, -1], [0.86, -1], [1, -0.6], [1, 0.6], [0.86, 1], [-0.86, 1], [-1, 0.6]];
  for (let i = 0; i <= steps; i++) {
    const p = curve.getPointAt(i / steps); curve.getTangentAt(i / steps, t); n.crossVectors(S, t).normalize(); w.crossVectors(t, n).normalize();
    for (const [a, b] of ring) pos.push(p.x + (w.x * a * width + n.x * b * thick) / 2, p.y + (w.y * a * width + n.y * b * thick) / 2, p.z + (w.z * a * width + n.z * b * thick) / 2);
    if (i) for (let k = 0; k < 8; k++) { const a = (i - 1) * 8 + k, b = (i - 1) * 8 + (k + 1) % 8; idx.push(a, b, a + 8, b, b + 8, a + 8); }
  }
  for (let k = 1; k < 7; k++) { idx.push(0, k + 1, k); const e = steps * 8; idx.push(e, e + k, e + k + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Array((pos.length / 3) * 2).fill(0), 2)); g.setIndex(idx);
  g.computeVertexNormals(); return toCreasedNormals(g, 0.8);
}
/** Shape turned on a lathe from [radius, height] pairs, optionally smoothed into a curve. */
export function lathe(profile: [number, number][], sides = 28, smooth = true, arc = Math.PI * 2): THREE.BufferGeometry {
  // Accept profiles drawn in either direction: the outside always has to face out.
  if (profile.reduce((a, [x, y], i) => { const [u, v] = profile[(i + 1) % profile.length]; return a + x * v - u * y; }, 0) < 0) profile = [...profile].reverse();
  let p = profile.map(([x, y]) => new THREE.Vector2(x, y));
  if (smooth) p = new THREE.SplineCurve(p).getPoints(profile.length * 5).map((q) => new THREE.Vector2(Math.max(0, q.x), q.y));
  return new THREE.LatheGeometry(p, sides, 0, arc);
}
/** Flat outline given thickness and a soft edge, centred on z. */
export function slab(outline: [number, number][] | THREE.Shape, depth: number, bevel = 0.01, segments = 2): THREE.BufferGeometry {
  const s = outline instanceof THREE.Shape ? outline : new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y))), b = Math.min(bevel, depth * 0.45);
  return toCreasedNormals(new THREE.ExtrudeGeometry(s, { depth: depth - b * 2, bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: segments, curveSegments: 14 }).translate(0, 0, -depth / 2 + b), 0.7);
}
/** Toothed wheel. */
export function gear(r: number, teeth: number, depth: number, hole = 0.4): THREE.BufferGeometry {
  const s = new THREE.Shape(), n = teeth * 4;
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, k = i % 4 < 2 ? r : r * 0.8, f = i % 4 === 0 ? 0.05 : i % 4 === 1 ? -0.05 : 0; const x = Math.cos(a + f) * k, y = Math.sin(a + f) * k; if (i) s.lineTo(x, y); else s.moveTo(x, y); }
  s.closePath(); if (hole) { const h = new THREE.Path(); h.absarc(0, 0, r * hole, 0, Math.PI * 2, true); s.holes.push(h); }
  return slab(s, depth, depth * 0.15, 1);
}
/** Push the vertices of a shape around. */
export function warp(g: THREE.BufferGeometry, f: (p: THREE.Vector3) => void): THREE.BufferGeometry {
  const p = g.attributes.position, q = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { q.fromBufferAttribute(p, i); f(q); p.setXYZ(i, q.x, q.y, q.z); }
  g.computeVertexNormals(); return g;
}
/** Soft pillow-like block, for bags, cushions and sacks. */
export const puff = (w: number, h: number, d: number, round = 0.35, seg = 3) => new RoundedBoxGeometry(w, h, d, seg, Math.min(w, h, d) * round);

/** Triangular prism, ridge along z. */
export const prism = (w: number, h: number, d: number) => {
  const s = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, h)]);
  return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2);
};

export const shared = { time: { value: 0 }, wind: { value: 1 }, lamp: { value: 0.35 } };

/** GLSL for plant sway; `amount` is the attribute expression that says how far a vertex moves. */
export const swayVertex = (amount: string) => `#include <begin_vertex>
  #ifdef USE_INSTANCING
    vec2 swP = vec2(instanceMatrix[3].x, instanceMatrix[3].z);
  #else
    vec2 swP = vec2(modelMatrix[3].x, modelMatrix[3].z);
  #endif
  float sw = sin(uTime * 1.3 + swP.x * 0.35 + transformed.y * 0.5) + 0.5 * sin(uTime * 2.9 + swP.x * 0.9 + swP.y);
  transformed.x += sw * ${amount} * uWind; transformed.y += sw * ${amount} * 0.15;`;

/** The one material nearly every solid object uses: vertex colours, wind, and a surface chosen per part. */
export function makePropMaterial(): THREE.MeshStandardMaterial {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: THREE.DoubleSide, shadowSide: THREE.BackSide });
  m.onBeforeCompile = (s) => {
    s.uniforms.uTime = shared.time; s.uniforms.uWind = shared.wind; s.uniforms.uLamp = shared.lamp; Object.assign(s.uniforms, surfaces);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec2 aExtra; attribute vec3 aLocal; varying vec3 vL; varying float vSurf; uniform float uTime; uniform float uWind;')
      .replace('#include <begin_vertex>', swayVertex('aExtra.x') + ' vL = aLocal; vSurf = aExtra.y;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vL; varying float vSurf; uniform sampler2D uRelief, uDetail; uniform float uLamp;
        float bumpH = 0., bumpK = 0., surfRough = .85, surfMetal = 0., surfGlow = 0.;
        // Bricks, shingles: x = joint (0..1), y = random per piece.
        vec2 course(vec2 p, vec2 size){ p /= size; float row = floor(p.y); p.x += .5 * mod(row, 2.); vec2 f = fract(p), g = floor(p); vec2 e = min(f, 1. - f) * size;
          return vec2(smoothstep(.004, .02, min(e.x, e.y)), fract(sin(dot(g, vec2(12.98, 78.23))) * 437.58)); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 fn = abs(normalize(cross(dFdx(vL), dFdy(vL)) + 1e-7));
        vec2 q = fn.y > .8 ? vL.xz : fn.x > fn.z ? vL.zy : vL.xy;
        // Derivatives are taken once, out here. Lookups with explicit gradients let the GPU run only the branch it needs;
        // with automatic ones it has to evaluate every surface for every pixel.
        vec2 qx = dFdx(q), qy = dFdy(q), fq = abs(qx) + abs(qy);
        #define AT(t, k) textureGrad(t, q * (k), qx * (k), qy * (k))
        #define XY(t, a, b) textureGrad(t, q * vec2(a, b), qx * vec2(a, b), qy * vec2(a, b))
        vec4 fine = vec4(.5), soft = AT(uRelief, .16);
        int S = int(vSurf + .5); if (S != 9) fine = AT(uDetail, .55); vec3 C = diffuseColor.rgb;
        if (S == 9) { surfRough = .75; C *= .9 + .35 * soft.a; }
        else if (S == 1) { // wood: long streaks along the grain
          float g1 = XY(uRelief, 1.6, .09).a, g2 = XY(uRelief, 6., .25).a;
          C *= .52 + .62 * g1 + .4 * smoothstep(.3, .65, g2); bumpH = g1 * .5 + g2; bumpK = .010; surfRough = .72; }
        else if (S == 2) { float grit = AT(uRelief, 1.3).a * .6 + AT(uRelief, 4.7).a * .4; C *= .5 + .42 * soft.a + .55 * grit; C = mix(C, C * vec3(.72, .78, .6), smoothstep(.55, .75, soft.a) * .45); bumpH = grit; bumpK = .05; surfRough = .92; }
        else if (S == 3) { vec2 rq = fn.x > fn.y && fn.x > fn.z ? vL.zy : fn.z > .8 ? vL.xy : vec2(vL.z, vL.y * 1.25 + vL.x * .0); if (fn.y > .97) rq = vL.zx;
          vec2 k = course(rq, vec2(.26, .19)); float lap = fract(rq.y / .19); C *= (.62 + .45 * k.y) * (.55 + .45 * k.x) * (.8 + .3 * fine.r) * mix(.78, 1.08, 1. - lap); bumpH = (1. - lap) * .8 + k.x * .4; bumpK = .03; surfRough = .8; }
        else if (S == 4) { vec2 k = course(q, vec2(.27, .1)); C = mix(vec3(.56, .52, .46) * (.7 + .4 * fine.r), C * (.62 + .62 * k.y), k.x) * (.72 + .5 * soft.a); bumpH = k.x + fine.r * .4; bumpK = .014; surfRough = .9; }
        else if (S == 5) { float b = fract(q.y / .17); C *= mix(.5, 1., smoothstep(0., .1, b)) * (.72 + .5 * XY(uRelief, .12, 1.5).a); C = mix(C, vec3(.45, .4, .34), smoothstep(.62, .78, fine.r * .5 + soft.a * .5) * .5); bumpH = b; bumpK = .02; surfRough = .7; }
        else if (S == 6) { C *= .72 + .3 * soft.a + .2 * fine.r; C *= mix(.7, 1., smoothstep(-1.2, -.5, vL.y)); bumpH = fine.r; bumpK = .02; surfRough = .95; }
        else if (S == 7) { surfRough = .08; surfMetal = .1; C *= .35; }
        else if (S == 8) { C *= .75 + .4 * soft.a; surfRough = .38 + .3 * fine.r; surfMetal = .75; }
        else if (S == 10) { float grime = smoothstep(.5, .72, soft.a * .6 + fine.r * .4); C = mix(C, vec3(.33, .25, .17), grime * .55); surfRough = mix(.34, .9, grime); }
        else if (S == 11) { surfRough = .2; surfGlow = uLamp; C *= .8; }
        else if (S == 12) { // cloth: over-under weave, fading out before it can shimmer
          vec2 w = q * 125.; float far = 1. - smoothstep(.25, .8, max(fq.x, fq.y) * 125.), weave = .5 + .5 * sin(w.x * 6.283) * sin(w.y * 6.283); float wear = AT(uRelief, 1.1).a;
          C *= .74 + .34 * wear + (weave - .5) * .12 * far; bumpH = AT(uRelief, 1.7).a * 1.6 + weave * .035 * far; bumpK = .012; surfRough = .94; }
        else if (S == 13) { float pore = AT(uRelief, 5.).a, wear = AT(uRelief, .9).a; C *= .66 + .5 * wear + .18 * pore; bumpH = pore; bumpK = .010; surfRough = .5 + .3 * wear; }
        else if (S == 14) { C *= .95 + .1 * soft.a; surfRough = .55; surfGlow = .07; }
        else if (S == 15) { float a = textureGrad(uRelief, q.yx * vec2(.35, 7.), qx.yx * vec2(.35, 7.), qy.yx * vec2(.35, 7.)).a, b = textureGrad(uRelief, q.yx * vec2(.8, 17.) + .3, qx.yx * vec2(.8, 17.), qy.yx * vec2(.8, 17.)).a; C *= .5 + .55 * a + .5 * smoothstep(.3, .7, b); bumpH = a + b; bumpK = .02; surfRough = .9; }
        else if (S == 16) { surfRough = .12; }
        else if (S == 17) { C *= .8 + .5 * AT(uRelief, 1.4).a; surfRough = .82; }
        else { C *= .8 + .25 * soft.a + .12 * fine.r; bumpH = AT(uRelief, 5.).a; bumpK = .004; surfRough = .88; }
        diffuseColor.rgb = C;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = surfRough;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = surfMetal;')
      .replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '(vSurf > 8.5 && vSurf < 9.5) || gl_FrontFacing ? 1.0 : - 1.0'))
      .replace('#include <normal_fragment_maps>', `
        if (bumpK > 0.) { vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition); float hx = clamp(dFdx(bumpH), -.5, .5) * bumpK, hy = clamp(dFdy(bumpH), -.5, .5) * bumpK;
          vec3 r1 = cross(dpy, normal), r2 = cross(normal, dpx); float det = dot(dpx, r1); normal = normalize(abs(det) * normal - sign(det) * (hx * r1 + hy * r2) + 1e-9 * normal); }`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb * (surfGlow + (vSurf > 8.5 && vSurf < 9.5 ? .05 : 0.));');
  };
  return m;
}
export const propMaterial = makePropMaterial();

export function mesh(geo: THREE.BufferGeometry, cast = true): THREE.Mesh {
  const m = new THREE.Mesh(geo, propMaterial);
  m.castShadow = cast; m.receiveShadow = true;
  return m;
}

const UP = new THREE.Vector3(0, 1, 0), tmp = new THREE.Vector3();
const bx = new THREE.Vector3(), by = new THREE.Vector3(), bz = new THREE.Vector3(), bm = new THREE.Matrix4();
/** Point an object's y axis along `up` and turn its z axis as far towards `front` as that allows. */
export function orient(o: THREE.Object3D, up: THREE.Vector3, front: THREE.Vector3) {
  by.copy(up).normalize(); bx.crossVectors(by, front);
  if (bx.lengthSq() < 1e-6) bx.set(1, 0, 0);
  bx.normalize(); bz.crossVectors(bx, by); o.quaternion.setFromRotationMatrix(bm.makeBasis(bx, by, bz));
}
/** Like `stretch`, with control over which way the mesh faces. The mesh runs from y 0 at `a` to y 1 at `b`. */
export function span(o: THREE.Object3D, a: THREE.Vector3, b: THREE.Vector3, front: THREE.Vector3, length = 1) {
  tmp.subVectors(b, a); o.position.copy(a); o.scale.set(1, tmp.length() / length, 1); orient(o, tmp, front);
}
/** Middle joint of a two-part limb. It stretches a little when the reach is too long. */
export function joint(a: THREE.Vector3, b: THREE.Vector3, len: number, bend: THREE.Vector3, out: THREE.Vector3) {
  tmp.subVectors(b, a); const d = tmp.length(), h = Math.sqrt(Math.max(0, len * len - (d * d) / 4)); tmp.normalize();
  out.copy(bend).addScaledVector(tmp, -bend.dot(tmp)).normalize().multiplyScalar(h).add(a).addScaledVector(tmp, d / 2); return out;
}
/** Place a unit-height, y-aligned mesh so that it spans a to b. */
export function stretch(o: THREE.Object3D, a: THREE.Vector3, b: THREE.Vector3) {
  tmp.subVectors(b, a);
  const len = tmp.length();
  o.position.copy(a).addScaledVector(tmp, 0.5);
  o.quaternion.setFromUnitVectors(UP, tmp.normalize());
  o.scale.set(1, len, 1);
}
