import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { AccessoryId, DetectorDef, DiggerDef, PanDef } from '../../core/types';
import { boulder, box, build, cone, cyl, lathe, mesh, part, puff, ribbon, slab, sphere, torus, tube, warp } from '../geo';

type P3 = [number, number, number];
const DARK = 0x33383b, BLACK = 0x23272a, STEEL = 0xaeb7bb, RIVET = 0xc6cdd0, WOOD = 0x9b6a3e, BRASS = 0xe8c558, HIDE = 0x5a3a25;
const bolt = (at: P3, r = 0.012, rot: P3 = [0, 0, 0]) => part(cyl(r, r, r * 0.9, 3 * 2), RIVET, { at, rot, surf: 'metal' });

/** Search head, lying flat with its middle at the origin. */
export function buildCoil(d: DetectorDef) {
  const group = new THREE.Group(), r = 0.2 + d.tier * 0.032, c = d.color;
  const parts = d.groundScan ? [
    part(puff(0.76, 0.075, 0.4, 0.45), c, { surf: 'paint' }), part(puff(0.8, 0.03, 0.44, 0.45), DARK, { at: [0, -0.025, 0], surf: 'rubber' }), part(puff(0.52, 0.03, 0.27, 0.45), 0x3c8fa0, { at: [0, 0.034, 0], surf: 'glass' }),
    ...[-0.19, -0.095, 0, 0.095, 0.19].map((x) => part(box(0.014, 0.034, 0.23), 0x9fe0e4, { at: [x, 0.036, 0], surf: 'plain' })), ...[-1, 1].flatMap((x) => [-1, 1].map((z) => bolt([x * 0.32, 0.04, z * 0.14]))), ...[-1, 1].map((x) => part(cyl(0.045, 0.045, 0.05, 10), BLACK, { at: [x * 0.36, -0.01, 0.17], rot: [1.57, 0, 0], surf: 'rubber' })),
  ] : [
    part(torus(r, 0.034, 10, 26), c, { rot: [1.57, 0, 0], surf: 'paint' }), part(torus(r, 0.03, 8, 26), BLACK, { at: [0, -0.016, 0], rot: [1.57, 0, 0], scale: [1.03, 1.03, 0.75], surf: 'rubber' }), part(torus(r * 0.55, 0.02, 8, 22), DARK, { rot: [1.57, 0, 0], surf: 'rubber' }),
    // Moulded web: ribs, a spine, and a skid plate that has seen some gravel.
    ...Array.from({ length: d.tier > 3 ? 8 : 6 }, (_, i) => { const n = d.tier > 3 ? 8 : 6, a = (i / n) * 6.283; return part(box(r * 0.95, 0.018, 0.026), i % (n / 2) ? DARK : c, { at: [Math.cos(a) * r * 0.5, 0, Math.sin(a) * r * 0.5], rot: [0, -a, 0], surf: 'paint' }); }),
    part(cyl(r * 0.24, r * 0.27, 0.035, 12), DARK, { surf: 'rubber' }), ...Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * 6.283 + 0.3; return part(sphere(0.0075), RIVET, { at: [Math.cos(a) * r, 0.034, Math.sin(a) * r], surf: 'metal' }); }),
  ];
  parts.push(...[-1, 1].map((s) => part(slab([[-0.034, 0], [0.034, 0], [0.022, 0.09], [-0.022, 0.09]], 0.014, 0.004), c, { at: [0, 0.02, s * 0.034], surf: 'paint' })), part(cyl(0.013, 0.013, 0.1, 8), RIVET, { at: [0, 0.088, 0], rot: [1.57, 0, 0], surf: 'metal' }),
    part(tube([[0, 0.12, 0], [0.05, 0.1, 0.03], [0.075, 0.05, 0.05], [0.06, 0.015, 0.03]], 0.009, 16), BLACK, { surf: 'rubber' }), part(cyl(0.017, 0.02, 0.03, 8), BLACK, { at: [0.06, 0.02, 0.03], surf: 'rubber' }));
  const led = new THREE.MeshBasicMaterial({ color: 0x553322 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(d.groundScan ? 0.13 : r * 0.78, 0.014, 8, 40), led);
  ring.rotation.x = Math.PI / 2; ring.position.y = d.groundScan ? 0.05 : 0.02;
  group.add(mesh(build(parts)), ring);
  return { group, led };
}

/** Telescopic rod of unit height, centred, with the cable wound round it. */
export const buildShaft = () => build([
  part(cyl(0.02, 0.024, 0.52, 10), BLACK, { at: [0, -0.24, 0], surf: 'rubber' }), part(cyl(0.028, 0.028, 0.54, 10), 0x7d868a, { at: [0, 0.23, 0], surf: 'metal' }), part(cyl(0.037, 0.034, 0.055, 10), BLACK, { at: [0, 0.005, 0], surf: 'rubber' }), part(torus(0.037, 0.006, 6, 12), 0xe0a63a, { at: [0, 0.022, 0], rot: [1.57, 0, 0], surf: 'paint' }),
  part(tube(Array.from({ length: 60 }, (_, i): P3 => { const a = i * 0.72, r = i < 34 ? 0.03 : 0.036; return [Math.cos(a) * r, -0.46 + i * 0.0137, Math.sin(a) * r]; }), 0.0065, 260, false, 5), BLACK, { surf: 'rubber' }),
  ...[0.11, 0.17].map((y) => part(sphere(0.006), BLACK, { at: [0, y, 0.027] })),
]);

/** Grip, control box and arm rest. The rod runs along +y, the hand closes at the origin and +z faces up. */
export function buildHandle(d: DetectorDef) {
  const w = 0.125 + d.tier * 0.006, digital = d.tier > 2;
  return mesh(build([
    part(cyl(0.034, 0.034, 0.17, 10), BLACK, { surf: 'rubber' }), ...[-0.075, -0.05, 0.05, 0.075].map((y) => part(torus(0.034, 0.004, 6, 12), 0x3c4245, { at: [0, y, 0], rot: [1.57, 0, 0], surf: 'rubber' })),
    part(puff(w, 0.17, 0.085, 0.3), d.color, { at: [0, -0.2, 0.06], rot: [0.25, 0, 0], surf: 'paint' }), part(puff(w + 0.012, 0.18, 0.03, 0.4), BLACK, { at: [0, -0.2, 0.05], rot: [0.25, 0, 0], surf: 'rubber' }),
    part(puff(w * 0.78, digital ? 0.085 : 0.07, 0.02, 0.3), BLACK, { at: [0, -0.18, 0.106], rot: [0.25, 0, 0], surf: 'gloss' }), part(box(w * 0.66, digital ? 0.064 : 0.05, 0.02), digital ? 0x9fe0c4 : 0xf4eedd, { at: [0, -0.18, 0.11], rot: [0.25, 0, 0], surf: digital ? 'lamp' : 'plain' }),
    ...(digital ? [-0.02, 0, 0.02].map((x) => part(cyl(0.007, 0.007, 0.012, 8), x ? 0xd9d2c2 : 0xc8412f, { at: [x * 1.6, -0.245, 0.092], rot: [1.82, 0, 0], surf: 'paint' })) : [part(box(0.004, 0.046, 0.022), 0xb8372a, { at: [0.008, -0.182, 0.113], rot: [0.25, 0, -0.5] }), ...[-1, 1].map((s) => part(cyl(0.014, 0.016, 0.022, 8), BLACK, { at: [s * 0.032, -0.245, 0.095], rot: [1.82, 0, 0], surf: 'rubber' }))]),
    // Padded arm rest with a strap.
    part(new THREE.CylinderGeometry(0.075, 0.08, 0.11, 24, 1, true, 1.7, 2.9), 0x3c4245, { at: [0, 0.25, 0.085], surf: 'rubber' }), part(cyl(0.022, 0.024, 0.26, 10), 0x7d868a, { at: [0, 0.18, 0], surf: 'metal' }), part(box(0.03, 0.05, 0.05), BLACK, { at: [0, 0.25, 0.012], surf: 'rubber' }),
  ]));
}

/** A pressed steel blade: outline by half-width along its height, dished and with a pointed or flat tip. */
function blade(h: number, half: (t: number) => number, dish: number, curl = 0): THREE.BufferGeometry {
  const nx = 16, ny = 26, g = new THREE.PlaneGeometry(2, 1, nx, ny), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const u = p.getX(i), t = p.getY(i) + 0.5, w = half(t); p.setXYZ(i, u * w, t * h, dish * (u * u - 0.4) * Math.min(1, t * 2.4 + 0.15) + curl * t * t); }
  const back = g.clone(), q = back.attributes.position; for (let i = 0; i < q.count; i++) q.setZ(i, q.getZ(i) - 0.008);
  g.computeVertexNormals(); back.computeVertexNormals();
  return mergeGeometries([g, back])!;
}
const edge = (h: number, half: (t: number) => number, dish: number, r: number) => { const at = (t: number, s: number): P3 => [s * half(t), t * h, dish * 0.6 * Math.min(1, t * 2.4 + 0.15) - 0.004]; return tube([...Array.from({ length: 12 }, (_, i) => at(1 - i / 12, -1)), ...Array.from({ length: 13 }, (_, i) => at(i / 12, 1))], r, 60, false, 5); };
const worn = (tip: number) => (p: THREE.Vector3, c: THREE.Color) => { const t = Math.min(1, Math.max(0, (tip - p.y) / tip)); c.lerp(new THREE.Color(0xd3d9da), t * 0.75); };
const turned = (y: number, len: number, r: number, color: number) => part(lathe([[0, 0], [r * 0.7, 0], [r * 0.92, len * 0.08], [r * 0.8, len * 0.2], [r * 1.08, len * 0.55], [r * 0.98, len * 0.85], [r * 0.6, len * 0.98], [0, len]], 20), color, { at: [0, y, 0], surf: 'wood' });

/** Origin sits at the tip, with the handle pointing up along +y. */
export function buildDigger(d: DiggerDef) {
  const group = new THREE.Group();
  let screw: THREE.Object3D | null = null;
  const add = (...p: THREE.BufferGeometry[]) => { const m = mesh(build(p)); group.add(m); return m; };
  if (d.id === 's1') {
    const half = (t: number) => 0.066 * Math.pow(Math.sin(Math.min(1, t * 0.93 + 0.04) * 2.35), 0.75);
    add(part(blade(0.27, half, 0.035), STEEL, { surf: 'metal', paint: worn(0.2) }), part(tube([[0, 0.235, -0.008], [0, 0.29, -0.03], [0, 0.335, -0.02], [0, 0.375, 0]], 0.012, 16, false, 9), 0x8d9497, { surf: 'metal' }), part(cyl(0.024, 0.02, 0.035, 10), BRASS, { at: [0, 0.385, 0], surf: 'metal' }), turned(0.4, 0.2, 0.036, d.color),
      part(torus(0.034, 0.006, 6, 12), 0x7a3f1c, { at: [0, 0.445, 0], rot: [1.57, 0, 0], surf: 'wood' }), part(tube([[0, 0.585, 0], [0.03, 0.62, 0], [0.045, 0.56, 0.01], [0.02, 0.5, 0.03]], 0.006, 18, false, 5), HIDE, { surf: 'leather' }));
  } else if (d.id === 's5') {
    const turns = 5, seg = 150, helix = new THREE.PlaneGeometry(1, 1, 3, seg), p = helix.attributes.position;
    for (let i = 0; i < p.count; i++) { const u = p.getX(i) + 0.5, t = p.getY(i) + 0.5, a = t * turns * 6.283, r = 0.03 + u * 0.145 * Math.min(1, 0.35 + t * 2.2); p.setXYZ(i, Math.cos(a) * r, 0.07 + t * 0.93, Math.sin(a) * r); }
    helix.computeVertexNormals();
    const rim = tube(Array.from({ length: 81 }, (_, i): P3 => { const t = i / 80, a = t * turns * 6.283, r = 0.03 + 0.145 * Math.min(1, 0.35 + t * 2.2); return [Math.cos(a) * r, 0.07 + t * 0.93, Math.sin(a) * r]; }), 0.008, 240, false, 5);
    screw = add(part(cyl(0.032, 0.028, 1.06, 10), 0x9aa3a7, { at: [0, 0.57, 0], surf: 'metal' }), part(helix, 0xa7b0b4, { surf: 'metal' }), part(rim, 0xdde2e3, { surf: 'metal' }), part(cone(0.03, 0.12, 8), 0xdde2e3, { at: [0, 0.05, 0], rot: [Math.PI, 0, 0], surf: 'metal' }), ...[0, 1].map((i) => part(slab([[0, 0], [0.07, 0.03], [0.07, 0.06], [0, 0.05]], 0.014, 0.004), 0xdde2e3, { at: [0, 0.05, 0], rot: [0, i * 3.14, 0], surf: 'metal' })), part(cyl(0.05, 0.05, 0.06, 10), DARK, { at: [0, 1.07, 0], surf: 'metal' }), part(cyl(0.012, 0.012, 0.13, 6), RIVET, { at: [0, 1.07, 0], rot: [1.57, 0, 0], surf: 'metal' }));
    add(part(puff(0.3, 0.2, 0.25, 0.3), d.color, { at: [0, 1.25, 0], surf: 'paint' }), part(cyl(0.12, 0.1, 0.07, 12), DARK, { at: [0, 1.13, 0], surf: 'metal' }), part(puff(0.24, 0.1, 0.22, 0.35), 0xf0e2c4, { at: [0, 1.39, 0], surf: 'paint' }),
      ...[0, 1, 2, 3, 4].map((i) => part(box(0.25, 0.012, 0.03), DARK, { at: [0, 1.19 + i * 0.03, 0.125], surf: 'metal' })), part(cyl(0.075, 0.075, 0.03, 12), BLACK, { at: [0, 1.4, 0.115], rot: [1.57, 0, 0], surf: 'rubber' }), part(torus(0.05, 0.006, 6, 12), RIVET, { at: [0, 1.4, 0.132], surf: 'metal' }), part(puff(0.05, 0.02, 0.025), BLACK, { at: [0.06, 1.45, 0.14] }),
      part(cyl(0.032, 0.036, 0.035, 10), BLACK, { at: [-0.06, 1.455, -0.03], surf: 'rubber' }), part(tube([[0.12, 1.24, -0.1], [0.2, 1.24, -0.12], [0.21, 1.33, -0.12]], 0.02, 14, false, 9), 0x6b6260, { surf: 'metal' }),
      ...[-1, 1].flatMap((s) => [part(tube([[s * 0.11, 1.3, 0], [s * 0.2, 1.33, 0], [s * 0.3, 1.38, 0], [s * 0.42, 1.38, 0]], 0.017, 16, false, 9), DARK, { surf: 'metal' }), part(cyl(0.028, 0.028, 0.14, 10), BLACK, { at: [s * 0.4, 1.38, 0], rot: [0, 0, 1.57], surf: 'rubber' }), part(tube([[s * 0.3, 1.36, 0.02], [s * 0.36, 1.33, 0.03], [s * 0.44, 1.335, 0.03]], 0.007, 8, false, 5), RIVET, { surf: 'metal' })]));
  } else if (d.id === 's6') {
    const jaw = new THREE.Shape(); jaw.moveTo(0.16, 0.46); jaw.lineTo(-0.16, 0.46); jaw.bezierCurveTo(-0.28, 0.34, -0.24, 0.1, 0.02, 0.09); jaw.lineTo(0.22, 0.13); jaw.closePath();
    add(part(slab(jaw, 0.5, 0.012), d.color, { rot: [0, 1.57, 0], surf: 'paint', paint: (p, c) => { if (p.y < 0.2) c.lerp(new THREE.Color(0x8d8a80), (0.2 - p.y) * 7); } }), ...[-1, 1].flatMap((s) => [part(slab(jaw, 0.022, 0.006), 0xc6962a, { at: [s * 0.255, 0, 0], rot: [0, 1.57, 0], surf: 'paint' }), bolt([s * 0.27, 0.4, 0.02], 0.02, [0, 0, 1.57]), bolt([s * 0.27, 0.3, 0.12], 0.016, [0, 0, 1.57])]),
      ...[-0.2, -0.1, 0, 0.1, 0.2].map((x) => part(slab([[-0.028, 0], [0.028, 0], [0.012, -0.13], [-0.012, -0.13]], 0.032, 0.006), 0xd7dcdd, { at: [x, 0.13, -0.2], rot: [0.25, 0, 0], surf: 'metal' })), ...[0, 1, 2].map((i) => part(box(0.5, 0.016, 0.03), 0xc6962a, { at: [0, 0.2 + i * 0.075, 0.2 - i * 0.01], surf: 'paint' })),
      part(puff(0.15, 1.2, 0.16, 0.18), d.color, { at: [0, 1.02, 0], surf: 'paint' }), ...[-1, 1].map((s) => part(box(0.012, 1.0, 0.09), 0x3a4144, { at: [s * 0.078, 1.0, 0], surf: 'paint' })), part(cyl(0.045, 0.045, 0.34, 12), RIVET, { at: [0, 0.48, 0], rot: [0, 0, 1.57], surf: 'metal' }),
      part(cyl(0.042, 0.042, 0.52, 12), 0x3a4144, { at: [0, 1.2, 0.13], surf: 'paint' }), part(cyl(0.022, 0.022, 0.46, 10), 0xe4e9ea, { at: [0, 0.76, 0.13], surf: 'metal' }), ...[0.53, 1.46].map((y) => part(cyl(0.022, 0.022, 0.19, 10), RIVET, { at: [0, y, 0.12], rot: [0, 0, 1.57], surf: 'metal' })),
      ...[-0.03, 0.03].map((x) => part(tube([[x, 1.55, 0.09], [x * 2, 1.4, 0.2], [x * 2, 1.1, 0.2], [x, 0.98, 0.17]], 0.011, 24, false, 6), BLACK, { surf: 'rubber' })), part(puff(0.26, 0.22, 0.26, 0.25), d.color, { at: [0, 1.62, 0], surf: 'paint' }), ...[-1, 1].map((s) => part(cyl(0.05, 0.05, 0.03, 12), 0x3a4144, { at: [s * 0.135, 1.62, 0], rot: [0, 0, 1.57], surf: 'metal' })));
  } else {
    const spade = d.id === 's4', hard = d.id === 's3', W = spade ? 0.095 : 0.135, H = spade ? 0.42 : 0.37, dish = spade ? 0.018 : 0.045;
    const saw = (t: number) => (spade && t > 0.18 && t < 0.86 ? (Math.abs(((t * 15) % 1) - 0.5) - 0.25) * 0.02 : 0);
    const half = (t: number) => W * (spade ? Math.min(1, 0.2 + t * 4.5) : Math.pow(Math.min(1, t * 1.55 + 0.012), 0.52)) * (1 - 0.07 * Math.max(0, t - 0.6)) + saw(t);
    add(part(blade(H, half, dish), d.color, { surf: 'metal', paint: worn(H * 0.55) }), part(edge(H, half, dish, 0.005), 0xd3d9da, { surf: 'metal' }),
      ...[-1, 1].map((s) => part(tube([[s * 0.03, H, -0.004], [s * W * 0.93, H, 0.01]], 0.013, 4, false, 9), d.color, { surf: 'metal' })), part(lathe([[0.012, -0.2], [0.028, -0.14], [0.034, 0], [0.031, 0.14], [0.034, 0.145]], 18), d.color, { at: [0, H + 0.03, -0.014], surf: 'metal' }), bolt([0, H + 0.12, 0.022], 0.01, [1.57, 0, 0]), bolt([0, H + 0.06, 0.024], 0.01, [1.57, 0, 0]),
      part(cyl(0.024, 0.028, 0.78, 10), hard ? 0x2f3436 : WOOD, { at: [0, 0.84, -0.008], surf: hard ? 'rubber' : 'wood' }), ...(hard ? [0.7, 0.98].map((y) => part(cyl(0.031, 0.031, 0.13, 10), 0xc8512f, { at: [0, y, -0.008], surf: 'rubber' })) : spade ? [0, 1, 2, 3, 4].map((i) => part(torus(0.028, 0.0075, 6, 12), HIDE, { at: [0, 0.82 + i * 0.014, -0.008], rot: [1.57, 0, 0], surf: 'leather' })) : [part(torus(0.029, 0.006, 6, 12), 0xb8372a, { at: [0, 0.92, -0.008], rot: [1.57, 0, 0], surf: 'paint' })]),
      // D-grip.
      ...[-1, 1].map((s) => part(tube([[0, 1.18, -0.008], [s * 0.035, 1.215, -0.008], [s * 0.07, 1.26, -0.008], [s * 0.072, 1.315, -0.008]], 0.0135, 14, false, 9), hard ? 0x2f3436 : 0x7f8c93, { surf: hard ? 'rubber' : 'metal' })), part(lathe([[0, -0.08], [0.017, -0.079], [0.021, 0], [0.017, 0.079], [0, 0.08]], 14), hard ? 0xc8512f : WOOD, { at: [0, 1.318, -0.008], rot: [0, 0, 1.57], surf: hard ? 'rubber' : 'wood' }));
  }
  return { group, screw };
}

// --- Shop display models -------------------------------------------------------
export function detectorDisplay(d: DetectorDef) {
  const g = new THREE.Group(), { group } = buildCoil(d), shaft = mesh(buildShaft()), handle = buildHandle(d);
  group.rotation.set(0.5, 0, 0); group.position.y = -0.7; group.scale.setScalar(1.35);
  shaft.scale.set(1.5, 1.6, 1.5); shaft.position.set(0, 0.12, -0.03); handle.position.set(0, 0.66, -0.03); handle.scale.setScalar(1.75);
  g.add(group, shaft, handle); g.rotation.z = -0.35; return g;
}
export function diggerDisplay(d: DiggerDef) {
  const { group } = buildDigger(d), g = new THREE.Group(), len = d.id === 's1' ? 0.6 : d.id === 's5' ? 1.5 : d.id === 's6' ? 1.7 : 1.34;
  group.position.y = -len / 2; const inner = new THREE.Group(); inner.add(group); inner.rotation.z = -0.5; inner.scale.setScalar(2.05 / len * (d.id === 's1' ? 0.8 : 1)); g.add(inner); return g;
}
/** A gold pan with a rim radius of 1, standing on y 0. The riffles are on the lip side, +z. */
export const PAN = { rim: 1, base: 0.6, depth: 0.32 };
export function buildPan(d: PanDef) {
  const { rim, base, depth } = PAN, dent = (p: THREE.Vector3) => { const a = Math.atan2(p.z, p.x), k = Math.min(1, Math.max(0, (Math.hypot(p.x, p.z) - base) * 6)); p.y += (Math.sin(a * 3 + 1) * 0.004 + Math.sin(a * 7) * 0.002) * k; };
  // Handled for years: bright where hands and gravel rub, dark in the corner.
  const use = (p: THREE.Vector3, c: THREE.Color) => { const r = Math.hypot(p.x, p.z), n = Math.sin(p.x * 23 + p.z * 9) * Math.sin(p.z * 31 - p.x * 7); c.multiplyScalar(0.86 + 0.14 * n - 0.3 * Math.exp(-(((r - base) / 0.05) ** 2))); if (r > 0.96) c.lerp(new THREE.Color(0xe6e2d8), 0.25); };
  const wall = (t: number, o = 0): [number, number] => [base + (rim - base) * t + o * 0.6, 0.02 + (depth - 0.02) * t - o * 0.7];
  const body = warp(lathe([[0, 0.02], [base * 0.25, 0.02], [base * 0.5, 0.02], [base * 0.75, 0.02], [base - 0.03, 0.02], ...[0.04, 0.25, 0.5, 0.75, 1].map((t) => wall(t)), [rim + 0.02, depth - 0.004], ...[1, 0.6, 0.2].map((t) => wall(t, 0.025)), [base - 0.02, -0.004], [0, -0.004]], 96), dent);
  const ridges = [0, 3, 4][d.tier - 1], bits = [part(body, d.color, { surf: 'metal', paint: use }), part(warp(torus(rim + 0.012, 0.019, 10, 60).rotateX(Math.PI / 2), (p) => { p.y += depth; dent(p); }), d.color, { surf: 'metal', paint: use })];
  for (let i = 0; i < ridges; i++) { const [r, y] = wall(0.24 + i * 0.15), arc = 1.9 - i * 0.12; bits.push(part(torus(r - 0.004, 0.017, 8, 40, arc).rotateZ(Math.PI / 2 - arc / 2).rotateX(Math.PI / 2), d.color, { at: [0, y, 0], surf: 'metal', paint: use })); }
  return build(bits);
}
/** Gold dust in a corked glass vial. */
export function dustDisplay() {
  const g = new THREE.Group(), gold = [0xffc53d, 0xe8a820, 0xffd766];
  g.add(mesh(build([
    part(lathe([[0, -0.92], [0.4, -0.92], [0.5, -0.84], [0.52, -0.7], [0.52, 0.02], [0.3, 0.1], [0, 0.14]], 32), 0xd99a12, { surf: 'metal' }), ...Array.from({ length: 90 }, (_, i) => { const a = i * 2.4, k = i / 90, side = i % 2; return part(boulder(0.05 + (i % 4) * 0.018, i + 1, 2), gold[i % 3], { at: side ? [Math.cos(a) * 0.48, -0.86 + k * 0.92, Math.sin(a) * 0.48] : [Math.cos(a) * 0.46 * Math.sqrt(k), 0.08, Math.sin(a) * 0.46 * Math.sqrt(k)], scale: [1, 0.6, 1], surf: 'metal' }); }),
    part(lathe([[0, 0.66], [0.27, 0.66], [0.31, 0.98], [0.28, 1.02], [0, 1.02]], 24), 0xb98a52, { surf: 'wood' }),
  ])));
  const glass = new THREE.Mesh(lathe([[0, -1], [0.52, -1], [0.62, -0.92], [0.62, 0.42], [0.55, 0.56], [0.34, 0.66], [0.32, 0.8], [0.4, 0.84], [0.4, 0.92], [0.33, 0.93]], 48), new THREE.MeshStandardMaterial({ color: 0xdff0ee, transparent: true, opacity: 0.32, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false }));
  g.add(glass); g.scale.setScalar(0.95); return g;
}
export function panDisplay(d: PanDef) {
  const g = new THREE.Group(), m = mesh(buildPan(d)); m.position.y = -0.12; m.scale.setScalar(d.tier === 3 ? 1.12 : 0.98); g.add(m); g.rotation.x = 0.85; const o = new THREE.Group(); o.add(g); return o;
}
export function accessoryDisplay(id: AccessoryId) {
  const W = 0x8a5a36, D = 0x2f3436;
  const pack = (c: number, dark: number, big: boolean) => [
    part(puff(1.1, 1.3, 0.6, 0.38), c, { jitter: 0.03, surf: 'cloth' }), part(puff(1.18, 0.55, 0.74, 0.32), dark, { at: [0, 0.48, 0.02], jitter: 0.02, surf: 'cloth' }), part(puff(0.72, 0.5, 0.26, 0.35), c, { at: [0, -0.32, 0.36], surf: 'cloth' }), part(puff(0.76, 0.18, 0.3, 0.3), dark, { at: [0, -0.12, 0.365], surf: 'cloth' }), part(sphere(0.035), BRASS, { at: [0, -0.16, 0.53], surf: 'metal' }),
    ...[-0.3, 0.3].flatMap((x) => [part(ribbon([[x, 0.8, 0.05], [x, 0.74, 0.34], [x, 0.4, 0.43], [x, -0.05, 0.38]], 0.1, 0.03), HIDE, { surf: 'leather' }), part(box(0.15, 0.11, 0.03), BRASS, { at: [x, 0.12, 0.44], surf: 'metal' })]), ...[-1, 1].map((s) => part(puff(0.24, 0.6, 0.42, 0.4), dark, { at: [s * 0.6, -0.25, 0], surf: 'cloth' })),
    part(cyl(0.2, 0.2, 1.4, 12), 0xc7b083, { at: [0, 0.98, 0], rot: [0, 0, 1.57], surf: 'cloth' }), ...[-1, 1].flatMap((s) => [part(torus(0.205, 0.028, 8, 14), HIDE, { at: [s * 0.36, 0.98, 0], rot: [0, 1.57, 0], surf: 'leather' }), part(tube(Array.from({ length: 22 }, (_, i): P3 => { const a = i * 0.72, q = 0.195 * (1 - i * 0.041); return [s * 0.7, 0.98 + Math.sin(a) * q, Math.cos(a) * q]; }), 0.02, 60, false, 5), dark, { surf: 'cloth' })]),
    ...(big ? [...[0, 1, 2].map((i) => part(torus(0.2 - i * 0.012, 0.035, 8, 14), 0xc9a56a, { at: [-0.74, -0.1, 0.1 + i * 0.06], rot: [0, 0.4, 0], surf: 'straw' })), part(cyl(0.09, 0.1, 0.25, 12), 0xffdf94, { at: [0.8, -0.05, 0.1], surf: 'lamp' }), ...[-0.15, 0.15].map((y) => part(cyl(0.11, 0.12, 0.07, 12), 0xb8372a, { at: [0.8, -0.05 + y, 0.1], surf: 'paint' }))] : []),
  ];
  const seam = (pts: P3[], c = 0xe2c27c) => part(tube(pts, 0.012, 24, false, 5), c, { surf: 'cloth' });
  const P: Record<AccessoryId, () => THREE.BufferGeometry[]> = {
    pinpointer: () => [
      part(lathe([[0, 0.95], [0.13, 0.94], [0.17, 0.85], [0.165, 0.5], [0.13, 0.1], [0.12, -0.25]], 32), 0xe8742c, { surf: 'paint' }), part(lathe([[0.115, -0.24], [0.11, -0.5], [0.085, -0.85], [0.04, -0.94], [0, -0.95]], 28), D, { surf: 'rubber' }), ...[0, 1, 2, 3, 4].map((i) => part(torus(0.112 - i * 0.004, 0.012, 8, 14), BLACK, { at: [0, -0.3 - i * 0.07, 0], rot: [1.57, 0, 0], surf: 'rubber' })), ...[0, 1, 2, 3, 4, 5].map((i) => part(puff(0.17, 0.03, 0.05), BLACK, { at: [0, 0.12 + i * 0.055, 0.115 + i * 0.005], surf: 'rubber' })),
      part(cyl(0.07, 0.07, 0.05, 12), BLACK, { at: [0, 0.62, 0.155], rot: [1.57, 0, 0], surf: 'rubber' }), part(sphere(0.045), 0xffe27a, { at: [0, 0.62, 0.18], surf: 'lamp' }), part(torus(0.17, 0.02, 8, 16), D, { at: [0, 0.84, 0], rot: [1.57, 0, 0], surf: 'rubber' }), part(tube([[0.1, 0.92, 0], [0.3, 0.98, 0.05], [0.42, 0.6, 0.1], [0.34, 0.1, 0.12], [0.2, -0.1, 0.1]], 0.022, 40), HIDE, { surf: 'leather' })],
    backpack1: () => pack(0x8a6a42, 0x6b4f30, false), backpack2: () => pack(0x3f6470, 0x2f4d57, true),
    batteries: () => [
      part(lathe([[0, -0.92], [0.5, -0.92], [0.54, -0.86], [0.52, -0.7], [0.42, -0.62], [0.3, -0.6]], 36), 0xb8372a, { surf: 'paint' }), part(lathe([[0.3, -0.6], [0.4, -0.35], [0.4, 0], [0.28, 0.2]], 32), 0xffd879, { surf: 'lamp' }), part(lathe([[0.3, 0.17], [0.46, 0.2], [0.44, 0.27], [0.28, 0.4], [0.2, 0.52], [0.1, 0.56], [0, 0.56]], 36), 0xb8372a, { surf: 'paint' }),
      ...[0, 1, 2, 3].map((i) => { const a = i * 1.57 + 0.78; return part(tube([[Math.cos(a) * 0.44, -0.66, Math.sin(a) * 0.44], [Math.cos(a) * 0.49, -0.2, Math.sin(a) * 0.49], [Math.cos(a) * 0.4, 0.22, Math.sin(a) * 0.4]], 0.018, 14), RIVET, { surf: 'metal' }); }), ...[-0.42, 0].map((y) => part(torus(0.475, 0.014, 6, 24), RIVET, { at: [0, y, 0], rot: [1.57, 0, 0], surf: 'metal' })),
      part(tube([[-0.44, 0.2, 0], [-0.5, 0.6, 0], [-0.25, 0.95, 0], [0.25, 0.95, 0], [0.5, 0.6, 0], [0.44, 0.2, 0]], 0.02, 40), RIVET, { surf: 'metal' }), part(cyl(0.035, 0.035, 0.3, 10), W, { at: [0, 0.985, 0], rot: [0, 0, 1.57] }), part(cyl(0.05, 0.05, 0.06, 12), BRASS, { at: [0.35, -0.8, 0.38], rot: [1.2, 0.7, 0], surf: 'metal' })],
    gloves: () => [0, 1].flatMap((k) => { const x = k ? 0.42 : -0.42, c = k ? 0xc08a4a : 0xa8743a, z = k * 0.2, s = k ? 1 : -1; return [
      part(puff(0.56, 0.62, 0.26, 0.42), c, { at: [x, 0, z], jitter: 0.02, surf: 'leather' }), part(warp(lathe([[0.24, 0], [0.28, -0.12], [0.36, -0.4], [0.35, -0.42], [0.26, -0.12]], 28), (p) => { p.z *= 0.55; }), 0x6b4226, { at: [x, -0.22, z], surf: 'leather' }), part(ribbon([[x - 0.27, -0.24, z + 0.1], [x, -0.25, z + 0.17], [x + 0.27, -0.24, z + 0.1]], 0.07, 0.025, [0, 1, 0]), HIDE, { surf: 'leather' }), part(box(0.07, 0.09, 0.03), BRASS, { at: [x + 0.08, -0.25, z + 0.18], surf: 'metal' }),
      ...[0, 1, 2, 3].flatMap((i) => { const fx = x - 0.205 + i * 0.137, y = 0.5 - Math.abs(i - 1.4) * 0.06; return [part(new THREE.CapsuleGeometry(0.068, 0.36, 8, 16), c, { at: [fx, y, z], rot: [0.12, 0, (1.5 - i) * 0.05], surf: 'leather' }), seam([[fx, y - 0.32, z + 0.13], [fx, y - 0.1, z + 0.075]])]; }), part(new THREE.CapsuleGeometry(0.078, 0.3, 8, 16), c, { at: [x + s * 0.34, 0.08, z + 0.04], rot: [0, 0, -s * 0.7], surf: 'leather' }), part(puff(0.36, 0.3, 0.05, 0.4), 0xd9a866, { at: [x, -0.05, z + 0.12], surf: 'leather' }), seam([[x - 0.15, 0.06, z + 0.15], [x + 0.15, 0.06, z + 0.15]]), seam([[x - 0.15, -0.16, z + 0.15], [x + 0.15, -0.16, z + 0.15]])]; }),
    mineralScanner: () => [
      part(puff(0.92, 1.35, 0.28, 0.35), 0x4f6f5a, { surf: 'paint' }), part(puff(0.98, 1.41, 0.12, 0.45), D, { surf: 'rubber' }), part(puff(0.76, 0.58, 0.08, 0.3), BLACK, { at: [0, 0.3, 0.13], surf: 'gloss' }), part(box(0.66, 0.48, 0.05), 0xb7f0b0, { at: [0, 0.3, 0.15], surf: 'lamp' }),
      part(tube([[-0.3, 0.2, 0.18], [-0.18, 0.24, 0.18], [-0.1, 0.46, 0.18], [-0.02, 0.2, 0.18], [0.08, 0.3, 0.18], [0.16, 0.18, 0.18], [0.3, 0.22, 0.18]], 0.012, 50), 0x2c6a3a), ...[0, 1, 2].map((i) => part(box(0.62, 0.006, 0.05), 0x7fb87a, { at: [0, 0.16 + i * 0.13, 0.152] })),
      ...[[-0.22, 0xe8742c], [0.22, 0xf0b93a]].flatMap(([x, c]) => [part(cyl(0.12, 0.13, 0.1, 14), c, { at: [x, -0.3, 0.17], rot: [1.57, 0, 0], surf: 'paint' }), part(box(0.02, 0.1, 0.02), 0xf4eedd, { at: [x, -0.26, 0.225] }), ...Array.from({ length: 9 }, (_, i) => { const a = -0.6 + i * 0.54; return part(sphere(0.011), 0xf4eedd, { at: [x + Math.cos(a) * 0.17, -0.3 + Math.sin(a) * 0.17, 0.142] }); })]),
      ...[-0.2, 0, 0.2].map((x) => part(puff(0.12, 0.06, 0.05, 0.4), 0xd9d2c2, { at: [x, -0.54, 0.15], surf: 'paint' })), part(cyl(0.045, 0.05, 0.12, 10), BLACK, { at: [0.32, 0.72, 0], surf: 'rubber' }), part(cyl(0.022, 0.022, 0.45, 8), RIVET, { at: [0.32, 0.95, 0], surf: 'metal' }), part(sphere(0.05), 0xe2574c, { at: [0.32, 1.19, 0], surf: 'paint' }), ...[-1, 1].flatMap((x) => [-1, 1].map((y) => bolt([x * 0.4, y * 0.6, 0.125], 0.022, [1.57, 0, 0])))],
    cleaningKit: () => [
      ...[0, 1, 2].map((i) => part(box(1.4, 0.11, 0.05), W, { at: [0, -0.72 + i * 0.12, 0.42] })), ...[-1, 1].flatMap((s) => [0, 1, 2].map((i) => part(box(0.05, 0.11, 0.82), W, { at: [s * 0.69, -0.72 + i * 0.12, 0] }))), part(box(1.4, 0.05, 0.84), 0x6b4226, { at: [0, -0.77, 0] }), ...[-1, 1].map((s) => part(box(0.09, 0.38, 0.02), 0x7f8c93, { at: [s * 0.62, -0.6, 0.45], surf: 'metal' })), ...[-1, 1].flatMap((s) => [-0.12, 0.12].map((y) => bolt([s * 0.62, -0.6 + y, 0.465], 0.02, [1.57, 0, 0]))),
      part(lathe([[0, -0.6], [0.2, -0.6], [0.22, -0.55], [0.22, 0], [0.17, 0.1], [0.075, 0.16], [0.075, 0.26]], 28), 0x8cc7d6, { at: [-0.36, 0.05, 0.05], surf: 'gloss' }), part(cyl(0.225, 0.225, 0.3, 14), 0xf4eedd, { at: [-0.36, -0.2, 0.05] }), part(box(0.2, 0.05, 0.02), 0x3f7391, { at: [-0.36, -0.15, 0.275], surf: 'plain' }), part(cyl(0.085, 0.085, 0.13, 12), D, { at: [-0.36, 0.36, 0.05], surf: 'rubber' }),
      part(boulder(0.3, 4, 3), 0xf2c94c, { at: [0.25, -0.35, 0.16], scale: [1, 0.6, 0.7], surf: 'straw' }), ...[[0.42, 0.25, -0.3, 0xc8513d], [0.1, 0.2, 0.08, 0x3f7391]].flatMap(([x, y, a, c]) => [part(lathe([[0, -0.7], [0.035, -0.68], [0.05, -0.3], [0.035, 0.1], [0.05, 0.3], [0.045, 0.36]], 18), c, { at: [x, y, -0.15], rot: [0, 0, a], surf: 'paint' }), part(cyl(0.055, 0.05, 0.13, 10), BRASS, { at: [x - Math.sin(a) * 0.42, y + Math.cos(a) * 0.42, -0.15], rot: [0, 0, a], surf: 'metal' }), part(lathe([[0.05, 0], [0.075, 0.14], [0.05, 0.27], [0, 0.33]], 18), 0xf0e2c4, { at: [x - Math.sin(a) * 0.48, y + Math.cos(a) * 0.48, -0.15], rot: [0, 0, a], surf: 'straw' })]),
      part(ribbon([[-0.05, -0.38, 0.4], [0.02, -0.33, 0.47], [0.05, -0.5, 0.5], [0, -0.72, 0.49]], 0.32, 0.03), 0xd97a5f, { surf: 'cloth' })],
    appraisalKit: () => [
      part(torus(0.5, 0.065, 14, 32), BRASS, { at: [-0.1, 0.35, 0], surf: 'metal' }), part(torus(0.445, 0.02, 8, 32), 0x9b7a30, { at: [-0.1, 0.35, 0.05], surf: 'metal' }), part(warp(sphere(0.45, 20, 12), (p) => { p.z *= 0.12; }), 0xc9ecf2, { at: [-0.1, 0.35, 0], surf: 'gloss' }), part(slab([[-0.24, 0.02], [-0.16, 0.1], [0.1, 0.24], [0.08, 0.16]], 0.01, 0.002), 0xffffff, { at: [-0.18, 0.4, 0.055], surf: 'gloss' }),
      part(cyl(0.05, 0.06, 0.16, 12), BRASS, { at: [0.24, -0.11, 0], rot: [0, 0, 0.65], surf: 'metal' }), part(lathe([[0, -0.4], [0.075, -0.38], [0.1, -0.25], [0.075, 0], [0.085, 0.2], [0.06, 0.32]], 24), W, { at: [0.47, -0.42, 0], rot: [0, 0, 0.65], surf: 'wood' }),
      part(lathe([[0, -0.2], [0.1, -0.1], [0.2, 0.05], [0.14, 0.13], [0, 0.13]], 8, false), 0x59d0bd, { at: [-0.6, -0.62, 0.22], rot: [0.35, 0.3, 0.2], surf: 'gloss' }), ...[0, 1, 2].map((i) => part(cyl(0.14 - i * 0.03, 0.15 - i * 0.03, 0.12, 14), BRASS, { at: [-0.18 + i * 0.27, -0.83, 0.2], surf: 'metal' })), ...[0, 1, 2].map((i) => part(sphere(0.05), BRASS, { at: [-0.18 + i * 0.27, -0.74, 0.2], surf: 'metal' }))],
    sieve: () => [
      ...[0, 1].map((i) => part(lathe([[0.86 - i * 0.05, -0.2], [0.92 - i * 0.05, -0.2], [0.92 - i * 0.05, 0.2], [0.86 - i * 0.05, 0.2], [0.86 - i * 0.05, -0.2]], 64, false), i ? 0x9a7148 : 0xb98a52, { rot: [1.05, 0, 0], surf: 'wood' })),
      ...Array.from({ length: 19 }, (_, i) => (i - 9) * 0.088).flatMap((u) => { const l = 2 * Math.sqrt(0.83 * 0.83 - u * u); return [
        part(tube([[u, -0.15, -l / 2], [u, -0.165, 0], [u, -0.15, l / 2]], 0.009, 12, false, 5), 0x9fa9ad, { rot: [1.05, 0, 0], surf: 'metal' }), part(tube([[-l / 2, -0.15, u], [0, -0.17, u], [l / 2, -0.15, u]], 0.009, 12, false, 5), 0x9fa9ad, { rot: [1.05, 0, 0], surf: 'metal' })]; }),
      ...Array.from({ length: 10 }, (_, i) => { const a = i * 0.628, y = Math.cos(1.05) * 0.14 - Math.sin(1.05) * Math.sin(a) * 0.925, z = Math.sin(1.05) * 0.14 + Math.cos(1.05) * Math.sin(a) * 0.925; return part(sphere(0.02), BRASS, { at: [Math.cos(a) * 0.925, y, z], surf: 'metal' }); }),
    ],
    historicalMaps: () => [
      part(warp(new THREE.PlaneGeometry(1.5, 1.05, 30, 20), (p) => { p.z = Math.sin(p.x * 7) * 0.02 + Math.abs(((p.x + 0.75) % 0.5) - 0.25) * 0.1 + Math.sin(p.y * 9 + p.x * 4) * 0.008; }), 0xe9d3a0, { rot: [-0.2, 0, 0.06], surf: 'plain', paint: (p, c) => { const k = Math.sin(p.x * 6 + 1) * 0.16 - p.y; if (Math.abs(k) < 0.035) c.set(0x7fb0c0); else if (Math.abs(p.x) > 0.7 || Math.abs(p.y) > 0.47) c.multiplyScalar(0.72); else c.multiplyScalar(0.9 + 0.12 * Math.sin(p.x * 11) * Math.sin(p.y * 13)); } }),
      ...[-1, 1].flatMap((s) => [part(cyl(0.085, 0.085, 1.12, 12), 0xd8bd85, { at: [s * 0.76, s * 0.045, 0.03], rot: [-0.2, 0, 0.06] }), ...[-1, 1].map((q) => part(lathe([[0, -0.09], [0.05, -0.08], [0.04, -0.03], [0.075, 0.02], [0.05, 0.09], [0, 0.1]], 16), W, { at: [s * 0.76 - q * 0.036, s * 0.045 + q * 0.63, 0.03 - q * 0.12], rot: [-0.2 + (q < 0 ? 3.14 : 0), 0, 0.06], surf: 'wood' }))]),
      ...[[-0.45, 0.15], [-0.1, 0.05], [0.3, 0.3]].map(([x, y], i) => part(torus(0.13 - i * 0.02, 0.006, 5, 16), 0x9a7148, { at: [x, y, 0.1], rot: [-0.2, 0, 0.06], scale: [1.2, 0.7, 1], surf: 'plain' })), ...[0.78, -0.78].map((a) => part(puff(0.26, 0.05, 0.03), 0xc0392b, { at: [0.36, 0.02, 0.12], rot: [0, 0, a], surf: 'plain' })), ...[0, 1, 2, 3, 4].map((i) => part(puff(0.09, 0.03, 0.02), 0x7a3b2a, { at: [-0.42 + i * 0.16, -0.3 + Math.sin(i) * 0.05 + i * 0.05, 0.13], rot: [0, 0, 0.35], surf: 'plain' })),
      part(torus(0.17, 0.035, 10, 20), BRASS, { at: [0.45, -0.5, 0.25], rot: [-0.3, 0, 0], surf: 'metal' }), part(cyl(0.16, 0.16, 0.05, 14), 0xf4eedd, { at: [0.45, -0.5, 0.24], rot: [1.27, 0, 0], surf: 'plain' }), part(slab([[-0.02, 0], [0, 0.13], [0.02, 0], [0, -0.13]], 0.012, 0.003), 0xb8372a, { at: [0.45, -0.49, 0.28], rot: [-0.3, 0, -0.6] })],
  };
  const g = new THREE.Group(); g.add(mesh(build(P[id]()))); return g;
}
