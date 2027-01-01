import * as THREE from 'three';
import type { TreasureDef } from '../../core/types';
import { METALS } from '../../data/treasures';
import { mergeGeometries, toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { box, cyl, ico, lathe, puff, ribbon, slab, sphere, torus, tube, warp } from '../geo';

const DIRT = new THREE.Color(0x4f3a28);

/** Hammered, scratched and soiled surface, worked out per pixel from the object's own coordinates. */
function weather(m: THREE.MeshStandardMaterial, grime: number) {
  const uGrime = { value: grime };
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uGrime = uGrime;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vObj;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvObj = position;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vObj; uniform float uGrime;
      float th(vec3 p) { p = fract(p * .3183 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float tn(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
        return mix(mix(mix(th(i), th(i + vec3(1,0,0)), f.x), mix(th(i + vec3(0,1,0)), th(i + vec3(1,1,0)), f.x), f.y), mix(mix(th(i + vec3(0,0,1)), th(i + vec3(1,0,1)), f.x), mix(th(i + vec3(0,1,1)), th(i + vec3(1,1,1)), f.x), f.y), f.z); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      float soil = smoothstep(.62 - uGrime * .55, .95 - uGrime * .4, tn(vObj * 3.1) * .65 + tn(vObj * 11.) * .35);
      diffuseColor.rgb *= mix(vec3(1.), vec3(.42, .34, .26), soil * .75);`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = clamp(roughnessFactor + (tn(vObj * 7.) - .5) * .22 + soil * .35, .06, 1.);')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      { float h = tn(vObj * 5.) * .028 + tn(vObj * 24.) * .006; vec3 dx = dFdx(vViewPosition), dy = dFdy(vViewPosition);
        vec3 r1 = cross(dy, normal), r2 = cross(normal, dx); float det = dot(dx, r1);
        normal = normalize(abs(det) * normal + sign(det) * (dFdx(h) * r1 + dFdy(h) * r2) * (1. + uGrime * 2.)); }`);
  };
  m.customProgramCacheKey = () => 'treasure';
}

/** River-worn lump, for nuggets and shot. */
function lump(r: number, seed: number): THREE.BufferGeometry {
  const g = new THREE.IcosahedronGeometry(1, 9), p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const a = Math.sin(v.x * 2.7 + seed) * Math.sin(v.y * 3.1 + seed * 2) * Math.sin(v.z * 2.3 + seed * 3), b = Math.sin(v.x * 7 + seed * 5) * Math.sin(v.y * 6.3 + v.z * 5 + seed);
    v.multiplyScalar(r * (1 + a * 0.34 + b * 0.075)); p.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
}

/** Ring of beads, like the edge of a struck coin. */
function beaded(r: number, t: number, beads: number): THREE.BufferGeometry {
  const g = new THREE.TorusGeometry(r, t, 6, beads * 4), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const a = Math.atan2(p.getY(i), p.getX(i)), k = 0.72 + 0.28 * Math.cos(a * beads), cx = Math.cos(a) * r, cy = Math.sin(a) * r;
    p.setXYZ(i, cx + (p.getX(i) - cx) * k, cy + (p.getY(i) - cy) * k, p.getZ(i) * k);
  }
  return g;
}

/** Head in profile, raised from the face of a coin. */
function bust(): THREE.BufferGeometry {
  const s = new THREE.Shape(); s.moveTo(-0.34, -0.56);
  s.quadraticCurveTo(-0.16, -0.36, -0.2, -0.18); s.bezierCurveTo(-0.44, -0.04, -0.46, 0.46, -0.06, 0.54); s.bezierCurveTo(0.2, 0.58, 0.32, 0.4, 0.29, 0.22);
  s.lineTo(0.41, 0.02); s.lineTo(0.3, -0.03); s.lineTo(0.32, -0.12); s.lineTo(0.27, -0.16); s.lineTo(0.28, -0.27); s.quadraticCurveTo(0.12, -0.33, 0.09, -0.28); s.quadraticCurveTo(0.12, -0.44, 0.32, -0.56); s.quadraticCurveTo(0, -0.66, -0.34, -0.56);
  return new THREE.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelOffset: -0.05, bevelSegments: 4, curveSegments: 10 });
}

/** Shiny model for a find. Unit scale: radius of about 1, scaled by `def.size` in the world. */
export function createTreasureModel(def: TreasureDef, condition = 1, env: THREE.Texture | null = null): THREE.Group {
  const g = new THREE.Group();
  const grime = (1 - condition) * 0.6;
  const mats = new Map<string, THREE.MeshStandardMaterial>();
  const mat = (color: number, metal = 0.85, rough = 0.32) => {
    const key = `${color}-${metal}`, gem = rough < 0.25;
    let m = mats.get(key);
    if (!m) { m = new THREE.MeshStandardMaterial({ color: new THREE.Color(color).lerp(DIRT, grime), metalness: metal * (1 - grime * 0.6), roughness: Math.min(1, rough + grime * 0.7), flatShading: gem || def.model === 'foil', envMap: env, envMapIntensity: env ? 0.6 : 1 }); if (!gem) weather(m, grime); mats.set(key, m); }
    return m;
  };
  const M = mat(METALS[def.metal].color);
  const add = (geo: THREE.BufferGeometry, m: THREE.Material = M, at = [0, 0, 0], rot = [0, 0, 0], scale: number | number[] = 1) => {
    const smooth = (m as THREE.MeshStandardMaterial).flatShading ? geo : toCreasedNormals(geo, 0.75);
    const o = new THREE.Mesh(smooth, m);
    o.position.set(at[0], at[1], at[2]); o.rotation.set(rot[0], rot[1], rot[2]);
    if (typeof scale === 'number') o.scale.setScalar(scale); else o.scale.set(scale[0], scale[1], scale[2]);
    o.castShadow = true; g.add(o); return o;
  };
  const gold = mat(0xffc53d), dark = mat(0x33302c, 0.3, 0.7), wood = mat(0x7a4e2c, 0, 0.85);
  const coin = (at = [0, 0, 0], rot = [1.57, 0, 0], s = 1, m: THREE.Material = M) => {
    const face = new THREE.Group(); face.position.set(at[0], at[1], at[2]); face.rotation.set(rot[0] - 1.57, rot[1], rot[2]); face.scale.setScalar(s); g.add(face);
    const put = (geo: THREE.BufferGeometry, z: number) => { const o = add(geo, m, [0, 0, z]); face.add(o); return o; };
    put(cyl(1, 1, 0.16, 32), 0).rotation.x = 1.57;
    put(torus(0.95, 0.07, 8, 32), 0.07); put(torus(0.95, 0.07, 8, 32), -0.07); put(beaded(0.82, 0.04, 44), 0.08); put(bust(), 0.06);
  };
  switch (def.model) {
    case 'coin': coin(); break;
    case 'coins': coin([-0.35, -0.2, 0], [1.4, 0.2, 0], 0.7); coin([0.4, 0.25, -0.2], [1.6, -0.2, 0], 0.6, mat(0xc98a4b)); break;
    case 'ring': {
      add(torus(0.75, 0.15, 18, 44), M, [0, 0, 0], [0, 0, 0], [1, 1, 1.7]); for (const z of [-0.2, 0.2]) add(beaded(0.87, 0.035, 48), M, [0, 0, z]);
      for (let i = 0; i < 18; i++) { const a = (i / 18) * 6.283; add(tube([[-0.07, -0.07, 0], [0, 0.07, 0.01], [0.07, -0.07, 0]], 0.016, 8, false, 5), M, [Math.cos(a) * 0.9, Math.sin(a) * 0.9, 0], [0, 1.57, 0]).rotation.set(1.57, a + 1.57, 0, 'ZYX'); }
    } break;
    case 'gemring': add(torus(0.65, 0.12, 14, 32), M, [0, -0.2, 0]); add(ico(0.34, 0), mat(def.rarity === 'common' ? 0xe9f3ff : 0x2fbf7a, 0.1, 0.08), [0, 0.68, 0]); add(cyl(0.32, 0.16, 0.22, 24), M, [0, 0.47, 0]); add(beaded(0.31, 0.035, 18), M, [0, 0.58, 0], [1.57, 0, 0]); break;
    case 'cap': {
      const cap = mat(0xc0483a, 0.4), cork = mat(0xd9b98a, 0, 0.9), tilt = [1.15, 0, 0.15];
      add(warp(lathe([[0, 0.16], [0.62, 0.16], [0.78, 0.08], [0.88, -0.08], [1.0, -0.22], [0.95, -0.24], [0.8, -0.06], [0, 0.08]], 168), (p) => { const r = Math.hypot(p.x, p.z), k = 1 + 0.06 * Math.cos(Math.atan2(p.z, p.x) * 21) * Math.max(0, (r - 0.7) / 0.3); p.x *= k; p.z *= k; }), cap, [0, 0, 0], tilt);
      const face = new THREE.Group(); face.rotation.set(tilt[0], 0, tilt[2]); g.add(face); const on = (o: THREE.Object3D) => face.add(o);
      on(add(torus(0.52, 0.03, 6, 26), mat(0xf1e4c4, 0.2), [0, 0.165, 0], [1.57, 0, 0])); on(add(slab([[0, 0.34], [0.09, 0.11], [0.33, 0.1], [0.14, -0.05], [0.21, -0.28], [0, -0.14], [-0.21, -0.28], [-0.14, -0.05], [-0.33, 0.1], [-0.09, 0.11]], 0.03, 0.008), mat(0xf1e4c4, 0.2), [0, 0.17, 0], [-1.57, 0, 0])); on(add(cyl(0.76, 0.76, 0.04, 24), cork, [0, 0.03, 0]));
    } break;
    case 'nail': {
      add(warp(new THREE.CylinderGeometry(0.115, 0.05, 1.75, 4, 24), (p) => { p.x += Math.max(0, -p.y - 0.1) ** 2 * 0.22 + Math.sin(p.y * 6) * 0.012; }), M, [0.04, -0.05, 0], [0, 0.5, 0.7]); add(new THREE.ConeGeometry(0.052, 0.26, 4), M, [0.76, -0.6, 0], [0, 0, -2.0]);
      add(lump(0.2, 2.6), M, [-0.56, 0.66, 0], [0, 0, 0.7], [1.75, 0.6, 1.6]); for (let i = 0; i < 6; i++) add(lump(0.06 + (i % 3) * 0.018, i + 1), mat(0x8a4a26, 0.1, 0.95), [-0.36 + i * 0.16, 0.42 - i * 0.18, 0.07 * (i % 2 ? 1 : 0.6)]);
    } break;
    case 'can': {
      const t = new THREE.Group(); t.rotation.set(0.2, 0, 0.3); g.add(t); const on = (o: THREE.Object3D) => t.add(o), dent = (p: THREE.Vector3) => { const d = Math.hypot(p.x - 0.45, p.y - 0.1, p.z - 0.45), k = 1 - 0.3 * Math.exp(-d * d * 7); p.x *= k; p.z *= k; };
      const ribs: [number, number][] = [[0.56, -0.76], [0.64, -0.75], [0.64, -0.7], [0.6, -0.68]]; for (let i = 0; i < 24; i++) ribs.push([0.6 + (i > 4 && i < 19 ? 0 : 0.012 * Math.sin(i * 2.1)), -0.66 + i * 0.0565]); ribs.push([0.6, 0.68], [0.64, 0.7], [0.64, 0.75], [0.57, 0.76]);
      on(add(warp(lathe(ribs, 48, false), dent), M)); on(add(warp(new THREE.CylinderGeometry(0.612, 0.612, 0.82, 48, 16, true), dent), mat(0xb5523c, 0.2, 0.7), [0, 0.0, 0])); on(add(warp(new THREE.CylinderGeometry(0.622, 0.622, 0.2, 48, 6, true), (p) => { p.y += 0.0; dent(p); }), mat(0xf1e4c4, 0.1, 0.7), [0, 0.02, 0])); on(add(cyl(0.57, 0.57, 0.02, 24), M, [0, -0.72, 0])); on(add(cyl(0.55, 0.55, 0.02, 24), dark, [0, 0.6, 0]));
      const lid = add(cyl(0.56, 0.56, 0.025, 28), M, [0.12, 1.12, -0.5], [1.2, 0, 0.1]); on(lid); on(add(torus(0.46, 0.018, 5, 24), M, [0.12, 1.13, -0.47], [-0.37, 0, 0]));
    } break;
    case 'scrap': {
      add(warp(new THREE.BoxGeometry(1.5, 0.07, 0.75, 24, 1, 12), (p) => { p.y += Math.sin(p.x * 2.4) * 0.16 + Math.sin(p.x * 13 + p.z * 5) * 0.012; p.z *= 1 + Math.sin(p.x * 17) * 0.05; }), M, [0, 0, 0], [0.4, 0.2, 0.4]); for (const [x, z] of [[-0.55, 0.22], [-0.55, -0.22], [0.5, 0.2]]) add(cyl(0.07, 0.08, 0.13, 6), mat(0x8a6a50, 0.6, 0.6), [x * 0.92, x * 0.38 + 0.04, z], [0.4, 0.2, 0.4]);
      add(slab([[-0.09, -0.7], [0.09, -0.7], [0.09, 0.4], [0.22, 0.52], [0.2, 0.72], [0.08, 0.62], [-0.02, 0.6], [-0.1, 0.72], [-0.22, 0.56], [-0.09, 0.4]], 0.12, 0.02), M, [0.3, 0.1, 0.2], [0, 0.4, -0.5]);
      const coil: [number, number, number][] = []; for (let i = 0; i < 60; i++) coil.push([Math.cos(i * 0.62) * 0.2, i * 0.0125 - 0.36, Math.sin(i * 0.62) * 0.2]); add(tube(coil, 0.038, 180, false, 7), mat(0x7a5a48, 0.7, 0.6), [-0.42, -0.12, 0.3], [0.5, 0, 0.6]);
    } break;
    case 'hammer': {
      add(lathe([[0, -0.2], [0.3, -0.2], [0.33, -0.17], [0.33, 0.02], [0.27, 0.08], [0.2, 0.14], [0.2, 0.3], [0, 0.3]], 32, false), M, [0.54, 0.55, 0], [0, 0, 1.57]); add(puff(0.44, 0.42, 0.42, 0.2), M, [0.05, 0.55, 0]);
      for (const z of [-0.12, 0.12]) add(tube([[-0.1, 0.62, z * 0.7], [-0.42, 0.62, z], [-0.72, 0.42, z * 1.2], [-0.86, 0.18, z * 1.25]], 0.085, 20, false, 10), M);
      add(warp(new THREE.CylinderGeometry(0.115, 0.14, 1.7, 20, 24), (p) => { const k = 1 + 0.12 * Math.sin((p.y + 0.85) * 3.2); p.x *= k; p.z *= k * 0.78; }), wood, [0.05, -0.4, 0]); for (let i = 0; i < 5; i++) add(torus(0.128, 0.014, 5, 14), mat(0x3a2517, 0, 0.9), [0.05, -0.9 + i * 0.07, 0], [1.57, 0, 0], [1, 0.8, 1]); add(box(0.2, 0.05, 0.05), mat(0x9aa2a6), [0.05, 0.775, 0]);
    } break;
    case 'foil': {
      const crumple = (r: number, k: number) => warp(new THREE.IcosahedronGeometry(r, 5), (p) => { const a = Math.sin(p.x * 9 * k + p.y * 4) + Math.sin(p.y * 11 * k - p.z * 5) + Math.sin(p.z * 10 * k + p.x * 6), q = 1 - Math.abs(a) * 0.13; p.multiplyScalar(q); });
      add(crumple(0.8, 1), M, [0, 0, 0], [0, 0, 0], [1, 0.7, 0.9]); add(crumple(0.46, 1.6), M, [0.5, 0.22, 0.1]); add(warp(new THREE.BoxGeometry(0.9, 0.02, 0.6, 18, 1, 12), (p) => { p.y += Math.sin(p.x * 14 + p.z * 5) * 0.05 + Math.sin(p.z * 17) * 0.04; }), M, [-0.5, 0.2, 0.25], [0.5, 0.3, 0.7]);
    } break;
    case 'watch': {
      const strap = mat(0x5a3a28, 0, 0.8), ivory = mat(0xf4eedd, 0, 0.4), thread = mat(0xd9b98a, 0, 0.9);
      add(lathe([[0, -0.14], [0.5, -0.14], [0.6, -0.08], [0.62, 0.04], [0.58, 0.12], [0.51, 0.15], [0.49, 0.11], [0, 0.11]], 48, false), M, [0, 0, 0], [1.57, 0, 0]); add(cyl(0.49, 0.49, 0.02, 32), ivory, [0, 0, 0.115], [1.57, 0, 0]); add(beaded(0.55, 0.022, 60), M, [0, 0, 0.14]);
      for (let i = 0; i < 12; i++) { const a = i * 0.5236; add(box(i % 3 ? 0.018 : 0.035, i % 3 ? 0.06 : 0.11, 0.015), dark, [Math.sin(a) * 0.41, Math.cos(a) * 0.41, 0.13], [0, 0, -a]); }
      add(slab([[-0.022, -0.06], [0.022, -0.06], [0.03, 0.2], [0, 0.34], [-0.03, 0.2]], 0.012, 0.003), dark, [0, 0, 0.15], [0, 0, 0.25]); add(slab([[-0.026, -0.05], [0.026, -0.05], [0.034, 0.14], [0, 0.23], [-0.034, 0.14]], 0.012, 0.003), dark, [0, 0, 0.145], [0, 0, -1.25]); add(cyl(0.03, 0.03, 0.03, 12), M, [0, 0, 0.165], [1.57, 0, 0]); add(torus(0.08, 0.008, 5, 14), dark, [0, -0.2, 0.13]); add(box(0.01, 0.07, 0.01), dark, [0.01, -0.18, 0.135]);
      add(lathe([[0, 0], [0.07, 0], [0.075, 0.05], [0.07, 0.1], [0, 0.1]], 16), M, [0.62, 0, 0], [0, 0, -1.57]);
      for (const s of [-1, 1]) { for (const x of [-0.27, 0.27]) add(puff(0.09, 0.22, 0.14, 0.4), M, [x, s * 0.62, -0.02]); add(ribbon([[0, s * 0.62, -0.02], [0, s * 0.95, -0.06], [0, s * 1.3, -0.2]], 0.42, 0.07, [1, 0, 0], 12), strap); for (const x of [-0.17, 0.17]) for (let i = 0; i < 7; i++) add(box(0.018, 0.055, 0.012), thread, [x, s * (0.7 + i * 0.085), 0.015 - i * 0.016 - (i > 4 ? (i - 4) * 0.012 : 0)], [-s * 0.18, 0, 0]); }
      for (let i = 0; i < 3; i++) add(cyl(0.022, 0.022, 0.02, 8), dark, [0, -0.86 - i * 0.12, -0.0 - i * 0.045], [1.57, 0, 0]);
    } break;
    case 'compass': {
      const ivory = mat(0xf6eed8, 0, 0.4), red = mat(0xc0392b, 0.1);
      add(lathe([[0, -0.14], [0.68, -0.14], [0.79, -0.08], [0.82, 0.02], [0.79, 0.12], [0.72, 0.15], [0.66, 0.1], [0, 0.1]], 52, false), M, [0, -0.1, 0], [1.57, 0, 0]); add(cyl(0.66, 0.66, 0.02, 36), ivory, [0, -0.1, 0.105], [1.57, 0, 0]); add(beaded(0.77, 0.026, 72), M, [0, -0.1, 0.13]);
      for (let i = 0; i < 32; i++) { const a = i * 0.19635, l = i % 8 === 0 ? 0.1 : i % 4 === 0 ? 0.07 : 0.035; add(box(0.012, l, 0.01), dark, [Math.sin(a) * (0.62 - l / 2), -0.1 + Math.cos(a) * (0.62 - l / 2), 0.12], [0, 0, -a]); }
      for (let i = 0; i < 8; i++) { const l = i % 2 ? 0.26 : 0.42; add(slab([[0, l], [0.05, 0.05], [0, 0]], 0.012, 0.002), dark, [0, -0.1, 0.12], [0, 0, i * 0.7854]); add(slab([[0, l], [0, 0], [-0.05, 0.05]], 0.012, 0.002), M, [0, -0.1, 0.12], [0, 0, i * 0.7854]); }
      add(slab([[-0.05, 0], [0.05, 0], [0, 0.48]], 0.02, 0.004), red, [0, -0.1, 0.16], [0, 0, -0.5]); add(slab([[-0.05, 0], [0.05, 0], [0, 0.48]], 0.02, 0.004), mat(0x33404a, 0.6), [0, -0.1, 0.16], [0, 0, 2.64]); add(sphere(0.045, 10, 8), M, [0, -0.1, 0.18]);
      add(lathe([[0, 0], [0.09, 0], [0.07, 0.07], [0.1, 0.12], [0.08, 0.2], [0, 0.2]], 18), M, [0, 0.68, 0]); add(torus(0.17, 0.035, 8, 18), M, [0, 1.0, 0]);
    } break;
    case 'cup': {
      add(lathe([[0, -0.9], [0.55, -0.9], [0.57, -0.86], [0.5, -0.8], [0.3, -0.74], [0.13, -0.66], [0.1, -0.55], [0.1, -0.2], [0.14, -0.12], [0.36, -0.02], [0.54, 0.14], [0.6, 0.4], [0.63, 0.72], [0.69, 0.87], [0.65, 0.88], [0.57, 0.72], [0.53, 0.4], [0.44, 0.2], [0, 0.1]], 56)); add(lathe([[0.09, -0.08], [0.16, -0.05], [0.18, 0], [0.16, 0.05], [0.09, 0.08]], 28), M, [0, -0.42, 0]); add(beaded(0.55, 0.03, 48), M, [0, -0.86, 0], [1.57, 0, 0]); for (const [r, y] of [[0.645, 0.72], [0.615, 0.42]]) add(beaded(r, 0.022, 56), M, [0, y, 0], [1.57, 0, 0]);
      for (let i = 0; i < 8; i++) { const a = i * 0.7854; add(ico(0.062), mat(i % 2 ? 0xc93655 : 0x2f7fbf, 0.1, 0.1), [Math.sin(a) * 0.63, 0.57, Math.cos(a) * 0.63]); add(torus(0.075, 0.016, 6, 14), M, [Math.sin(a) * 0.625, 0.57, Math.cos(a) * 0.625], [0, a, 0]); }
      for (let i = 0; i < 12; i++) { const a = i * 0.5236; add(tube([[Math.sin(a) * 0.14, -0.1, Math.cos(a) * 0.14], [Math.sin(a) * 0.4, -0.0, Math.cos(a) * 0.4], [Math.sin(a) * 0.57, 0.2, Math.cos(a) * 0.57], [Math.sin(a) * 0.595, 0.33, Math.cos(a) * 0.595]], 0.025, 12, false, 6)); }
      for (const s of [-1, 1]) add(tube([[s * 0.6, 0.3, 0], [s * 0.82, 0.2, 0], [s * 0.95, 0.45, 0], [s * 0.88, 0.72, 0], [s * 0.7, 0.7, 0], [s * 0.72, 0.58, 0]], 0.04, 34, false, 9));
    } break;
    case 'necklace': {
      for (let i = 0; i < 40; i++) { const a = -1.2 + (i / 39) * 5.54, x = Math.cos(a) * 0.72, y = 0.3 + Math.sin(a) * 0.68; add(torus(0.05, 0.016, 6, 9), M, [x, y, 0], [i % 2 ? 1.2 : 0, 0, a + 1.57], [1.35, 1, 1]); }
      add(torus(0.07, 0.022, 6, 12), M, [0.0, -0.36, 0.02]); add(sphere(0.4, 18, 14), M, [0, -0.72, 0.0], [0, 0, 0], [0.92, 1.05, 0.28]); add(beaded(0.37, 0.034, 32), M, [0, -0.72, 0.07], [0, 0, 0], [0.95, 1.06, 1]); add(torus(0.25, 0.018, 6, 24), M, [0, -0.72, 0.1], [0, 0, 0], [0.95, 1.06, 1]);
      add(ico(0.15), mat(0xd4456a, 0.1, 0.1), [0, -0.72, 0.13], [0.3, 0.2, 0], [1, 1.25, 0.7]); for (let i = 0; i < 8; i++) add(sphere(0.028, 8, 6), M, [Math.sin(i * 0.7854) * 0.19, -0.72 + Math.cos(i * 0.7854) * 0.21, 0.13]); add(sphere(0.07, 12, 10), M, [0, -1.18, 0.0]); add(sphere(0.045, 10, 8), M, [0, -1.27, 0]);
    } break;
    case 'tooth': {
      // A hollow crown: four cusps on top, pinched at the neck.
      add(warp(new THREE.SphereGeometry(0.8, 64, 48), (p) => { const x = p.x, z = p.z, top = Math.max(0, p.y); p.x = Math.sign(x) * Math.abs(x) ** 0.8 * 0.95; p.z = Math.sign(z) * Math.abs(z) ** 0.8 * 0.85; if (top) p.y = Math.min(p.y, 0.42 + 0.22 * Math.abs(Math.sin(x * 3.6) * Math.sin(z * 3.9)) - 0.08 * Math.exp(-(x * x + z * z) * 9)); else { const k = 1 + p.y * 0.32; p.x *= k; p.z *= k; p.y = Math.max(p.y, -0.62) + Math.sin(Math.atan2(z, x) * 4) * 0.05; } }), M, [0, 0.05, 0], [0.35, 0.4, 0]);
      add(warp(new THREE.TorusGeometry(0.5, 0.05, 8, 48), (p) => { p.y *= 0.9; p.z += Math.sin(Math.atan2(p.y, p.x) * 4) * 0.05; }), M, [0, -0.52, 0.2], [1.92, 0, 0.4]);
    } break;
    case 'leafgold': {
      const leaf = (at: number[], rot: number, len: number, depth: number) => {
        add(slab([[0, 0], [0.055 * len, 0.3 * len], [0.03 * len, 0.8 * len], [0, len], [-0.03 * len, 0.8 * len], [-0.055 * len, 0.3 * len]], 0.05, 0.012), M, at, [0, at[2] * 2, rot]);
        if (depth) for (let i = 1; i < 7; i++) for (const s of [-1, 1]) { const u = i / 7.5, x = at[0] - Math.sin(rot) * len * u, y = at[1] + Math.cos(rot) * len * u; leaf([x, y, at[2] + s * 0.03 + i * 0.008], rot + s * 0.95, len * (0.46 - u * 0.3), depth - 1); }
      };
      leaf([0.1, -0.95, 0], 0.12, 1.9, 2); leaf([0, -0.6, 0.12], 0.85, 1.1, 1); leaf([0.05, -0.7, -0.1], -0.7, 1.2, 1);
      add(lump(0.26, 2.7), M, [0.08, -0.82, 0.02], [0, 0, 0], [1.3, 0.8, 0.9]); add(ico(0.2, 0), mat(0xe9e4da, 0, 0.3), [-0.16, -0.82, 0.12]);
    } break;
    case 'nugget': add(lump(0.78, 1.3), M, [0, 0, 0], [0.4, 0.3, 0], [1.1, 0.75, 0.8]); add(lump(0.46, 4.1), M, [0.5, 0.2, 0.1]); add(lump(0.4, 2.2), M, [-0.5, -0.12, 0.2]); if (def.metal === 'gold') add(ico(0.2, 0), mat(0xe9e4da, 0, 0.3), [0.2, 0.42, 0.34]); break;
    case 'brooch': {
      add(warp(new THREE.TorusGeometry(0.7, 0.15, 14, 90, 5.2), (p) => { const a = Math.atan2(p.y, p.x), r = Math.hypot(p.x, p.y), k = 0.9 + 0.1 * Math.cos(a * 36), q = 0.7 + (r - 0.7) * k; p.x *= q / r; p.y *= q / r; p.z *= k; }), M, [0, 0, 0], [0, 0, -1]);
      for (const [x, y] of [[0.38, -0.6], [0.69, 0.18]]) { add(sphere(0.2, 18, 14), M, [x, y, 0]); add(beaded(0.19, 0.03, 18), M, [x, y, 0.03]); add(ico(0.08), mat(0xc93655, 0.1, 0.1), [x, y, 0.17]); add(torus(0.09, 0.018, 6, 14), M, [x, y, 0.16]); }
      add(tube([[-0.95, 0.45, 0.17], [-0.3, 0.15, 0.2], [0.5, -0.2, 0.18], [1.0, -0.44, 0.12]], 0.045, 24, false, 9)); add(torus(0.13, 0.035, 8, 18), M, [-0.67, 0.3, 0.12], [0, 1.2, 0]); add(ico(0.13), mat(0x2f7fbf, 0.1, 0.1), [-0.7, -0.05, 0.15]); add(torus(0.14, 0.025, 7, 18), M, [-0.7, -0.05, 0.13]);
      for (let i = 0; i < 5; i++) { const a = 1.0 + i * 0.36; add(tube([[-0.07, 0, 0], [0, 0.07, 0.02], [0.07, 0, 0], [0, -0.07, 0.02]], 0.014, 16, true, 5), M, [Math.cos(a) * 0.7, Math.sin(a) * 0.7, 0.15], [0, 0, a]); }
    } break;
    case 'helmet': {
      add(lathe([[0.72, -0.2], [0.77, -0.1], [0.78, 0.12], [0.7, 0.44], [0.52, 0.68], [0.28, 0.81], [0, 0.85]], 56), Object.assign(M.clone(), { side: THREE.DoubleSide })); add(lathe([[0.76, -0.02], [0.99, -0.1], [1.01, -0.13], [0.98, -0.15], [0.75, -0.08]], 48, false), M); add(torus(0.785, 0.028, 7, 40), M, [0, 0.04, 0], [1.57, 0, 0]); add(beaded(0.775, 0.024, 60), M, [0, 0.14, 0], [1.57, 0, 0]);
      add(tube([[0, 0.5, 0.64], [0, 0.78, 0.34], [0, 0.86, 0], [0, 0.78, -0.34], [0, 0.5, -0.64]], 0.055, 30, false, 8)); const plume = mat(0xb3372c, 0, 0.9), tip = mat(0x7d2019, 0, 0.95);
      for (let i = 0; i < 27; i++) { const a = -1.05 + (i / 26) * 2.1, l = 0.42 + 0.05 * Math.sin(i * 2.4); add(warp(new THREE.BoxGeometry(0.11, l, 0.075, 1, 5, 1), (p) => { p.x *= 1 - 0.3 * Math.abs(p.y / l) ; }), i % 3 ? plume : tip, [Math.sin(i * 5) * 0.008, 0.02 + Math.cos(a) * (0.86 + l / 2), Math.sin(a) * (0.74 + l / 2)], [a, 0, 0]); }
      for (const s of [-1, 1]) { add(slab([[-0.2, 0.36], [0.2, 0.36], [0.24, 0.05], [0.12, -0.32], [-0.02, -0.42], [-0.15, -0.28], [-0.22, 0.02]], 0.05, 0.012), M, [s * 0.74, -0.52, 0.2], [0, 1.57, s * 0.08]); add(torus(0.1, 0.022, 7, 16), M, [s * 0.78, -0.48, 0.2], [0, 1.57, 0]); for (const y of [-0.25, -0.75]) add(sphere(0.035, 8, 6), gold, [s * 0.785, y, 0.2]); }
      add(tube([[-0.62, 0.2, 0.48], [-0.3, 0.32, 0.72], [0, 0.24, 0.8], [0.3, 0.32, 0.72], [0.62, 0.2, 0.48]], 0.035, 30, false, 8), gold);
    } break;
    case 'sword': {
      const t = new THREE.Group(); t.rotation.z = -0.7; t.position.set(-0.3, -0.36, 0); g.add(t); const on = (o: THREE.Object3D) => t.add(o);
      on(add(new THREE.CylinderGeometry(0.075, 0.115, 1.5, 4), M, [0, 0.78, 0], [0, 0, 0], [1, 1, 0.28])); on(add(new THREE.ConeGeometry(0.075, 0.26, 4), M, [0, 1.66, 0], [0, 0, 0], [1, 1, 0.28])); for (const z of [-1, 1]) on(add(box(0.035, 1.05, 0.012), dark, [0, 0.62, z * 0.027]));
      on(add(tube([[-0.42, 0.13, 0], [-0.28, 0.02, 0], [0, 0, 0], [0.28, 0.02, 0], [0.42, 0.13, 0]], 0.055, 26, false, 10), gold)); for (const s of [-1, 1]) on(add(sphere(0.075, 12, 10), gold, [s * 0.43, 0.15, 0])); on(add(puff(0.2, 0.17, 0.15, 0.3), gold, [0, 0, 0])); on(add(ico(0.055), mat(0xc93655, 0.1, 0.1), [0, 0, 0.09]));
      on(add(cyl(0.05, 0.055, 0.42, 14), wood, [0, -0.29, 0])); const wire: [number, number, number][] = []; for (let i = 0; i < 72; i++) wire.push([Math.cos(i * 0.7) * 0.058, -0.1 - i * 0.0053, Math.sin(i * 0.7) * 0.058]); on(add(tube(wire, 0.009, 200, false, 5), gold)); on(add(lathe([[0, -0.1], [0.07, -0.08], [0.11, 0], [0.07, 0.08], [0.05, 0.1], [0, 0.1]], 22), gold, [0, -0.58, 0])); on(add(sphere(0.035, 8, 6), gold, [0, -0.7, 0]));
    } break;
    case 'dagger': {
      add(new THREE.CylinderGeometry(0.13, 0.17, 0.95, 4), M, [0, 0.36, 0], [0, 0, 0], [1, 1, 0.3]); add(new THREE.ConeGeometry(0.13, 0.52, 4), M, [0, 1.095, 0], [0, 0, 0], [1, 1, 0.3]); for (const z of [-1, 1]) add(tube([[0, -0.05, z * 0.05], [0.03, 0.15, z * 0.046], [-0.03, 0.35, z * 0.043], [0.03, 0.55, z * 0.04], [0, 0.7, z * 0.037]], 0.012, 24, false, 5), gold);
      add(tube([[-0.42, -0.08, 0], [-0.34, -0.2, 0], [0, -0.17, 0], [0.34, -0.2, 0], [0.42, -0.08, 0]], 0.065, 26, false, 10)); for (const s of [-1, 1]) add(sphere(0.085, 12, 10), M, [s * 0.42, -0.05, 0]); add(ico(0.07), mat(0x2fbf7a, 0.1, 0.1), [0, -0.17, 0.08]);
      add(lathe([[0, -0.27], [0.1, -0.27], [0.075, -0.18], [0.105, 0], [0.075, 0.2], [0.09, 0.27], [0, 0.27]], 24), wood, [0, -0.5, 0]); for (let i = 0; i < 6; i++) add(torus(0.093, 0.012, 5, 16), gold, [0, -0.67 + i * 0.07, 0], [1.57, 0, 0]); add(lathe([[0, -0.12], [0.08, -0.1], [0.15, 0], [0.09, 0.1], [0, 0.11]], 24), M, [0, -0.86, 0]); add(sphere(0.045, 10, 8), M, [0, -1.0, 0]);
    } break;
    case 'chest': {
      const b = mat(0x8a5428, 0, 0.8), b2 = mat(0x794722, 0, 0.85), iron = mat(0x4a4d50, 0.8, 0.5);
      add(box(1.7, 0.74, 1.0), mat(0x2a1a10, 0, 0.9), [0, -0.32, 0]); for (let i = 0; i < 4; i++) { const y = -0.61 + i * 0.2; for (const s of [-1, 1]) { add(box(1.8, 0.185, 0.07), i % 2 ? b : b2, [0, y, s * 0.52]); add(box(0.07, 0.185, 1.04), i % 2 ? b2 : b, [s * 0.87, y, 0]); } }
      const lid = new THREE.Group(); lid.position.set(0, 0.1, -0.55); lid.rotation.x = -0.95; g.add(lid); const on = (o: THREE.Object3D) => lid.add(o);
      for (let i = 0; i < 9; i++) { const a = 0.16 + (i / 8) * 2.82; on(add(box(1.8, 0.2, 0.06), i % 2 ? b : b2, [0, Math.sin(a) * 0.52, 0.55 - Math.cos(a) * 0.55], [a - 1.57 + 0.0, 0, 0])); }
      for (const s of [-1, 1]) { on(add(new THREE.CylinderGeometry(0.52, 0.52, 0.05, 28, 1, false, -1.57, Math.PI), b2, [s * 0.86, 0, 0.55], [0, 0, 1.57])); on(add(torus(0.57, 0.035, 7, 22, 3.14), iron, [s * 0.6, 0, 0.55], [0, -1.57, 0], [1, 1, 2])); }
      for (const x of [-0.6, 0.6]) { add(box(0.14, 0.82, 0.03), iron, [x, -0.32, 0.565]); add(box(0.14, 0.03, 1.1), iron, [x, -0.73, 0]); for (const y of [-0.62, -0.32, -0.02]) add(sphere(0.03, 8, 6), mat(0x9a9da0), [x, y, 0.585]); } for (const s of [-1, 1]) { for (const z of [-1, 1]) add(box(0.09, 0.82, 0.09), iron, [s * 0.87, -0.32, z * 0.52]); add(tube([[s * 0.92, -0.2, 0.16], [s * 1.0, -0.36, 0.12], [s * 1.0, -0.36, -0.12], [s * 0.92, -0.2, -0.16]], 0.028, 16, false, 7), iron); }
      add(puff(0.32, 0.34, 0.07, 0.3), gold, [0, -0.14, 0.58]); add(cyl(0.045, 0.045, 0.03, 14), dark, [0, -0.1, 0.615], [1.57, 0, 0]); add(box(0.035, 0.11, 0.03), dark, [0, -0.17, 0.612]); add(torus(0.13, 0.014, 6, 20), gold, [0, -0.12, 0.615]);
      const pile = add(lump(0.7, 3.3), gold, [0, -0.08, 0], [0, 0, 0], [1.12, 0.36, 0.62]); pile.castShadow = false;
      for (let i = 0; i < 46; i++) { const a = i * 2.4, r = Math.sqrt((i + 0.5) / 46), x = Math.cos(a) * r * 0.74, z = Math.sin(a) * r * 0.42; add(cyl(0.13, 0.13, 0.03, 18), i % 5 ? gold : mat(0xd8dde0), [x, 0.09 + 0.17 * (1 - r * r) + (i % 3) * 0.014, z], [0.5 * Math.sin(i * 3), 0, 0.5 * Math.cos(i * 5)]); }
      [0x2fbf7a, 0xd4456a, 0x2f7fbf, 0xd4456a, 0x2fbf7a].forEach((c, i) => add(ico(0.09 + (i % 2) * 0.03), mat(c, 0.1, 0.1), [-0.45 + i * 0.22, 0.27 - Math.abs(i - 2) * 0.03, 0.2 - (i % 2) * 0.24], [i, i * 2, 0])); add(tube([[0.35, 0.24, 0.1], [0.5, 0.2, 0.36], [0.58, 0.12, 0.56], [0.56, -0.12, 0.62], [0.48, -0.2, 0.63]], 0.022, 26, false, 6), mat(0xf4eedd, 0.1, 0.3)); for (let i = 0; i < 4; i++) add(cyl(0.13, 0.13, 0.03, 18), gold, [-0.3 + i * 0.24, -0.72 + (i % 2) * 0.03, 0.78 + (i % 2) * 0.12], [0.1 * (i % 2), 0, 0.12]);
    } break;
    case 'hoard': {
      const clay = mat(0xb06a42, 0, 0.9), band = mat(0x6b3a24, 0, 0.9);
      add(warp(lathe([[0, -0.8], [0.32, -0.8], [0.36, -0.74], [0.6, -0.55], [0.77, -0.25], [0.8, 0.02], [0.7, 0.26], [0.54, 0.4], [0.54, 0.46], [0.66, 0.54], [0.62, 0.57], [0.5, 0.48], [0.48, 0.38], [0, 0.3]], 64), (p) => { if (p.y > 0.38) { const a = Math.atan2(p.z, p.x); p.y -= Math.max(0, Math.sin(a * 2 - 0.4) + Math.sin(a * 7) * 0.3 - 0.75) * 0.28; } }), clay);
      for (const y of [-0.1, 0.12]) add(torus(y > 0 ? 0.775 : 0.8, 0.018, 6, 40), band, [0, y, 0], [1.57, 0, 0]); for (let i = 0; i < 20; i++) { const a = i * 0.314; add(tube([[-0.1, -0.045, 0], [0, 0.055, 0.015], [0.1, -0.045, 0]], 0.013, 8, false, 5), band, [Math.sin(a) * 0.797, 0.01, Math.cos(a) * 0.797], [0, a, 0]); } add(tube([[-0.25, 0.42, 0.44], [-0.36, 0.22, 0.62], [-0.3, 0.0, 0.745], [-0.42, -0.25, 0.65]], 0.01, 14, false, 4), dark);
      for (let i = 0; i < 40; i++) { const a = i * 2.4, r = Math.sqrt((i + 0.5) / 40) * 0.46; add(cyl(0.13, 0.13, 0.03, 18), i % 3 ? M : gold, [Math.cos(a) * r, 0.44 + 0.2 * (1 - (r / 0.46) ** 2) + (i % 3) * 0.014, Math.sin(a) * r], [0.55 * Math.sin(i * 3), 0, 0.55 * Math.cos(i * 2)]); }
      for (let i = 0; i < 12; i++) add(cyl(0.13, 0.13, 0.03, 18), i % 4 ? M : gold, [0.52 + (i % 4) * 0.15, -0.78 + Math.floor(i / 4) * 0.032, 0.5 - (i % 3) * 0.16], [i > 7 ? 0.25 : 0, 0, 0.06 * (i % 3)]);
    } break;
    case 'idol': {
      add(new THREE.LatheGeometry([[0, -1], [0.56, -1], [0.58, -0.94], [0.56, -0.86], [0.46, -0.82], [0.44, -0.78], [0.37, -0.7], [0.27, -0.5], [0.3, -0.28], [0.41, -0.12], [0.36, -0.02], [0.17, 0.05], [0.15, 0.1], [0, 0.1]].map(([x, y]) => new THREE.Vector2(x, y)), 40), M, [0, 0, 0], [0, 0, 0], [1, 1, 0.8]);
      add(sphere(0.34, 16, 12), M, [0, 0.38, 0.04], [0, 0, 0], [0.92, 1.08, 0.85]);
      add(cyl(0.52, 0.52, 0.07, 32), M, [0, 0.4, -0.12], [1.57, 0, 0]); add(beaded(0.49, 0.045, 30), M, [0, 0.4, -0.07]);
      for (let i = 0; i < 15; i++) { const a = -0.55 + (i / 14) * 4.24, l = i % 2 ? 0.26 : 0.4; add(new THREE.ConeGeometry(0.075, l, 16), M, [Math.cos(a) * (0.5 + l / 2), 0.4 + Math.sin(a) * (0.5 + l / 2), -0.12], [0, 0, a - 1.57], [1, 1, 0.5]); }
      add(new THREE.ConeGeometry(0.06, 0.24, 12), M, [0, 0.37, 0.34], [-0.12, 0, 0]); add(torus(0.09, 0.022, 8, 12), M, [0, 0.2, 0.31], [0, 0, 0], [1, 0.55, 1]);
      for (const x of [-1, 1]) { add(torus(0.075, 0.02, 8, 12), M, [x * 0.125, 0.44, 0.3], [0, x * 0.35, 0], [1.15, 0.8, 1]); add(ico(0.052), mat(0x2f7fbf, 0.1, 0.1), [x * 0.125, 0.44, 0.29]);
        add(new THREE.CapsuleGeometry(0.075, 0.36, 6, 12), M, [x * 0.35, -0.3, 0.12], [-0.5, 0, x * 0.35]); add(sphere(0.085, 10, 8), M, [x * 0.2, -0.42, 0.27]); }
      for (const y of [-0.62, -0.74]) add(beaded(y < -0.7 ? 0.41 : 0.345, 0.025, 26), M, [0, y, 0], [1.57, 0, 0], [1, 0.8, 1]);
    } break;
    case 'crown': {
      add(lathe([[0.79, -0.28], [0.8, -0.25], [0.84, 0.18], [0.87, 0.2], [0.82, 0.2], [0.76, -0.25], [0.75, -0.28]], 64, false), Object.assign(M.clone(), { side: THREE.DoubleSide }), [0, -0.3, 0]); for (const [r, y] of [[0.81, -0.56], [0.86, -0.12]]) { add(torus(r, 0.045, 9, 40), M, [0, y, 0], [1.57, 0, 0]); add(beaded(r + 0.03, 0.026, 64), M, [0, y + (y < -0.3 ? 0.075 : -0.075), 0], [1.57, 0, 0]); }
      add(lathe([[0.72, -0.5], [0.74, -0.1], [0.68, 0.22], [0.42, 0.42], [0, 0.44]], 40), mat(0x7d1f38, 0, 0.95));
      for (let i = 0; i < 8; i++) { const a = i * 0.7854, big = i % 2 === 0, at = (r: number, y: number) => [Math.sin(a) * r, y, Math.cos(a) * r];
        if (big) { add(slab([[-0.09, 0], [0.09, 0], [0.05, 0.14], [0.2, 0.16], [0.21, 0.3], [0.07, 0.29], [0.08, 0.46], [0, 0.53], [-0.08, 0.46], [-0.07, 0.29], [-0.21, 0.3], [-0.2, 0.16], [-0.05, 0.14]], 0.05, 0.014), M, at(0.86, -0.1), [0, a, 0]); add(ico(0.06), mat(0x2fbf7a, 0.1, 0.1), at(0.9, 0.13)); } else { add(new THREE.ConeGeometry(0.1, 0.3, 14), M, at(0.86, 0.03), [0, 0, 0], [1, 1, 1]); add(sphere(0.075, 14, 10), mat(0xf4eedd, 0.1, 0.28), at(0.86, 0.23)); }
        add(ico(0.1), mat(big ? 0xc93655 : 0x2f7fbf, 0.1, 0.1), at(0.85, -0.34), [0, a, 0], [1, 1.2, 0.7]); add(beaded(0.12, 0.022, 14), M, at(0.835, -0.34), [0, a, 0], [1, 1.2, 1]); add(sphere(0.04, 10, 8), mat(0xf4eedd, 0.1, 0.28), [Math.sin(a + 0.39) * 0.84, -0.34, Math.cos(a + 0.39) * 0.84]); }
      for (const a of [0, 1.5708]) add(tube([[Math.sin(a) * 0.84, 0.3, Math.cos(a) * 0.84], [Math.sin(a) * 0.72, 0.7, Math.cos(a) * 0.72], [Math.sin(a) * 0.3, 0.86, Math.cos(a) * 0.3], [0, 0.78, 0], [-Math.sin(a) * 0.3, 0.86, -Math.cos(a) * 0.3], [-Math.sin(a) * 0.72, 0.7, -Math.cos(a) * 0.72], [-Math.sin(a) * 0.84, 0.3, -Math.cos(a) * 0.84]], 0.045, 50, false, 9)); add(sphere(0.12, 16, 12), M, [0, 0.9, 0]); add(box(0.05, 0.24, 0.05), M, [0, 1.1, 0]); add(box(0.17, 0.05, 0.05), M, [0, 1.12, 0]);
    } break;
    case 'mask': {
      add(warp(new THREE.SphereGeometry(0.85, 56, 40), (p) => { p.x *= 0.85; p.y *= 1.12; p.z = p.z < 0 ? p.z * 0.12 : p.z * 0.5; const f = p.z > 0 ? 1 : 0; p.x *= 1 - Math.max(0, -p.y) * 0.22; const e = Math.exp(-(((Math.abs(p.x) - 0.28) / 0.17) ** 2 + ((p.y - 0.14) / 0.12) ** 2)), ch = Math.exp(-(((Math.abs(p.x) - 0.34) / 0.18) ** 2 + ((p.y + 0.14) / 0.14) ** 2)), br = Math.exp(-(((Math.abs(p.x) - 0.28) / 0.24) ** 2 + ((p.y - 0.36) / 0.07) ** 2)); p.z += f * (ch * 0.06 + br * 0.07 - e * 0.09); }), M);
      add(slab([[-0.07, 0.32], [0.07, 0.32], [0.15, -0.14], [0.06, -0.2], [-0.06, -0.2], [-0.15, -0.14]], 0.16, 0.04), M, [0, 0.0, 0.42], [-0.16, 0, 0]);
      for (const s of [-1, 1]) { const eye: [number, number, number][] = [[-0.17, 0, 0], [0, 0.085, 0.03], [0.17, 0, 0], [0, -0.075, 0.03]]; add(sphere(0.12, 14, 10), dark, [s * 0.28, 0.14, 0.3], [0, s * 0.3, 0], [1.25, 0.55, 0.35]); add(tube(eye, 0.022, 28, true, 7), M, [s * 0.28, 0.14, 0.33], [0, s * 0.35, 0]); add(ico(0.05), mat(0x35a58f, 0.1, 0.1), [s * 0.28, 0.14, 0.35]); add(torus(0.16, 0.045, 9, 20), M, [s * 0.76, -0.06, 0], [0, s * 0.5, 0], [0.75, 1.2, 1]); add(cyl(0.1, 0.1, 0.05, 20), gold, [s * 0.8, -0.42, 0.04], [1.57, 0, 0]); add(ico(0.05), mat(0xc93655, 0.1, 0.1), [s * 0.8, -0.42, 0.08]); for (let i = 0; i < 3; i++) add(tube([[s * 0.5, -0.12 - i * 0.075, 0.335 - i * 0.02], [s * 0.62, -0.1 - i * 0.075, 0.2 - i * 0.015]], 0.014, 5, false, 5), dark); }
      add(tube([[-0.2, -0.41, 0.36], [-0.07, -0.375, 0.43], [0, -0.39, 0.435], [0.07, -0.375, 0.43], [0.2, -0.41, 0.36]], 0.032, 20, false, 8)); add(tube([[-0.18, -0.43, 0.35], [0, -0.49, 0.42], [0.18, -0.43, 0.35]], 0.036, 18, false, 8)); add(tube([[-0.18, -0.42, 0.365], [0, -0.43, 0.435], [0.18, -0.42, 0.365]], 0.01, 12, false, 5), dark);
      add(ribbon([[-0.7, 0.42, 0.12], [-0.42, 0.58, 0.32], [0, 0.65, 0.4], [0.42, 0.58, 0.32], [0.7, 0.42, 0.12]], 0.15, 0.05, [0, 1, 0], 34), gold); for (let i = 0; i < 9; i++) { const x = -0.56 + i * 0.14, y = 0.65 - x * x * 0.42, z = 0.43 - x * x * 0.62; add(ico(0.045), mat([0x35a58f, 0xc93655, 0x2f7fbf][i % 3], 0.1, 0.1), [x, y, z]); add(slab([[-0.06, 0], [0.06, 0], [0.045, 0.3], [0, 0.4 - x * x * 0.3], [-0.045, 0.3]], 0.03, 0.01), M, [x * 1.15, y + 0.07, z - 0.12], [-0.12, 0, -x * 0.75]); }
    } break;
    case 'bell': {
      add(lathe([[0, 0.47], [0.16, 0.47], [0.3, 0.42], [0.37, 0.28], [0.41, 0.0], [0.48, -0.35], [0.6, -0.6], [0.78, -0.76], [0.76, -0.8], [0.68, -0.76], [0.5, -0.55], [0.36, 0], [0, 0.32]], 56)); for (const [r, y, t] of [[0.385, 0.2, 0.018], [0.4, 0.12, 0.018], [0.56, -0.52, 0.02], [0.73, -0.71, 0.026]]) add(torus(r, t, 7, 44), M, [0, y, 0], [1.57, 0, 0]);
      for (let i = 0; i < 10; i++) { const a = i * 0.628; add(tube([[-0.07, 0.07, 0], [0, -0.05, 0.02], [0.07, 0.07, 0]], 0.014, 10, false, 5), M, [Math.sin(a) * 0.46, -0.2, Math.cos(a) * 0.46], [-0.15, a, 0]); add(sphere(0.02, 7, 5), M, [Math.sin(a) * 0.475, -0.33, Math.cos(a) * 0.475]); }
      add(lathe([[0, 0.45], [0.12, 0.45], [0.08, 0.52], [0.09, 0.58], [0, 0.58]], 24), M); add(lathe([[0, 0.56], [0.09, 0.56], [0.075, 0.66], [0.115, 0.85], [0.125, 1.0], [0.09, 1.09], [0, 1.12]], 26), wood); add(sphere(0.05, 10, 8), M, [0, 1.14, 0]); add(cyl(0.03, 0.03, 0.5, 8), M, [0, -0.52, 0]); add(sphere(0.15, 14, 10), M, [0, -0.8, 0]);
    } break;
    case 'key': {
      for (let i = 0; i < 3; i++) { const a = i * 2.094 + 1.57; add(torus(0.2, 0.06, 9, 22), M, [Math.cos(a) * 0.24, 0.72 + Math.sin(a) * 0.24, 0]); add(sphere(0.06, 10, 8), M, [Math.cos(a) * 0.5, 0.72 + Math.sin(a) * 0.5, 0]); } add(ico(0.09), mat(0xc93655, 0.1, 0.1), [0, 0.72, 0.03]);
      add(lathe([[0, 0.42], [0.12, 0.4], [0.14, 0.34], [0.08, 0.28], [0.08, 0.2], [0.13, 0.15], [0.13, 0.1], [0.08, 0.06], [0.075, -0.85], [0.1, -0.88], [0.1, -0.94], [0.06, -0.98], [0, -0.98]], 28), M); add(slab([[0, 0.24], [0.4, 0.24], [0.4, 0.1], [0.24, 0.1], [0.24, 0.03], [0.4, 0.03], [0.4, -0.24], [0.28, -0.24], [0.28, -0.1], [0.16, -0.1], [0.16, -0.24], [0, -0.24]], 0.08, 0.014), M, [0.04, -0.62, 0]);
    } break;
    case 'spoon': {
      add(warp(new THREE.SphereGeometry(0.38, 36, 26), (p) => { p.x *= 0.86 * (1 + p.y * 0.35); p.y *= 1.2; p.z = p.z > 0 ? p.z * 0.12 - 0.1 * Math.max(0, 1 - (p.x / 0.3) ** 2 - (p.y / 0.42) ** 2) : p.z * 0.4; }), M, [0, 0.66, 0.04]); add(tube([[0, 0.28, -0.0], [0, 0.1, 0.05], [0, -0.4, 0.07], [0, -0.9, 0.0]], 0.052, 26, false, 10), M);
      add(slab([[-0.05, 0.2], [0.05, 0.2], [0.12, -0.05], [0.13, -0.2], [0.07, -0.3], [0, -0.34], [-0.07, -0.3], [-0.13, -0.2], [-0.12, -0.05]], 0.05, 0.018), M, [0, -0.86, 0.02], [0.08, 0, 0]); add(tube([[-0.07, -0.95, 0.055], [-0.09, -1.05, 0.05], [0, -1.13, 0.045], [0.09, -1.05, 0.05], [0.07, -0.95, 0.055], [0, -0.85, 0.06]], 0.012, 30, true, 5), M); add(torus(0.035, 0.012, 6, 12), M, [0, -1.02, 0.055]);
    } break;
    case 'horseshoe': {
      add(warp(new THREE.TorusGeometry(0.68, 0.17, 12, 80, 4.4), (p) => { const r = Math.hypot(p.x, p.y), q = 0.68 + (r - 0.68) * 1.25; p.x *= q / r; p.y *= q / r; p.z = Math.max(-0.075, Math.min(0.075, p.z)); }), M, [0, 0.1, 0], [0, 0, -0.63], [1, 1.15, 1]);
      for (let i = 0; i < 8; i++) { const a = -0.42 + i * 0.32 + (i > 3 ? 1.76 : 0); const x = Math.cos(a) * 0.7, y = 0.1 + Math.sin(a) * 0.8; add(box(0.07, 0.12, 0.03), dark, [x, y, 0.075], [0, 0, a - 1.57]); if (i % 3) add(puff(0.055, 0.09, 0.05, 0.3), mat(0x9a7a5a, 0.6), [x, y, 0.09], [0, 0, a - 1.5]); }
      add(tube(Array.from({ length: 24 }, (_, i) => { const a = -0.5 + i * 0.18; return [Math.cos(a) * 0.7, 0.1 + Math.sin(a) * 0.8, 0.072]; }), 0.016, 60, false, 5), dark); for (const s of [-1, 1]) add(puff(0.24, 0.12, 0.2, 0.3), M, [s * 0.55, -0.42, -0.02], [0, 0, s * 0.75]);
    } break;
    case 'bar': {
      const deep = mat(0xb87f1a); add(warp(new THREE.BoxGeometry(2, 0.52, 1.0, 24, 6, 12), (p) => { const k = 1 - (p.y + 0.26) * 0.36; p.x *= 0.5 + 0.5 * k; p.z *= k; p.y += Math.sin(p.x * 9) * Math.cos(p.z * 11) * 0.006; }), M); add(slab([[-0.62, -0.23], [0.62, -0.23], [0.62, 0.23], [-0.62, 0.23]], 0.03, 0.012), deep, [0, 0.262, 0], [-1.57, 0, 0]); add(slab([[-0.58, -0.19], [0.58, -0.19], [0.58, 0.19], [-0.58, 0.19]], 0.03, 0.01), M, [0, 0.27, 0], [-1.57, 0, 0]);
      add(torus(0.12, 0.018, 6, 22), deep, [-0.36, 0.295, 0], [1.57, 0, 0]); for (let i = 0; i < 6; i++) add(box(0.02, 0.012, 0.09), deep, [-0.36 + Math.cos(i * 1.047) * 0.055, 0.293, Math.sin(i * 1.047) * 0.055], [0, -i * 1.047 + 1.57, 0]); for (let i = 0; i < 3; i++) for (let k = 0; k < 5 - i; k++) add(box(0.05, 0.014, 0.07), deep, [0.0 + k * 0.1, 0.292, -0.1 + i * 0.1]);
    } break;
    case 'kettle': {
      add(lathe([[0, -0.72], [0.5, -0.72], [0.56, -0.66], [0.66, -0.4], [0.68, -0.15], [0.6, 0.12], [0.4, 0.34], [0.36, 0.4], [0.36, 0.44], [0, 0.44]], 48)); add(lathe([[0, 0.6], [0.05, 0.59], [0.12, 0.55], [0.33, 0.47], [0.35, 0.43], [0, 0.42]], 36), M); add(lathe([[0, 0.76], [0.07, 0.74], [0.09, 0.68], [0.05, 0.61], [0, 0.6]], 20), dark); for (const [r, y] of [[0.57, -0.66], [0.625, 0.07]]) add(torus(r, 0.018, 6, 40), M, [0, y, 0], [1.57, 0, 0]);
      add(warp(tube([[0.52, -0.38, 0], [0.8, -0.3, 0], [0.9, 0.05, 0], [1.08, 0.28, 0], [1.2, 0.32, 0]], 0.1, 34, false, 14), (p) => { const k = 1.35 - (p.x - 0.5) * 0.85; p.z *= k; }), M); for (const s of [-1, 1]) { add(puff(0.07, 0.17, 0.12, 0.3), M, [s * 0.47, 0.32, 0], [0, 0, s * 0.3]); add(sphere(0.03, 8, 6), dark, [s * 0.47, 0.35, 0.07]); }
      add(tube([[-0.48, 0.35, 0], [-0.56, 0.75, 0], [-0.32, 1.05, 0], [0.32, 1.05, 0], [0.56, 0.75, 0], [0.48, 0.35, 0]], 0.03, 44, false, 8), dark); add(tube([[-0.27, 1.07, 0], [0, 1.085, 0], [0.27, 1.07, 0]], 0.062, 14, false, 12), wood); for (let i = 0; i < 5; i++) add(sphere(0.022, 7, 5), M, [0.56 + (i % 2) * 0.09, -0.5 + i * 0.06, 0.13 - (i % 3) * 0.02]);
    } break;
    case 'disc': {
      const green = mat(0x2f7d74, 0.6, 0.5); add(warp(new THREE.CylinderGeometry(0.98, 0.98, 0.1, 72, 1), (p) => { const k = 1 + Math.sin(Math.atan2(p.z, p.x) * 11) * 0.006; p.x *= k; p.z *= k; }), green, [0, 0, 0], [1.57, 0, 0]); add(torus(0.95, 0.045, 8, 48), gold); add(beaded(0.86, 0.02, 84), gold, [0, 0, 0.05]);
      add(cyl(0.27, 0.27, 0.05, 32), gold, [-0.34, 0.06, 0.06], [1.57, 0, 0]); for (let i = 0; i < 14; i++) { const a = i * 0.449; add(slab([[-0.032, 0], [0.032, 0], [0, 0.11]], 0.02, 0.004), gold, [-0.34 + Math.sin(a) * 0.29, 0.06 + Math.cos(a) * 0.29, 0.06], [0, 0, -a]); } add(torus(0.17, 0.014, 6, 24), green, [-0.34, 0.06, 0.09]);
      const moon = new THREE.Shape(); moon.absarc(0, 0, 0.32, -1.9, 1.9, false); moon.absarc(0.17 * -1, 0, 0.3, 1.45, -1.45, true); add(slab(moon, 0.03, 0.006), gold, [0.4, 0.12, 0.065], [0, 0, 0.35]);
      const arc = (r: number, a0: number, a1: number, y = 0): [number, number, number][] => Array.from({ length: 14 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / 13; return [Math.cos(a) * r, y + Math.sin(a) * r, 0.06]; }); for (const s of [-1, 1]) add(ribbon(arc(0.79, s > 0 ? -0.6 : 2.54, s > 0 ? 0.6 : 3.74), 0.075, 0.03, [0, 0, 1], 24), gold); for (let i = 0; i < 3; i++) add(tube(arc(0.42 - i * 0.07, 3.6, 5.8, -0.28), 0.016, 20, false, 6), gold);
      const stars = [[0.05, 0.62], [-0.2, 0.55], [0.3, 0.6], [0.02, 0.4], [-0.02, -0.12], [0.12, 0.05], [-0.5, 0.5], [0.55, -0.3], [-0.55, -0.35], [0.1, 0.24], [0.04, 0.32], [0.14, 0.34], [0.09, 0.42], [-0.05, 0.72], [0.45, 0.62]]; for (const [x, y] of stars) add(sphere(0.032, 10, 8), gold, [x, y, 0.055], [0, 0, 0], [1, 1, 0.6]);
    } break;
    case 'bottle': {
      const glass = mat(0x3f7a4c, 0.15, 0.24), wax = mat(0x8e2a22, 0, 0.6), paper = mat(0xeadbb4, 0, 0.9);
      add(lathe([[0, -0.95], [0.4, -0.95], [0.47, -0.88], [0.48, 0.12], [0.42, 0.36], [0.2, 0.58], [0.16, 0.68], [0.16, 0.92], [0.2, 0.94], [0.2, 1.02], [0, 1.02]], 48), glass, [0, 0, 0], [0, 0, 0.12]);
      add(lathe([[0, 0], [0.21, 0], [0.22, 0.1], [0.17, 0.2], [0, 0.22]], 24), wax, [-0.115, 0.95, 0], [0, 0, 0.12]); for (const [x, l] of [[-0.28, 0.2], [-0.02, 0.32], [0.08, 0.16]]) add(puff(0.07, l, 0.07, 0.45), wax, [x, 0.95 - l / 2, 0.16]);
      // A paper label with the seal of the claims office.
      add(warp(new THREE.CylinderGeometry(0.495, 0.495, 0.62, 28, 1, true, -0.85, 1.7), () => {}), paper, [0.035, -0.32, 0], [0, 0, 0.12]); for (let i = 0; i < 4; i++) add(box(0.34 - (i % 2) * 0.1, 0.022, 0.02), dark, [0.02, -0.18 - i * 0.09, 0.492], [0, 0, 0.12]);
    } break;
    case 'slate': {
      const stone = mat(0x3e464c, 0.05, 0.75), frame = mat(0x9b6a3e, 0, 0.8), chalk = mat(0xd9dedd, 0, 0.9);
      add(box(1.5, 1.1, 0.07), stone); for (const s of [-1, 1]) { add(box(1.76, 0.14, 0.12), frame, [0, s * 0.6, 0]); add(box(0.14, 1.3, 0.12), frame, [s * 0.81, 0, 0]); for (const t of [-1, 1]) add(cyl(0.03, 0.03, 0.13, 10), M, [s * 0.81, t * 0.6, 0.01], [1.57, 0, 0]); }
      add(tube([[-0.58, 0.32, 0.045], [-0.1, 0.04, 0.045], [0.55, -0.34, 0.045]], 0.014, 20), chalk); for (const [x, y] of [[-0.58, 0.32], [0.55, -0.34]]) add(torus(0.07, 0.014, 6, 16), chalk, [x, y, 0.045]);
      for (let i = 0; i < 3; i++) add(box(0.5 - i * 0.09, 0.02, 0.012), chalk, [0.36, 0.34 - i * 0.11, 0.042]); for (const r of [0, 0.785]) add(box(0.2, 0.018, 0.012), chalk, [0.0, -0.02, 0.05], [0, 0, r]);
    } break;
    case 'plumb': {
      add(lathe([[0, -1.05], [0.03, -1.0], [0.34, -0.1], [0.4, 0.12], [0.4, 0.26], [0.33, 0.3], [0.33, 0.35], [0.4, 0.39], [0.38, 0.5], [0.2, 0.6], [0.12, 0.66], [0.14, 0.76], [0, 0.78]], 56)); add(new THREE.ConeGeometry(0.075, 0.26, 20), mat(0x8d9194), [0, -0.99, 0], [3.14, 0, 0]);
      add(beaded(0.4, 0.028, 44), M, [0, 0.2, 0], [1.57, 0, 0]); for (let i = 0; i < 26; i++) add(box(0.02, 0.07 + (i % 3) * 0.03, 0.012), dark, [Math.sin(i * 0.2417) * 0.401, 0.06, Math.cos(i * 0.2417) * 0.401], [0, i * 0.2417, 0]);
      add(torus(0.09, 0.024, 8, 18), M, [0, 0.86, 0]); add(tube([[0, 0.93, 0], [0.2, 1.05, 0.05], [0.5, 0.8, 0.12], [0.62, 0.35, 0.1], [0.5, 0.0, 0.2]], 0.03, 40), mat(0xc9a56a, 0, 0.9));
    } break;
    case 'horn': {
      const horn = mat(0xd8c29a, 0, 0.5), tip = mat(0x4a372a, 0, 0.5), path = new THREE.CatmullRomCurve3([[-0.85, 0.45, 0], [-0.45, -0.1, 0.05], [0.1, -0.35, 0.08], [0.6, -0.15, 0.05], [0.92, 0.4, 0]].map((v) => new THREE.Vector3(...(v as [number, number, number])))), n = 40;
      for (let i = 0; i < n; i++) { const a = path.getPoint(i / n), b = path.getPoint((i + 1) / n), r = (u: number) => 0.33 * (1 - u) ** 0.8 + 0.045, d = b.clone().sub(a), e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize())); add(new THREE.CylinderGeometry(r((i + 1) / n), r(i / n), d.length() * 1.08, 28), i > 30 ? tip : horn, [(a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2], [e.x, e.y, e.z]); }
      for (const [u, r] of [[0.01, 0.38], [0.16, 0.33], [0.72, 0.17]]) { const p = path.getPoint(u), t = path.getTangent(u); add(torus(r, 0.035, 8, 28), gold, [p.x, p.y, p.z], [0, 1.57, 0]).quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), t); }
      add(tube([[-0.8, 0.8, 0], [-0.2, 0.75, 0.1], [0.4, 0.6, 0.1], [0.55, 0.05, 0.05]], 0.03, 30), mat(0x5a3a28, 0, 0.8));
    } break;
    case 'tinderbox': {
      add(lathe([[0, -0.3], [0.8, -0.3], [0.84, -0.26], [0.84, 0.16], [0.8, 0.2], [0, 0.2]], 52, false), M, [0, -0.3, 0]); const lid = [-0.95, 0, 0]; add(lathe([[0, 0], [0.87, 0], [0.89, 0.04], [0.89, 0.14], [0.84, 0.18], [0, 0.2]], 52, false), M, [0, 0.42, -0.62], lid); add(beaded(0.7, 0.026, 60), M, [0, 0.52, -0.5], [0.62, 0, 0]);
      add(cyl(0.76, 0.76, 0.04, 40), mat(0x2a211a, 0, 0.95), [0, -0.1, 0]); add(lump(0.24, 3.1), mat(0x4a4540, 0.1, 0.4), [-0.3, 0.02, 0.2]); add(tube([[0.1, 0.0, 0.42], [0.42, 0.02, 0.38], [0.5, 0.04, 0.1], [0.3, 0.03, -0.05], [0.12, 0.02, 0.1]], 0.05, 40), mat(0x8d9194, 0.85, 0.35)); for (let i = 0; i < 9; i++) add(lump(0.12, i + 1), mat(0x8c7a5c, 0, 0.95), [-0.1 + Math.sin(i * 2.4) * 0.35, -0.03, -0.25 + Math.cos(i * 2.4) * 0.15]);
    } break;
    case 'reserve': {
      const iron = mat(0x3d4347, 0.85, 0.45), inside = mat(0x17130f, 0, 0.95), edge = mat(0x6c757a, 0.85, 0.35), paper = mat(0xeadbb4, 0, 0.9);
      add(box(2.1, 0.86, 1.3), iron, [0, -0.45, 0]); add(box(1.9, 0.06, 1.1), inside, [0, 0.0, 0]); for (const s of [-1, 1]) { add(box(2.16, 0.14, 0.08), edge, [0, 0.0, s * 0.64]); add(box(0.08, 0.14, 1.3), edge, [s * 1.05, 0.0, 0]); for (const x of [-0.98, 0.98]) add(box(0.14, 0.88, 0.05), edge, [x, -0.45, s * 0.66]); add(torus(0.17, 0.035, 8, 18), edge, [s * 1.1, -0.35, 0], [0, 1.57, 0]); }
      for (const x of [-0.98, 0, 0.98]) for (let i = 0; i < 4; i++) add(sphere(0.035, 8, 6), mat(0x9aa2a6), [x + (x ? 0 : 0.18), -0.78 + i * 0.22, 0.69]); add(box(2.1, 1.25, 0.12), iron, [0, 0.66, -0.78], [-0.22, 0, 0]); for (const s of [-1, 1]) add(box(1.9, 0.09, 0.05), edge, [0, 0.66 + s * 0.5, -0.7 - s * 0.11], [-0.22, 0, 0]);
      add(puff(0.36, 0.42, 0.07, 0.3), gold, [0, -0.34, 0.68]); add(cyl(0.05, 0.05, 0.04, 14), dark, [0, -0.29, 0.72], [1.57, 0, 0]); add(box(0.04, 0.13, 0.04), dark, [0, -0.38, 0.715]);
      const bar = (x: number, y: number, z: number, r = 0) => { add(warp(new THREE.BoxGeometry(0.54, 0.17, 0.25, 4, 2, 2), (p) => { const k = 1 - (p.y + 0.085) * 1.2; p.x *= 0.5 + k * 0.5; p.z *= k; }), gold, [x, y, z], [0, r, 0]); };
      for (let i = 0; i < 3; i++) for (let k = 0; k < 3; k++) bar(-0.62 + i * 0.56, 0.12, -0.32 + k * 0.28); for (let i = 0; i < 2; i++) for (let k = 0; k < 2; k++) bar(-0.42 + i * 0.56, 0.3, -0.2 + k * 0.29, 0.1 * (i - k)); bar(-0.14, 0.48, -0.06, 0.5);
      for (let i = 0; i < 54; i++) { const a = i * 2.4, r = Math.sqrt((i + 0.5) / 54); add(cyl(0.1, 0.1, 0.026, 18), i % 6 ? gold : mat(0xd8dde0), [0.72 + Math.cos(a) * r * 0.27, 0.08 + 0.3 * (1 - r * r) + (i % 3) * 0.012, 0.18 + Math.sin(a) * r * 0.4], [0.5 * Math.sin(i * 3), 0, 0.5 * Math.cos(i * 2)]); }
      for (let i = 0; i < 9; i++) add(cyl(0.1, 0.1, 0.026, 18), gold, [-0.75 + i * 0.17, -0.86, 0.86 + (i % 3) * 0.08], [i % 4 ? 0 : 0.6, 0, 0]); add(tube([[-0.95, 0.12, 0.3], [-0.8, 0.12, 0.3], [-0.55, 0.13, 0.32]], 0.09, 14), paper);
    } break;
  }
  return merged(g);
}

/** Bakes a model built from many small pieces into one mesh per material. */
function merged(g: THREE.Group): THREE.Group {
  const by = new Map<THREE.Material, THREE.BufferGeometry[]>(); g.updateMatrixWorld(true);
  g.traverse((o) => {
    const m = o as THREE.Mesh; if (!m.isMesh) return;
    const flat = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(); flat.deleteAttribute('uv'); flat.applyMatrix4(m.matrixWorld); m.geometry.dispose();
    const list = by.get(m.material as THREE.Material); if (list) list.push(flat); else by.set(m.material as THREE.Material, [flat]);
  });
  const out = new THREE.Group();
  for (const [mat, geos] of by) { const m = new THREE.Mesh(mergeGeometries(geos)!, mat); m.castShadow = true; out.add(m); geos.forEach((x) => x.dispose()); }
  return out;
}

export function disposeModel(o: THREE.Object3D) {
  o.traverse((c) => { const m = c as THREE.Mesh; if (m.isMesh) { m.geometry.dispose(); (m.material as THREE.Material).dispose(); } });
}
