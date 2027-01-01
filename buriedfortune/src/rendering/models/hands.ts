import * as THREE from 'three';
import { build, cyl, lathe, part, ribbon, sphere, torus, tube, warp } from '../geo';

/**
 * The player's gloved hands, seen close up while panning. They are modelled around the pan, in its coordinates: rim at
 * radius 1 and height 0.32, the player towards +z. Thumbs lie over the rim and the fingers support the wall from below.
 * A glove is one continuous skin of leather, drawn round bones that melt together where they meet.
 */
type P3 = [number, number, number];
interface Bone { a: THREE.Vector3; b: THREE.Vector3; ra: number; rb: number; /** How softly it joins the rest. */ k: number }
const V = (p: P3) => new THREE.Vector3(...p);

const GLOVE = 0xa8763f, STRAP = 0x5a3a25, THREAD = 0xe0c08a, RUBBED = new THREE.Color(0xcb9a60), GRIME = new THREE.Color(0x58391f), FOLD = new THREE.Color(0x6b4522);
/** Where the sleeve meets the right hand, and where that arm's elbow is: out to the side, so the wrist is nearly straight. */
export const WRIST: P3 = [1.695, -0.08, 0.45], ELBOW: P3 = [3.07, -0.75, 1.69];
export const SLEEVE = 2;

// Lengths follow a real hand of 19 cm on a pan of 14 cm radius: the palm is as long as the middle finger, and each
// finger bone is shorter than the one before it. The palm faces up and in, so the index finger lies highest and farthest away.
const THUMB: P3[] = [[1.665, 0.076, 0.316], [1.43, 0.29, 0.06], [1.16, 0.455, -0.05], [0.93, 0.4, -0.1]];
// Index to little finger: knuckle, two joints and tip, wrapped round the underside of the pan. The palm is flat and in
// line with the arm: every knuckle lies in the plane through the wrist spanned by the middle palm bone and ACROSS.
const FINGERS: { pts: P3[]; r: number }[] = [
  { r: 0.076, pts: [[1.248, 0.198, -0.104], [0.95, 0.15, -0.31], [0.8, 0.05, -0.4], [0.68, -0.03, -0.46]] },
  { r: 0.079, pts: [[1.153, 0.127, -0.027], [0.875, 0.06, -0.215], [0.7, -0.03, -0.315], [0.56, -0.09, -0.385]] },
  { r: 0.075, pts: [[1.104, 0.042, 0.085], [0.84, -0.02, -0.1], [0.68, -0.085, -0.2], [0.54, -0.11, -0.27]] },
  { r: 0.066, pts: [[1.078, -0.042, 0.204], [0.87, -0.09, 0.06], [0.75, -0.115, -0.02], [0.63, -0.12, -0.09]] },
];
/** Unit vector across the palm towards the little finger. The wrist is wider this way than it is thick. */
const ACROSS: P3 = [-0.62, -0.52, 0.59];

function bones(): Bone[] {
  const out: Bone[] = [], add = (a: P3, b: P3, ra: number, rb: number, k: number) => out.push({ a: V(a), b: V(b), ra, rb, k });
  const side = (t: number): P3 => [WRIST[0] + ACROSS[0] * t, WRIST[1] + ACROSS[1] * t, WRIST[2] + ACROSS[2] * t], deep = (p: P3): P3 => V(p).addScaledVector(ARM, 0.45).toArray() as P3;
  for (const t of [-0.075, 0.075]) add(side(t), deep(side(t)), 0.108, 0.13, 0.08);
  // Palm bones fan out from the wrist to the knuckles; the fingers go on in the same direction.
  FINGERS.forEach((f, i) => {
    const [m, p, d, t] = f.pts; add(side(-0.11 + i * 0.073), m, 0.1, f.r * 1.16, 0.07);
    add(m, p, f.r * 1.1, f.r * 0.99, 0.014); add(p, d, f.r * 1.01, f.r * 0.92, 0.012); add(d, t, f.r * 0.95, f.r * 0.84, 0.02);
  });
  // The ball of the thumb, its two free bones, and the pad on the little finger's side.
  const [c, m, i, t] = THUMB; add(side(-0.08), c, 0.11, 0.12, 0.08); add(c, m, 0.13, 0.098, 0.08); add(m, i, 0.095, 0.082, 0.03); add(i, t, 0.087, 0.07, 0.02);
  add(side(0.1), [1.276, -0.03, 0.304], 0.105, 0.09, 0.08);
  // The web between thumb and first finger.
  add([1.46, 0.2, 0.06], [1.24, 0.2, -0.08], 0.075, 0.06, 0.09);
  return out;
}

const pa = new THREE.Vector3(), ba = new THREE.Vector3();
function capsule(p: THREE.Vector3, s: Bone) { pa.subVectors(p, s.a); ba.subVectors(s.b, s.a); const h = Math.min(1, Math.max(0, pa.dot(ba) / ba.lengthSq())); return pa.addScaledVector(ba, -h).length() - (s.ra + (s.rb - s.ra) * h); }
const ARM = V(ELBOW).sub(V(WRIST)).normalize();
/** Where leather bunches up: across the thumb's two joints and behind it at the wrist. Positive on a ridge, negative in a fold. */
function bunch(p: THREE.Vector3) {
  let w = 0;
  for (const [at, dir, reach, amount] of CREASES) { const along = pa.subVectors(p, at).dot(dir), far = p.distanceTo(at); w += amount * Math.exp(-((along / reach) ** 2)) * Math.exp(-((far / (reach * 2.6)) ** 4)) * Math.sin(along * 72 + 2.2 * Math.sin(p.x * 11 + p.y * 9) + 1.3 * Math.sin(p.z * 17)); }
  return w;
}
/** Distance to the glove. Bones merge with a soft minimum, and the leather lies a little outside them. */
function leather(p: THREE.Vector3, list: Bone[]) {
  let d = 9; for (const s of list) { const e = capsule(p, s), k = s.k, h = Math.max(0, k - Math.abs(d - e)) / k; d = Math.min(d, e) - h * h * k * 0.25; }
  return d - 0.012 - 0.009 * bunch(p);
}
/** Come in towards `to` from outside until the glove is met. */
function touch(list: Bone[], to: THREE.Vector3, from: THREE.Vector3, lift: number) {
  const q = to.clone().addScaledVector(from, 0.42); for (let i = 0; i < 40; i++) { const d = leather(q, list) - lift; if (d < 0.0008) break; q.addScaledVector(from, -d * 0.8); } return q;
}
const CREASES: [THREE.Vector3, THREE.Vector3, number, number][] = [
  [V(THUMB[2]), V(THUMB[2]).sub(V(THUMB[1])).normalize(), 0.075, 0.8], [V(THUMB[1]), V(THUMB[1]).sub(V(THUMB[0])).normalize(), 0.09, 0.6], [V(WRIST).addScaledVector(ARM, -0.16), ARM, 0.13, 0.55],
];

/** Wrap a surface round a distance field (surface nets): one vertex in every cell the surface passes through. */
function wrap(f: (p: THREE.Vector3) => number, lo: THREE.Vector3, hi: THREE.Vector3, cell: number): THREE.BufferGeometry {
  const n = [0, 1, 2].map((i) => Math.ceil((hi.getComponent(i) - lo.getComponent(i)) / cell) + 1), [nx, ny, nz] = n, val = new Float32Array(nx * ny * nz), id = new Int32Array(nx * ny * nz).fill(-1), p = new THREE.Vector3(), pos: number[] = [], nor: number[] = [], idx: number[] = [], at = (i: number, j: number, k: number) => (k * ny + j) * nx + i;
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) val[at(i, j, k)] = f(p.set(lo.x + i * cell, lo.y + j * cell, lo.z + k * cell));
  const e = cell * 0.5, g = new THREE.Vector3();
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let m = 0, x = 0, y = 0, z = 0;
    for (let a = 0; a < 8; a++) for (let b = 0; b < 3; b++) { if (a & (1 << b)) continue; const c = a | (1 << b), u = val[at(i + (a & 1), j + ((a >> 1) & 1), k + (a >> 2))], v = val[at(i + (c & 1), j + ((c >> 1) & 1), k + (c >> 2))]; if (u < 0 === v < 0) continue; const t = u / (u - v); m++; x += (a & 1) + (b === 0 ? t : 0); y += ((a >> 1) & 1) + (b === 1 ? t : 0); z += (a >> 2) + (b === 2 ? t : 0); }
    if (!m) continue; id[at(i, j, k)] = pos.length / 3; p.set(lo.x + (i + x / m) * cell, lo.y + (j + y / m) * cell, lo.z + (k + z / m) * cell);
    const q = p.clone(), s = (dx: number, dy: number, dz: number) => f(p.set(q.x + dx, q.y + dy, q.z + dz)); g.set(s(e, 0, 0) - s(-e, 0, 0), s(0, e, 0) - s(0, -e, 0), s(0, 0, e) - s(0, 0, -e)).normalize(); q.addScaledVector(g, -f(p.copy(q)));
    pos.push(q.x, q.y, q.z); nor.push(g.x, g.y, g.z);
  }
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => (flip ? idx.push(a, c, b, a, d, c) : idx.push(a, b, c, a, c, d));
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const o = val[at(i, j, k)] < 0;
    if (o !== val[at(i + 1, j, k)] < 0) quad(id[at(i, j - 1, k - 1)], id[at(i, j, k - 1)], id[at(i, j, k)], id[at(i, j - 1, k)], !o);
    if (o !== val[at(i, j + 1, k)] < 0) quad(id[at(i - 1, j, k - 1)], id[at(i - 1, j, k)], id[at(i, j, k)], id[at(i, j, k - 1)], !o);
    if (o !== val[at(i, j, k + 1)] < 0) quad(id[at(i - 1, j - 1, k)], id[at(i, j - 1, k)], id[at(i, j, k)], id[at(i - 1, j, k)], !o);
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); geo.setIndex(idx); return geo;
}

let right: THREE.BufferGeometry | null = null;
function rightHand() {
  const list = bones(), joints = [...FINGERS.flatMap((f) => [V(f.pts[0]), V(f.pts[1])]), V(THUMB[1]), V(THUMB[2])], tips = [V(THUMB[3]), ...FINGERS.map((f) => V(f.pts[3]))];
  const g = wrap((p) => leather(p, list), new THREE.Vector3(0.38, -0.5, -0.62), new THREE.Vector3(2.26, 0.62, 0.98), 0.021);
  const body = part(g, GLOVE, { surf: 'leather', paint: (p, c) => {
    // Rubbed pale over the joints, dark with wear and river mud at the tips and in the folds.
    let rub = 0, dirt = 0; for (const q of joints) rub = Math.max(rub, 0.55 * Math.exp(-((p.distanceTo(q) / 0.12) ** 2))); for (const q of tips) dirt = Math.max(dirt, 0.6 * Math.exp(-((p.distanceTo(q) / 0.13) ** 2)));
    const blot = THREE.MathUtils.smoothstep(Math.sin(p.x * 15 + p.z * 5) + Math.sin(p.z * 19 - p.y * 12) + Math.sin(p.y * 17 + 2), 0.9, 2.4), fold = bunch(p);
    c.lerp(RUBBED, Math.min(0.7, rub + 0.3 * Math.max(0, fold))); c.lerp(GRIME, Math.max(dirt, 0.28 * blot)); c.lerp(FOLD, 0.6 * Math.max(0, -fold));
  } });
  const parts = [body], UP = new THREE.Vector3(0, 1, 0);
  /** A raised seam along the glove, sewn with separate stitches. */
  const seam = (path: P3[], from: THREE.Vector3) => {
    const curve = new THREE.CatmullRomCurve3(path.map(V)), n = Math.round(curve.getLength() / 0.034), on = (t: number, lift: number) => touch(list, curve.getPointAt(Math.min(1, t)), from, lift).toArray() as P3;
    parts.push(part(tube(Array.from({ length: n + 1 }, (_, i) => on(i / n, -0.005)), 0.0085, n * 2, false, 7), 0x8a5c2e, { surf: 'leather' }));
    for (let i = 0; i < n; i++) parts.push(part(tube([on((i + 0.2) / n, 0.002), on((i + 0.5) / n, 0.005), on((i + 0.8) / n, 0.002)], 0.005, 3, false, 5), THREAD, { surf: 'cloth' }));
  };
  // Three rows down the back of the hand, one along the thumb, and one round the web to the first finger.
  const back = new THREE.Vector3().crossVectors(V(FINGERS[1].pts[0]).sub(V(WRIST)), V(ACROSS)).normalize(); if (back.y > 0) back.negate();
  for (const i of [0, 1, 2]) { const m = V(FINGERS[i].pts[0]), w = V(WRIST).addScaledVector(V(ACROSS), -0.11 + i * 0.073); seam([0.04, 0.35, 0.66].map((t) => m.clone().lerp(w, t).toArray() as P3), back); }
  const over = new THREE.Vector3(0.1, 0.72, 0.68).normalize(); seam([[1.6, 0.16, 0.24], THUMB[1], THUMB[2], [0.97, 0.41, -0.09]], over);
  // A dark strap drawn tight round the wrist, with a brass stud.
  const mid = V(WRIST).addScaledVector(ARM, -0.045), a = new THREE.Vector3().crossVectors(ARM, UP).normalize(), b = new THREE.Vector3().crossVectors(a, ARM).normalize(), round = (t: number) => a.clone().multiplyScalar(Math.cos(t)).addScaledVector(b, Math.sin(t));
  parts.push(part(ribbon(Array.from({ length: 33 }, (_, i) => touch(list, mid, round(-Math.PI / 2 + (i / 32) * Math.PI * 2), 0.008).toArray() as P3), 0.075, 0.02, ARM.toArray() as P3, 96), STRAP, { surf: 'leather' }));
  const out = new THREE.Vector3(-0.1, 0.85, 0.5).normalize(), face = out.clone().addScaledVector(ARM, -out.dot(ARM)).normalize(), stud = new THREE.SphereGeometry(0.022, 16, 10).scale(1, 0.55, 1);
  stud.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, face)).translate(...(touch(list, mid, face, 0.02).toArray() as P3)); parts.push(part(stud, 0xe8c558, { surf: 'metal' }));
  return build(parts);
}
/** s = 1 for the right hand, -1 for the left. */
export function panHand(s: number): THREE.BufferGeometry {
  right ??= rightHand(); const g = right.clone(); if (s > 0) return g;
  // Mirror it, and turn every triangle round so that it still faces outwards.
  g.scale(-1, 1, 1); const n = g.attributes.normal as THREE.BufferAttribute; if (n.getX(0) === right.attributes.normal.getX(0)) for (let i = 0; i < n.count; i++) n.setX(i, -n.getX(i));
  for (const a of Object.values(g.attributes) as THREE.BufferAttribute[]) { const w = a.itemSize, d = a.array; for (let i = 0; i < a.count; i += 3) for (let k = 0; k < w; k++) { const x = d[(i + 1) * w + k]; d[(i + 1) * w + k] = d[(i + 2) * w + k]; d[(i + 2) * w + k] = x; } }
  return g;
}

/** Coat sleeve from the elbow at y 0 to the turned-back cuff at y 2. */
export function panSleeve(): THREE.BufferGeometry {
  const COAT = 0xcf9334, DARK = 0xa8701f, LINING = 0x7c5520, L = SLEEVE, seam = new THREE.Color(0x8f5f1c);
  const rumple = (p: THREE.Vector3) => { const a = Math.atan2(p.z, p.x), t = p.y / L, k = 0.02 * (1 - THREE.MathUtils.smoothstep(t, 0.76, 0.86)), w = Math.sin(p.y * 15 + Math.sin(a * 2 + 1) * 1.5) + 0.6 * Math.sin(p.y * 27 - a * 3 + Math.sin(p.y * 6) * 2) + 0.5 * Math.sin(a * 5 + p.y * 9), r = Math.hypot(p.x, p.z) || 1, e = 1 + (w * k) / r; p.x *= e; p.z *= e; };
  const arm = warp(new THREE.CylinderGeometry(0.245, 0.4, L - 0.3, 64, 90, true).translate(0, (L - 0.3) / 2, 0), rumple);
  const wave = (p: THREE.Vector3) => { const a = Math.atan2(p.z, p.x), e = 1 + 0.022 * Math.sin(a * 3 + p.y * 6) + 0.012 * Math.sin(a * 7 + 1); p.x *= e; p.z *= e; };
  const cuff = warp(lathe([[0.235, L - 0.36], [0.27, L - 0.375], [0.288, L - 0.34], [0.284, L - 0.18], [0.276, L - 0.03], [0.255, L], [0.226, L - 0.02], [0.212, L - 0.1], [0.205, L - 0.3]], 64), wave);
  const ring = (y: number, r: number) => Array.from({ length: 44 }, (_, i) => { const a = (i / 44) * Math.PI * 2, b = a + 0.085, q = (x: number): P3 => { const v = new THREE.Vector3(Math.cos(x) * r, y, Math.sin(x) * r); wave(v); return v.toArray() as P3; }; return part(tube([q(a), q((a + b) / 2), q(b)], 0.0045, 3, false, 5), 0xe9c88a, { surf: 'cloth' }); });
  const button = new THREE.Vector3(0, L - 0.19, 0.293);
  return build([
    part(arm, COAT, { surf: 'cloth', paint: (p, c) => { const a = Math.atan2(p.z, p.x); c.lerp(seam, 0.55 * Math.exp(-(((Math.abs(a) - 2.4) / 0.03) ** 2))); } }),
    part(cuff, DARK, { surf: 'cloth', paint: (p, c) => { if (Math.hypot(p.x, p.z) < 0.24 && p.y > L - 0.34) c.setHex(LINING).multiplyScalar(0.6); } }),
    ...ring(L - 0.05, 0.283), ...ring(L - 0.32, 0.292),
    part(cyl(0.034, 0.034, 0.014, 18), 0x4a2f1c, { at: button.toArray() as P3, rot: [Math.PI / 2, 0, 0], surf: 'gloss' }), part(torus(0.03, 0.006, 8, 16), 0x5f3d25, { at: [0, button.y, button.z + 0.008], surf: 'gloss' }),
    ...[-1, 1].map((s) => part(sphere(0.005), 0xe9c88a, { at: [s * 0.009, button.y, button.z + 0.009] })),
  ]);
}
