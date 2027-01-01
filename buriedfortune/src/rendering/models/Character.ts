import * as THREE from 'three';
import { clamp, damp, lerp } from '../../core/rng';
import type { DetectorDef, DiggerDef, PanDef } from '../../core/types';
import { box, build, cyl, joint, lathe, lock, mesh, orient, part, puff, ribbon, slab, span, sphere, stretch, torus, tube, warp } from '../geo';
import { buildCoil, buildDigger, buildHandle, buildPan, buildShaft } from './equipment';

export interface Pose {
  x: number; y: number; vx: number; facing: number; climbing: boolean;
  tool: 'detector' | 'dig' | 'none';
  /** World position of the coil, when detecting. */
  coil: THREE.Vector3; sweeping: boolean; signal: number;
  /** World position of the bite, and 0..1 progress of the current stroke. */
  dig: THREE.Vector3 | null; stroke: number; cheer: number;
  /** What the gold pan is doing, on river trips. `swirl` is the angle of the swirling hands. */
  pan?: 'carry' | 'scoop' | 'wash'; swirl?: number;
}

const SKIN = 0xe6ae86, BLUSH = new THREE.Color(0xd9705a), COAT = 0xcf9334, COAT_D = 0xa8701f, LINING = 0x7c5520, TROUSER = 0x4d5b56, BOOT = 0x5a3822, SOLE = 0x261a13, HAT = 0x9a6a3c, SCARF = 0xb8372a, CREAM = 0xf0e2c4, LEATHER = 0x5a3a25, GLOVE = 0xa8763f, BRASS = 0xe8c558, HAIR = 0x6b3d22, INK = 0x241a17;
type P3 = [number, number, number];
const v = () => new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);

// --- Coat ------------------------------------------------------------------------
const COAT_LINE: [number, number][] = [[0.34, -0.13], [0.325, -0.03], [0.292, 0.09], [0.282, 0.16], [0.292, 0.25], [0.285, 0.36], [0.258, 0.48], [0.2, 0.575], [0.1, 0.63]];
const coatR = (y: number) => { for (let i = 1; i < COAT_LINE.length; i++) if (y <= COAT_LINE[i][1]) { const [r0, y0] = COAT_LINE[i - 1], [r1, y1] = COAT_LINE[i]; return r0 + ((r1 - r0) * (y - y0)) / (y1 - y0); } return 0.1; };
/** A point on the coat: angle from the front, height, distance off the cloth. */
const onCoat = (a: number, y: number, off = 0): P3 => [Math.sin(a) * (coatR(y) + off), y, Math.cos(a) * (coatR(y) * 0.85 + off)];

function coat() {
  const shell = warp(lathe(COAT_LINE, 56), (p) => {
    const a = Math.atan2(p.x, p.z), low = clamp((0.12 - p.y) / 0.25), k = 1 + 0.035 * Math.sin(a * 9 + 0.6) * low + 0.012 * Math.sin(a * 5 + p.y * 30) * clamp(1 - Math.abs(p.y - 0.3) * 4);
    p.x *= k; p.z *= k * 0.85;
  });
  const button = (a: number, y: number, r = 0.017) => [part(cyl(r, r, 0.012, 8), BRASS, { at: onCoat(a, y, 0.014), rot: [1.57, 0, 0], surf: 'metal' }), part(torus(r * 0.8, 0.004, 6, 8), 0xb8923a, { at: onCoat(a, y, 0.02), surf: 'metal' })];
  const pocket = (a: number, y: number, w: number, h: number) => { const [x, , z] = onCoat(a, y, 0.006), ry = a * 1.05; return [
    part(puff(w, h, 0.045, 0.3), COAT, { at: [x, y, z], rot: [0, ry, 0], surf: 'cloth' }), part(puff(w + 0.012, h * 0.42, 0.05, 0.3), COAT_D, { at: [x * 1.01, y + h * 0.36, z * 1.015], rot: [0.06, ry, 0], surf: 'cloth' }),
    part(sphere(0.011), BRASS, { at: [x + Math.sin(ry) * 0.027, y + h * 0.27, z + Math.cos(ry) * 0.027], surf: 'metal' })]; };
  const tail = (x: number, len: number, a: number): THREE.BufferGeometry[] => {
    const q = (t: number): P3 => [x + Math.sin(a) * t, 0.585 - t * 0.96, 0.2 + t * 0.26 - t * t * 0.3];
    return [part(ribbon([q(0), q(len * 0.35), q(len * 0.7), q(len)], 0.088, 0.022, [1, a * 0.9, 0]), SCARF, { surf: 'cloth', sway: 0.005, paint: (p, c) => { const d = (0.585 - p.y) / 0.96 / len; if ((d > 0.66 && d < 0.74) || (d > 0.82 && d < 0.9)) c.set(CREAM); } }),
      ...Array.from({ length: 6 }, (_, i) => { const e = q(len), o = (i - 2.5) * 0.0145; return part(tube([[e[0] + o, e[1] + 0.005 - o * a, e[2]], [e[0] + o * 1.15, e[1] - 0.035 - o * a, e[2] + 0.004]], 0.005, 3, false, 5), SCARF, { surf: 'cloth', sway: 0.005 }); })];
  };
  const strap = (s: number) => ribbon([[s * 0.13, 0.6, -0.13], [s * 0.145, 0.622, -0.02], onCoat(s * 0.72, 0.53, 0.012), onCoat(s * 0.74, 0.38, 0.014), onCoat(s * 1.15, 0.24, 0.014), onCoat(s * 1.9, 0.2, 0.012)], 0.05, 0.016, [s * 0.9, 0.1, -0.35], 30);
  return build([
    part(shell, COAT, { surf: 'cloth', paint: (p, c) => { c.lerp(new THREE.Color(LINING), clamp((0.0 - p.y) * 3.4) * 0.45); } }),
    part(warp(lathe([[0.336, -0.125], [0.343, -0.112], [0.338, -0.095]], 56), (p) => { const a = Math.atan2(p.x, p.z), k = 1 + 0.035 * Math.sin(a * 9 + 0.6) * 0.95; p.x *= k * 1.008; p.z *= k * 0.857; }), COAT_D, { surf: 'cloth' }),
    part(ribbon([onCoat(0, -0.12, 0.006), onCoat(0, 0.02, 0.006), onCoat(0, 0.16, 0.004), onCoat(0, 0.32, 0.006), onCoat(0, 0.46, 0.006), onCoat(0, 0.56, 0.006)], 0.062, 0.014), COAT_D, { surf: 'cloth' }),
    ...[0.06, 0.25, 0.345, 0.44].flatMap((y) => button(0, y)),
    ...pocket(-0.62, 0.38, 0.115, 0.1), ...pocket(0.62, 0.38, 0.115, 0.1), ...pocket(-0.72, 0.02, 0.15, 0.13), ...pocket(0.72, 0.02, 0.15, 0.13),
    // Belt, buckle, loops and a leather pouch.
    part(warp(lathe([[0.284, 0.128], [0.297, 0.13], [0.297, 0.186], [0.284, 0.188]], 48, false), (p) => { p.z *= 0.862; }), LEATHER, { surf: 'leather' }),
    ...[-1, 1].map((k) => part(box(0.012, 0.075, 0.016), BRASS, { at: [k * 0.042, 0.158, 0.262], surf: 'metal' })), ...[-1, 1].map((k) => part(box(0.09, 0.012, 0.016), BRASS, { at: [0, 0.158 + k * 0.033, 0.262], surf: 'metal' })), part(box(0.055, 0.009, 0.014), BRASS, { at: [0.018, 0.158, 0.27], surf: 'metal' }),
    ...[-1.1, 1.1, 2.4, -2.4].map((a) => part(puff(0.03, 0.085, 0.018), COAT_D, { at: onCoat(a, 0.158, 0.02), rot: [0, a, 0], surf: 'cloth' })),
    part(puff(0.13, 0.13, 0.075, 0.3), LEATHER, { at: onCoat(1.5, 0.09, 0.045), rot: [0, 1.5, 0], surf: 'leather' }), part(puff(0.14, 0.065, 0.085, 0.3), 0x704a2e, { at: onCoat(1.5, 0.135, 0.046), rot: [0, 1.5, 0], surf: 'leather' }), part(sphere(0.012), BRASS, { at: onCoat(1.5, 0.108, 0.092), surf: 'metal' }),
    // Enamel canteen on the other hip.
    part(lathe([[0, -0.035], [0.055, -0.034], [0.078, -0.015], [0.078, 0.015], [0.055, 0.034], [0, 0.035]], 28), 0x5f7a6c, { at: onCoat(-1.5, 0.07, 0.045), rot: [0, 0, 1.57], surf: 'cloth' }), part(cyl(0.018, 0.02, 0.035, 8), 0x9aa3a7, { at: onCoat(-1.5, 0.16, 0.045), surf: 'metal' }), part(torus(0.079, 0.007, 6, 16), LEATHER, { at: onCoat(-1.5, 0.07, 0.045), rot: [0, 1.57, 0], surf: 'leather' }),
    ...[-1, 1].flatMap((s) => [part(strap(s), 0x7a5230, { surf: 'leather' }), part(box(0.058, 0.03, 0.012), BRASS, { at: onCoat(s * 0.725, 0.47, 0.017), rot: [-0.25, s * 0.72, 0], surf: 'metal' })]),
    // Collar points, then a scarf wound twice and knotted.
    ...[-1, 1].map((s) => part(slab([[0, 0], [0.1, 0.02], [0.085, -0.085], [0.03, -0.1]], 0.016, 0.006), COAT_D, { at: [s * 0.01, 0.585, 0.185], rot: [-0.45, s * 0.35, 0], scale: [s, 1, 1], surf: 'cloth' })),
    ...[[0.172, 0.625, 0.06, 0.05, 0], [0.155, 0.675, 0.052, -0.09, 2]].map(([r, y, t, tilt, ph]) => part(warp(new THREE.TorusGeometry(r, t, 14, 48), (p) => {
      const a = Math.atan2(p.y, p.x), d = Math.hypot(p.x, p.y) - r, b = Math.atan2(p.z, d), k = 1 + 0.13 * Math.sin(b * 3 + a * 2 + ph) + 0.05 * Math.sin(b * 5 - a * 4); p.x = Math.cos(a) * (r + d * k); p.y = Math.sin(a) * (r + d * k); p.z *= k;
    }), SCARF, { at: [0, y, 0.005], rot: [1.57 + tilt, 0, 0], surf: 'cloth' })),
    part(puff(0.1, 0.085, 0.075, 0.45), 0xa62f24, { at: [0.045, 0.61, 0.215], rot: [0, 0, 0.35], surf: 'cloth' }), ...tail(0.075, 0.29, 0.22), ...tail(0.03, 0.22, -0.2),
  ]);
}

// --- Head ------------------------------------------------------------------------
const brimLift = (x: number, z: number) => { const r = Math.hypot(x, z), u = clamp((r - 0.24) / 0.24), sx = r ? (x / r) ** 2 : 0; return u * u * (0.125 * sx - 0.045 * (1 - sx)); };
function hat() {
  const shape = (p: THREE.Vector3) => {
    if (p.y < 0.4) p.y += brimLift(p.x, p.z);
    else { const top = clamp((p.y - 0.46) / 0.16), a = Math.atan2(p.x, p.z); // Crease along the crown and a pinch on either side at the front.
      p.y -= top * 0.055 * Math.exp(-((p.x / 0.055) ** 2)) * (p.z > -0.13 ? 1 : 0.4); const pinch = top * 0.17 * Math.exp(-(((Math.abs(a) - 0.75) / 0.35) ** 2)); p.x *= 1 - pinch * 1.4; p.z *= 1 + top * 0.06; }
  };
  const felt = warp(lathe([[0, 0.625], [0.1, 0.63], [0.165, 0.615], [0.2, 0.57], [0.222, 0.48], [0.24, 0.4], [0.252, 0.365], [0.29, 0.352], [0.38, 0.35], [0.475, 0.35], [0.483, 0.343], [0.475, 0.335], [0.38, 0.334], [0.25, 0.335]], 64), shape);
  const edge: P3[] = Array.from({ length: 40 }, (_, i) => { const a = (i / 40) * 6.283, x = Math.sin(a) * 0.478, z = Math.cos(a) * 0.478; return [x, 0.343 + brimLift(x, z), z]; });
  const stitch = Array.from({ length: 46 }, (_, i) => { const a = (i / 46) * 6.283, x = Math.sin(a) * 0.45, z = Math.cos(a) * 0.45; return part(box(0.032, 0.006, 0.007), 0xc99a62, { at: [x, 0.352 + brimLift(x, z), z], rot: [0, a, 0], surf: 'cloth' }); });
  const vane = new THREE.Shape(); vane.moveTo(0, 0); vane.bezierCurveTo(0.05, 0.05, 0.055, 0.16, 0.005, 0.3); vane.bezierCurveTo(-0.045, 0.18, -0.04, 0.06, 0, 0);
  return [
    part(felt, HAT, { surf: 'leather', paint: (p, c) => { c.multiplyScalar(0.86 + 0.24 * clamp((p.y - 0.34) / 0.25)); } }), part(tube(edge, 0.011, 90, true), 0x5f3c20, { surf: 'leather' }), ...stitch,
    part(lathe([[0.247, 0.375], [0.252, 0.38], [0.24, 0.432], [0.234, 0.434]], 48, false), SCARF, { surf: 'cloth' }), ...[0.383, 0.427].map((y) => part(torus(y < 0.4 ? 0.251 : 0.241, 0.004, 6, 24), 0x7d2219, { at: [0, y, 0], rot: [1.57, 0, 0], surf: 'cloth' })),
    // A jay feather and an old coin tucked in the band.
    part(slab(vane, 0.01, 0.004), 0x4f9aa3, { at: [0.235, 0.4, 0.075], rot: [0.12, 1.15, -0.55], surf: 'cloth', sway: 0.004, paint: (p, c) => { if (Math.sin(p.y * 95 + Math.abs(p.x) * 60) > 0.35) c.set(0x24475a); if (p.y > 0.24) c.set(0xf4eedd); } }),
    part(tube([[0, -0.03, 0], [0.004, 0.13, 0.004], [0.004, 0.285, 0]], 0.0065, 8, false, 5), CREAM, { at: [0.235, 0.4, 0.075], rot: [0.12, 1.15, -0.55], surf: 'plain', sway: 0.004 }),
    part(cyl(0.034, 0.034, 0.012, 12), BRASS, { at: [-0.12, 0.408, 0.217], rot: [1.5, 0, 0.5], surf: 'metal' }), part(torus(0.027, 0.004, 6, 12), 0xb8923a, { at: [-0.123, 0.409, 0.224], rot: [0, -0.5, 0], surf: 'metal' }),
  ];
}
function face() {
  const skull = warp(new THREE.SphereGeometry(0.25, 48, 36), (p) => { const puffy = Math.exp(-(((p.y + 0.075) / 0.1) ** 2)); p.x *= 1 + 0.075 * puffy; p.z *= 0.95 + 0.035 * puffy * (p.z > 0 ? 1 : 0); p.y *= 1.02; });
  const strand = (a: number, y0: number, y1: number, r: number, flick: number) => { const q = (y: number, k: number): P3 => { const w = 0.262 * Math.sqrt(Math.max(0.12, 1 - ((y - 0.2) / 0.27) ** 2)) * k; return [Math.sin(a) * w, y, Math.cos(a) * w * 0.98 - 0.012]; }; return part(lock([q(y0, 1), q((y0 + y1) / 2, 1.04), q(y1 + 0.03, 1.02), q(y1, 1 + flick)], r), HAIR, { surf: 'straw', paint: (p, c) => { c.multiplyScalar(0.8 + 0.5 * Math.abs(Math.sin(a * 7)) + (p.y < y1 + 0.05 ? 0.12 : 0)); } }); };
  const back = Array.from({ length: 27 }, (_, i) => { const a = 1.5 + (i / 26) * 3.28; return strand(a, 0.35, 0.02 + (i % 3) * 0.035 + Math.abs(a - 3.14) * 0.035, 0.046, 0.13 + (i % 4) * 0.06); });
  return [
    part(skull, SKIN, { at: [0, 0.2, 0], surf: 'skin', paint: (p, c) => { const d = Math.hypot((Math.abs(p.x) - 0.145) / 0.062, (p.y + 0.052) / 0.045); if (p.z > 0) c.lerp(BLUSH, 0.62 * Math.exp(-d * d)); c.multiplyScalar(1 - 0.25 * clamp((p.y - 0.07) * 9) - 0.18 * clamp((-p.y - 0.13) * 8)); } }),
    part(sphere(0.046, 12, 10), 0xdf9474, { at: [0, 0.172, 0.246], scale: [1.06, 0.9, 0.92], surf: 'skin' }),
    part(tube([[-0.05, 0.112, 0.216], [-0.026, 0.096, 0.227], [0, 0.0915, 0.23], [0.026, 0.096, 0.227], [0.05, 0.112, 0.216]], 0.0062, 14), 0x7d3a2a, { surf: 'plain' }),
    ...[-1, 1].flatMap((s) => [
      part(sphere(0.062, 12, 10), 0xe0a07a, { at: [s * 0.258, 0.185, -0.005], scale: [0.55, 1.05, 0.85], surf: 'skin' }), part(torus(0.036, 0.012, 8, 12), 0xd08a66, { at: [s * 0.283, 0.188, 0.012], rot: [0, s * 1.35, 0], scale: [0.85, 1.1, 1], surf: 'skin' }),
      part(lock([[s * 0.05, 0.293, 0.232], [s * 0.09, 0.308, 0.222], [s * 0.135, 0.29, 0.2]], 0.013, 0.6), HAIR, { surf: 'straw' }), part(sphere(0.007), 0xc07f5c, { at: [s * 0.062, 0.156, 0.234], surf: 'skin' }), part(sphere(0.006), 0xc07f5c, { at: [s * 0.087, 0.168, 0.226], surf: 'skin' }),
    ]),
    part(sphere(0.25, 16, 12), 0x55301b, { at: [0, 0.215, -0.04], scale: [1.03, 1, 1], surf: 'straw' }), ...back,
    ...[-0.75, -0.45, -0.12, 0.2, 0.5, 0.8].map((a, i) => strand(a, 0.37, 0.285 + (i % 2) * 0.018, 0.034, 0.06)),
  ];
}
const eyes = () => build([-1, 1].flatMap((s) => [
  part(sphere(0.037, 14, 12), INK, { at: [s * 0.09, 0, 0.212], scale: [0.86, 1.22, 0.55], rot: [0, s * 0.32, 0], surf: 'gloss' }),
  part(sphere(0.0115), 0xffffff, { at: [s * 0.09 + 0.011, 0.017, 0.233], surf: 'gloss' }), part(sphere(0.0055), 0xffffff, { at: [s * 0.09 - 0.01, -0.017, 0.2325], surf: 'gloss' }),
]));

// --- Limbs, modelled at full length along +y with the bend facing +z -----------------
const crease = (g: THREE.BufferGeometry, amount: number, rate: number) => warp(g, (p) => { const a = Math.atan2(p.x, p.z), k = 1 + amount * Math.sin(p.y * rate + Math.sin(a * 2) * 1.4 + a); p.x *= k; p.z *= k; });
const ARM = 0.27, LEG = 0.275;
const patch = (y: number, z: number, w: number, h: number) => [part(sphere(1, 12, 10), 0x7a5230, { at: [0, y, z], scale: [w, h, 0.022], surf: 'leather' }), ...Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * 6.283; return part(sphere(0.006), 0xd9b27a, { at: [Math.cos(a) * w * 0.84, y + Math.sin(a) * h * 0.84, z + 0.012], surf: 'cloth' }); })];
const upperArm = () => build([part(crease(lathe([[0, -0.06], [0.06, -0.05], [0.096, 0], [0.1, 0.07], [0.09, 0.17], [0.092, 0.25], [0.07, 0.3], [0, 0.315]], 24), 0.035, 60), COAT, { surf: 'cloth' }), part(torus(0.099, 0.006, 6, 12), COAT_D, { at: [0, 0.03, 0], rot: [1.57, 0, 0], surf: 'cloth' }), ...patch(0.262, 0.082, 0.05, 0.062)]);
export const foreArm = () => build([part(crease(lathe([[0, -0.05], [0.07, -0.035], [0.09, 0.02], [0.082, 0.12], [0.08, 0.2], [0.06, 0.24]], 24), 0.035, 70), COAT, { surf: 'cloth' }), part(lathe([[0.078, 0.165], [0.094, 0.17], [0.098, 0.235], [0.09, 0.243], [0.06, 0.24]], 24, false), COAT_D, { surf: 'cloth' }), part(cyl(0.013, 0.013, 0.012, 8), BRASS, { at: [0, 0.205, 0.1], rot: [1.57, 0, 0], surf: 'metal' })]);
/** Gloved fist closed around +y, with the wrist on the -z side. */
export const fist = (s: number) => build([
  part(puff(0.105, 0.125, 0.085, 0.42), GLOVE, { at: [0, 0, -0.045], surf: 'leather' }), part(lathe([[0.05, 0], [0.056, 0.03], [0.076, 0.085], [0.07, 0.09], [0.04, 0.03]], 20), GLOVE, { at: [0, 0, -0.06], rot: [-1.57, 0, 0], surf: 'leather' }), part(torus(0.058, 0.008, 8, 12), LEATHER, { at: [0, 0, -0.09], surf: 'leather' }),
  ...[-0.046, -0.0155, 0.0155, 0.046].map((y, i) => part(tube([[s * -0.05, y, -0.035], [s * -0.058, y, 0.015], [s * -0.03, y, 0.047], [s * 0.02, y, 0.048], [s * 0.042, y * 0.95, 0.018 - (i === 3 ? 0.008 : 0)]], 0.0185 - Math.abs(i - 1.3) * 0.0012, 12, false, 9), GLOVE, { surf: 'leather' })),
  ...[-0.046, -0.0155, 0.0155, 0.046].map((y) => part(sphere(0.0185), GLOVE, { at: [s * 0.042, y * 0.95, 0.016], surf: 'leather' })),
  part(tube([[s * 0.045, 0.02, -0.05], [s * 0.066, 0.052, -0.015], [s * 0.045, 0.064, 0.03]], 0.021, 10, false, 9), GLOVE, { surf: 'leather' }), part(sphere(0.021), GLOVE, { at: [s * 0.045, 0.064, 0.03], surf: 'leather' }),
]);
const thighMesh = (patched: boolean) => build([part(crease(lathe([[0, -0.07], [0.09, -0.06], [0.13, 0], [0.125, 0.1], [0.108, 0.2], [0.1, 0.27], [0.08, 0.31], [0, 0.325]], 24), 0.025, 50), TROUSER, { surf: 'cloth' }), ...(patched ? patch(0.262, 0.088, 0.056, 0.066) : [])]);
const shinMesh = () => build([part(crease(lathe([[0, -0.05], [0.08, -0.035], [0.103, 0.02], [0.1, 0.12], [0.106, 0.2], [0.112, 0.245], [0.095, 0.275], [0.06, 0.28]], 24), 0.035, 64), TROUSER, { surf: 'cloth' })]);
function boot() {
  const last = new THREE.Shape(); last.moveTo(-0.075, -0.09); last.bezierCurveTo(-0.075, -0.135, 0.075, -0.135, 0.075, -0.09); last.bezierCurveTo(0.07, 0.02, 0.105, 0.07, 0.1, 0.16); last.bezierCurveTo(0.09, 0.265, -0.09, 0.265, -0.1, 0.16); last.bezierCurveTo(-0.105, 0.07, -0.07, 0.02, -0.075, -0.09);
  const mud = (p: THREE.Vector3, c: THREE.Color) => { c.lerp(new THREE.Color(0x7a5a3a), clamp((0.06 - p.y) * 9) * 0.55); };
  return build([
    part(slab(last, 0.036, 0.008), SOLE, { at: [0, 0.018, 0], rot: [1.57, 0, 0], scale: [1, 1, -1], surf: 'rubber' }), part(box(0.15, 0.03, 0.1), SOLE, { at: [0, 0.006, -0.065], surf: 'rubber' }), part(slab(last, 0.012, 0.004), 0xc99a62, { at: [0, 0.041, 0], rot: [1.57, 0, 0], scale: [0.985, 0.985, -1], surf: 'leather' }),
    part(warp(new THREE.SphereGeometry(1, 28, 20), (p) => { p.y = p.y < -0.25 ? -0.25 : p.y; p.set(p.x * 0.098, 0.066 + p.y * (0.085 + (p.z < 0 ? 0.02 : 0)), 0.075 + p.z * 0.168); }), BOOT, { surf: 'leather', paint: mud }), part(warp(new THREE.SphereGeometry(1, 24, 16), (p) => { p.y = Math.max(-0.2, p.y); p.set(p.x * 0.1, 0.062 + p.y * 0.066, 0.165 + p.z * 0.085); }), 0x6e4730, { surf: 'leather', paint: mud }),
    part(lathe([[0.082, 0.05], [0.087, 0.1], [0.083, 0.17], [0.09, 0.225], [0.098, 0.235], [0.094, 0.247], [0.08, 0.24]], 28), BOOT, { at: [0, 0, -0.03], surf: 'leather', paint: mud }), part(torus(0.093, 0.013, 8, 14), 0x8a6040, { at: [0, 0.236, -0.03], rot: [1.57, 0, 0], surf: 'leather' }),
    part(ribbon([[0, 0.12, 0.13], [0, 0.155, 0.08], [0, 0.21, 0.062], [0, 0.265, 0.07]], 0.07, 0.014), 0x7a5236, { surf: 'leather' }),
    ...[[0.128, 0.125], [0.152, 0.092], [0.182, 0.074], [0.212, 0.069]].flatMap(([y, z]) => [part(tube([[-0.042, y - 0.006, z - 0.01], [0, y + 0.004, z + 0.012], [0.042, y - 0.006, z - 0.01]], 0.0065, 8, false, 6), CREAM, { surf: 'cloth' }), ...[-1, 1].map((s) => part(sphere(0.008), BRASS, { at: [s * 0.044, y - 0.006, z - 0.008], surf: 'metal' }))]),
    ...[-1, 1].map((s) => part(tube([[0, 0.222, 0.078], [s * 0.03, 0.245, 0.09], [s * 0.042, 0.22, 0.092], [0, 0.22, 0.082]], 0.0055, 12, false, 6), CREAM, { surf: 'cloth' })),
  ]);
}

// --- Packs -----------------------------------------------------------------------
function packMesh(level: 0 | 1 | 2) {
  const c = [0x6f7d4e, 0x8a6a42, 0x3f6470][level], dark = [0x55613b, 0x6b4f30, 0x2f4d57][level], w = [0.34, 0.42, 0.48][level], h = [0.36, 0.46, 0.58][level], d = [0.18, 0.23, 0.28][level], y = [0.32, 0.36, 0.42][level], z = -0.235 - d / 2, top = y + h / 2, back = z - d / 2;
  const roll = (at: P3, r: number, len: number, color: number) => [part(cyl(r, r, len, 12), color, { at, rot: [0, 0, 1.57], surf: 'cloth' }), ...[-1, 1].flatMap((s) => [part(tube(Array.from({ length: 22 }, (_, i): P3 => { const a = i * 0.72, q = r * (0.98 - i * 0.041); return [at[0] + s * len * 0.5, at[1] + Math.sin(a) * q, at[2] + Math.cos(a) * q]; }), 0.008, 60, false, 5), dark, { surf: 'cloth' }), part(torus(r + 0.004, 0.011, 8, 14), LEATHER, { at: [at[0] + s * len * 0.28, at[1], at[2]], rot: [0, 1.57, 0], surf: 'leather' })])];
  const strap = (x: number) => [part(ribbon([[x, top + 0.02, z + d * 0.2], [x, top + 0.035, z], [x, top - 0.005, back - 0.02], [x, y + 0.04, back - 0.032], [x, y - h * 0.2, back - 0.028]], 0.034, 0.012), LEATHER, { surf: 'leather' }), part(box(0.05, 0.036, 0.012), BRASS, { at: [x, y + 0.02, back - 0.04], surf: 'metal' })];
  return build([
    part(puff(w, h, d, 0.38), c, { at: [0, y, z], jitter: 0.012, surf: 'cloth' }), part(warp(puff(w + 0.025, h * 0.42, d + 0.045, 0.32), (p) => { if (p.y < 0) p.z -= p.y * 0.12; }), dark, { at: [0, top - h * 0.14, z - 0.006], jitter: 0.01, surf: 'cloth' }),
    part(puff(w * 0.6, h * 0.36, 0.09, 0.35), c, { at: [0, y - h * 0.24, back - 0.03], surf: 'cloth' }), part(puff(w * 0.63, h * 0.13, 0.1, 0.3), dark, { at: [0, y - h * 0.09, back - 0.032], surf: 'cloth' }), part(sphere(0.013), BRASS, { at: [0, y - h * 0.12, back - 0.086], surf: 'metal' }),
    ...strap(-w * 0.27), ...strap(w * 0.27), part(tube([[-0.05, top + 0.01, z], [-0.04, top + 0.06, z], [0.04, top + 0.06, z], [0.05, top + 0.01, z]], 0.011, 14), LEATHER, { surf: 'leather' }),
    ...[-1, 1].map((s) => part(puff(0.075, h * 0.42, d * 0.7, 0.4), dark, { at: [s * (w / 2 + 0.022), y - h * 0.18, z], surf: 'cloth' })),
    ...roll([0, level ? top + 0.09 : y - h / 2 - 0.055, z + 0.01], [0.055, 0.082, 0.092][level], w + 0.13, 0xc7b083),
    // Things that would not fit inside.
    ...(level > 0 ? [part(lathe([[0, 0], [0.045, 0], [0.048, 0.07], [0.043, 0.07], [0.04, 0.008], [0, 0.008]], 20, false), 0x9fb6bf, { at: [-w * 0.33, y - h * 0.42, back - 0.07], surf: 'paint' }), part(torus(0.022, 0.006, 6, 10), 0x9fb6bf, { at: [-w * 0.33 - 0.055, y - h * 0.42 + 0.035, back - 0.07], surf: 'paint' }), part(cyl(0.022, 0.022, 0.32, 8), 0xe8d9b0, { at: [w / 2 + 0.025, y + 0.09, z - 0.02], rot: [0.12, 0, -0.08], surf: 'plain' })] : []),
    ...(level > 1 ? [
      ...[-1, 1].map((s) => part(cyl(0.013, 0.013, h + 0.22, 8), 0x9aa3a7, { at: [s * w * 0.42, y + 0.02, z + d / 2 + 0.012], surf: 'metal' })),
      ...[0, 1, 2].map((i) => part(torus(0.07 - i * 0.004, 0.013, 8, 14), 0xc9a56a, { at: [w / 2 + 0.075, y - 0.05, z - 0.03 + i * 0.022], surf: 'straw' })),
      part(cyl(0.032, 0.036, 0.09, 12), 0xffdf94, { at: [-w / 2 - 0.085, y - 0.06, z - 0.03], surf: 'lamp' }), ...[-0.055, 0.055].map((o) => part(cyl(0.04, 0.044, 0.024, 12), 0xb8372a, { at: [-w / 2 - 0.085, y - 0.06 + o, z - 0.03], surf: 'paint' })), part(torus(0.034, 0.005, 6, 10), 0x35403f, { at: [-w / 2 - 0.085, y + 0.03, z - 0.03] }),
    ] : []),
  ]);
}

/** Procedurally animated treasure hunter. Two-part limbs are posed between joints instead of using a skeleton. */
export class Character {
  readonly group = new THREE.Group();
  private torso = new THREE.Group();
  private head = new THREE.Group();
  private eyes = mesh(eyes(), false);
  private legs: { thigh: THREE.Mesh; shin: THREE.Mesh; boot: THREE.Mesh }[] = [];
  private arms: { upper: THREE.Mesh; fore: THREE.Mesh; hand: THREE.Mesh }[] = [];
  private pack: THREE.Mesh | null = null;
  private detector = new THREE.Group();
  private shaft: THREE.Mesh; private handle = new THREE.Group(); private coil = new THREE.Group(); private led!: THREE.MeshBasicMaterial;
  private digger = new THREE.Group();
  private screw: THREE.Object3D | null = null;
  private walk = 0; private yaw = 0; private swing = 0; private t = 0; private digSide = 1; private blink = 2;
  private digDef: DiggerDef | null = null;
  private pan: THREE.Mesh | null = null; private crouch = 0;

  constructor() {
    this.torso.add(mesh(coat()));
    this.head.add(mesh(build([...face(), ...hat()])), this.eyes); this.eyes.position.y = 0.222;
    this.head.position.y = 0.68; this.torso.add(this.head); this.torso.position.y = 0.66;
    this.group.add(this.torso);
    for (let i = 0; i < 2; i++) {
      const leg = { thigh: mesh(thighMesh(i === 1)), shin: mesh(shinMesh()), boot: mesh(boot()) }, arm = { upper: mesh(upperArm()), fore: mesh(foreArm()), hand: mesh(fist(i ? 1 : -1)) };
      this.group.add(leg.thigh, leg.shin, leg.boot, arm.upper, arm.fore, arm.hand);
      this.legs.push(leg); this.arms.push(arm);
    }
    this.shaft = mesh(buildShaft());
    this.detector.add(this.shaft, this.handle, this.coil);
    this.group.add(this.detector, this.digger);
  }

  setPack(level: 0 | 1 | 2) {
    if (this.pack) { this.torso.remove(this.pack); this.pack.geometry.dispose(); }
    this.pack = mesh(packMesh(level)); this.torso.add(this.pack);
  }

  setDetector(d: DetectorDef) {
    const { group, led } = buildCoil(d);
    this.coil.clear(); this.coil.add(group); this.led = led; this.handle.clear(); this.handle.add(buildHandle(d));
  }

  setDigger(d: DiggerDef) {
    const { group, screw } = buildDigger(d);
    this.digDef = d; this.digger.clear(); this.digger.add(group); this.screw = screw;
  }

  setPan(d: PanDef) { this.pan = mesh(buildPan(d)); this.pan.scale.setScalar(d.tier === 3 ? 0.27 : 0.23); this.group.add(this.pan); }

  update(dt: number, p: Pose) {
    this.t += dt;
    const g = this.group; g.position.set(p.x, p.y, -1.15);
    const speed = Math.abs(p.vx);
    this.walk += speed * dt * 3.6; this.swing = damp(this.swing, clamp(speed / 2.5), 12, dt);
    const digging = p.tool === 'dig' && !!p.dig;
    if (digging && Math.abs(p.dig!.x - p.x) > 0.12) this.digSide = Math.sign(p.dig!.x - p.x);
    const face = digging ? this.digSide : p.facing;
    this.yaw = damp(this.yaw, face * 1.02, 11, dt);
    const s = Math.sin(this.yaw), c = Math.cos(this.yaw);
    const stroke = digging ? p.stroke : 0;
    // Stroke curve: wind up, then plunge.
    const plunge = stroke < 0.45 ? 1 - stroke / 0.45 : (stroke - 0.45) / 0.55;
    const bob = Math.abs(Math.sin(this.walk)) * 0.05 * this.swing + Math.sin(this.t * 2.2) * 0.008;
    this.crouch = damp(this.crouch, p.pan === 'scoop' || p.pan === 'wash' ? 1 : 0, 8, dt);
    const drop = this.crouch * 0.24;
    const lean = drop * 1.3 + (digging ? 0.3 + plunge * 0.24 : this.swing * 0.12 + (p.climbing ? 0.35 : 0));
    const hop = p.cheer > 0 ? Math.abs(Math.sin(p.cheer * 9)) * 0.22 : 0;
    this.torso.position.y = 0.66 + bob + hop - (digging ? 0.05 + plunge * 0.07 : 0) - drop;
    this.torso.rotation.set(lean, this.yaw, 0, 'YXZ');
    this.head.rotation.set(digging ? 0.15 : p.sweeping ? 0.28 : -lean * 0.6, p.sweeping ? Math.sin(this.t * 4.2) * 0.18 : -this.yaw * 0.25, Math.sin(this.t * 1.1) * 0.03);

    this.blink -= dt; if (this.blink < -0.13) this.blink = 1.6 + ((this.t * 7.3) % 3.4);
    this.eyes.scale.y = this.blink < 0 ? 0.12 : p.cheer > 0 ? 0.45 : 1;

    const local = (x: number, y: number, z: number) => v().set(x * c + z * s, y, -x * s + z * c);
    const front = local(0, 0, 1), knee = v();
    this.legs.forEach(({ thigh, shin, boot }, i) => {
      const side = i ? 0.12 : -0.12, ph = this.walk + i * Math.PI;
      const step = Math.sin(ph) * 0.3 * this.swing, lift = Math.max(0, Math.cos(ph)) * (p.climbing ? 0.3 : 0.15) * this.swing;
      const stance = digging ? (i ? 0.17 : -0.12) : (i ? 0.1 : -0.1) * this.crouch;
      const foot = local(side, lift + hop, step + stance), hip = local(side * 0.8, 0.7 + bob + hop - drop, -drop * 0.25);
      boot.position.copy(foot); boot.rotation.set(-lift * 1.2, this.yaw, 0, 'YXZ');
      const ankle = foot.clone().add(v().set(0, 0.19, 0)); joint(hip, ankle, LEG, front, knee); span(thigh, hip, knee, front, LEG); span(shin, knee, ankle, front, LEG);
    });

    const shoulder = (i: number) => this.torso.localToWorld(v().set(i ? 0.24 : -0.24, 0.5, 0)).sub(g.position);
    this.torso.updateMatrixWorld(true);
    const hold = [front.clone(), front.clone()];
    let h0 = local(-0.32, 0.7 + bob, Math.sin(this.walk) * 0.25 * this.swing + 0.05), h1 = local(0.32, 0.7 + bob, -Math.sin(this.walk) * 0.25 * this.swing + 0.05);

    this.detector.visible = p.tool === 'detector';
    this.digger.visible = p.tool === 'dig';
    if (p.tool === 'detector') {
      const coil = p.coil.clone().sub(g.position); coil.y += 0.07;
      const grip = local(0.16, 0.94 + bob, 0.3).lerp(coil, 0.06);
      this.coil.position.copy(coil); this.coil.rotation.y = Math.sin(this.t * 4.2) * 0.2;
      stretch(this.shaft, coil.clone().add(v().set(0, 0.1, 0)), grip.clone().add(grip.clone().sub(coil).multiplyScalar(0.22)));
      h1 = grip; const rod = grip.clone().sub(coil);
      this.handle.position.copy(grip); orient(this.handle, rod, UP); hold[1].copy(rod);
      this.led.color.setHSL(0.09, 1, p.sweeping ? lerp(0.18, 0.72, p.signal) : 0.1);
    } else if (p.tool === 'dig' && this.digDef) {
      const d = this.digDef, long = d.id === 's1' ? 0.42 : d.id === 's5' ? 1.36 : d.id === 's6' ? 1.55 : 1.22;
      let tip: THREE.Vector3;
      if (p.dig) {
        tip = p.dig.clone().sub(g.position);
        const raise = d.powered ? 0.02 + 0.05 * Math.sin(this.t * 40) : (1 - plunge);
        if (d.id === 's6') tip.y += 0.5 * (1 - plunge); else if (d.powered) tip.y += raise; else tip.add(local(0.05, 0.42 * raise, -0.22 * raise));
      } else tip = local(0.25, 0.16 + bob, 0.45);
      let top = local(0.12, 1.02 - plunge * 0.12, 0.16);
      if (d.powered && p.dig) top = tip.clone().add(v().set(0, 1, 0));
      const dir = top.clone().sub(tip).normalize();
      this.digger.position.copy(tip);
      this.digger.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
      if (this.screw && p.dig) this.screw.rotation.y -= dt * 26;
      hold[0].copy(dir); hold[1].copy(dir); const at = (k: number) => tip.clone().addScaledVector(dir, k);
      h1 = at(long); h0 = d.id === 's1' ? h0 : at(long * (d.powered ? 0.98 : 0.55));
      if (d.powered) { h0.x -= 0.25; h1.x += 0.25; }
      // Arms cannot stretch forever; let go gracefully if the bite is far away.
      for (const [h, i] of [[h0, 0], [h1, 1]] as const) { const sh = shoulder(i), off = h.clone().sub(sh); if (off.length() > 0.95) h.copy(sh).addScaledVector(off.normalize(), 0.95); }
    }
    if (this.pan && p.pan) {
      const { pan } = this, r = pan.scale.x, a = p.swirl ?? 0;
      if (p.pan === 'wash') {
        pan.position.copy(local(Math.cos(a) * 0.03, 0.42, 0.44 + Math.sin(a) * 0.03)); pan.rotation.set(0.12, this.yaw, 0, 'YXZ');
        const mid = pan.position.clone().add(v().set(0, r * 0.3, 0)); h0 = mid.clone().add(local(-r, 0, -0.02)); h1 = mid.add(local(r, 0, -0.02)); hold[0] = local(0.3, 0, 1); hold[1] = local(-0.3, 0, 1);
      } else {
        const low = p.pan === 'scoop'; h0 = low ? local(-0.36, 0.2, 0.22) : local(-0.36, 0.66 + bob, 0.06 + Math.sin(this.walk) * 0.14 * this.swing);
        pan.position.copy(h0).add(low ? local(-0.02, -0.08, r) : local(-0.03, -r, 0.02)); pan.rotation.set(low ? 0.1 : 0, this.yaw, low ? 0 : 1.45, 'YXZ'); hold[0] = low ? local(1, 0, 0) : local(0, 0, 1);
      }
    }
    if (p.cheer > 0 && p.pan !== 'wash') { h0 = local(-0.4, 1.75 + hop, 0.05); h1 = local(0.4, 1.75 + hop, 0.05); }
    const elbow = v(), wrist = v();
    [h0, h1].forEach((h, i) => {
      const { upper, fore, hand } = this.arms[i], sh = shoulder(i), out = local(i ? 0.75 : -0.75, -0.75, -0.55);
      wrist.copy(h).addScaledVector(v().subVectors(h, sh).normalize(), -0.1); joint(sh, wrist, ARM, out, elbow);
      span(upper, sh, elbow, out, ARM); span(fore, elbow, wrist, out, ARM);
      const reach = v().subVectors(h, elbow).normalize(), grip = p.cheer > 0 && p.pan !== 'wash' ? front : hold[i];
      hand.position.copy(h); orient(hand, grip, reach);
    });
  }
}
