import * as THREE from 'three';
import type { LocationDef } from '../core/types';
import { Rng, clamp, smooth } from '../core/rng';
import { boulder, box, build, cyl, mesh, part, puff, torus } from '../rendering/geo';
import { createTruck } from '../rendering/models/buildings';
import { createTreasureModel, disposeModel } from '../rendering/models/treasures';
import { Particles } from '../rendering/Particles';
import type { CameraRig } from '../rendering/CameraRig';
import type { Engine } from '../rendering/Engine';
import { exposure } from '../systems/Excavation';
import { TRUCK_X, type Buried } from '../systems/TreasureGenerator';
import { Scenery } from './Scenery';
import { TerrainData, type Obstacle } from './TerrainData';
import { TerrainMesh } from './TerrainMesh';
import type { River } from '../systems/Panning';
import { WATER } from './TerrainData';
import { Water } from './Water';
import { PANNING } from '../data/panning';
import { LANDMARKS } from '../data/story';
import { createFlame, createLandmark, LAMP_HEIGHT } from '../rendering/models/landmarks';

/** How far back from the path landmarks stand. */
export const LANDMARK_Z = -3.3;
interface Pulse { mesh: THREE.Mesh; t: number }
const WHITE = new THREE.Color(0xffffff), DUSK = new THREE.Color(0xff7a38), MOON = new THREE.Color(0x4a6fd8);

/** A location brought to life: scene graph, lighting and visual effects. Holds no game rules. */
export class World {
  readonly scene = new THREE.Scene();
  readonly terrainMesh: TerrainMesh;
  readonly scenery: Scenery;
  readonly dirt = new Particles(420);
  readonly glow = new Particles(260, true);
  private sun = new THREE.DirectionalLight(0xffffff, 2.4);
  private hemi = new THREE.HemisphereLight(0xdcefff, 0xa98a62, 1.7);
  private lantern: THREE.PointLight | null = null;
  private lanternFill = 0;
  private obstacles = new Map<Obstacle, THREE.Mesh>();
  private finds = new Map<Buried, THREE.Group>();
  private mounds: { mesh: THREE.Mesh; x: number; vol: number }[] = [];
  private pulses: Pulse[] = [];
  private nextPulse = 0;
  readonly cursor: THREE.Mesh;
  /** Hangs the lantern somewhere other than over the player. */
  lampAt: THREE.Vector3 | null = null;
  private lamps = new Map<string, { flame: THREE.Mesh; light: THREE.PointLight }>();
  private beam: THREE.Mesh | null = null; private spotLight: THREE.PointLight | null = null;
  private water: Water | null = null;
  private blackSand = new Map<number, THREE.Mesh>();
  private skyLight: THREE.WebGLRenderTarget;
  private t = 0;

  constructor(readonly loc: LocationDef, readonly terrain: TerrainData, seed: number, private engine: Engine, opts: { truck: boolean; lantern: boolean; shadows: boolean; river?: River; keepClear?: (x: number, z: number) => boolean }) {
    const s = this.scene;
    this.terrainMesh = new TerrainMesh(terrain);
    const marks = LANDMARKS.filter((l) => l.site === loc.id);
    this.scenery = new Scenery(terrain, loc, seed, (x, z) => !!opts.keepClear?.(x, z) || (z > -6 && marks.some((l) => Math.abs(l.x - x) < 2.4)));
    s.add(this.terrainMesh.group, this.scenery.group, this.dirt.mesh, this.glow.mesh, this.sun, this.sun.target, this.hemi);
    this.sun.castShadow = opts.shadows;
    this.sun.shadow.mapSize.set(4096, 4096); this.sun.shadow.bias = -0.0006; this.sun.shadow.normalBias = 0.03; this.sun.shadow.radius = 2.6;
    this.skyLight = engine.skyLight({ top: loc.theme.skyTop, horizon: loc.theme.skyBottom, ground: loc.layers[0].color, sun: loc.theme.sun });
    s.environment = this.skyLight.texture;
    const c = this.sun.shadow.camera; c.top = 15; c.bottom = -15; c.near = 1; c.far = 70;
    if (opts.lantern) { this.lantern = new THREE.PointLight(0xffb35a, 0, 11, 1.3); s.add(this.lantern); }
    if (opts.truck) { const t = createTruck(); t.position.set(TRUCK_X, terrain.originalAt(TRUCK_X), -3.4); t.scale.setScalar(1.25); s.add(t); }
    if (opts.river) this.addRiver(opts.river);
    for (const l of marks) {
      const m = createLandmark(l), y = opts.river ? Math.min(this.scenery.groundAt(l.x, LANDMARK_Z), terrain.originalAt(l.x)) : this.scenery.groundAt(l.x, LANDMARK_Z); m.position.set(l.x, y - 0.03, LANDMARK_Z); s.add(m);
      if (l.kind !== 'lamp') continue;
      const flame = createFlame(), light = new THREE.PointLight(0xffa24a, 0, 9, 1.4); flame.position.set(l.x, y + LAMP_HEIGHT - 0.06, LANDMARK_Z); light.position.set(l.x, y + LAMP_HEIGHT + 0.1, LANDMARK_Z + 0.7); s.add(flame, light); this.lamps.set(l.id, { flame, light });
    }
    for (const o of terrain.obstacles) this.addObstacle(o);
    for (let i = 0; i < 6; i++) {
      const m = new THREE.Mesh(new THREE.RingGeometry(0.86, 1, 28), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
      m.rotation.x = -Math.PI / 2; m.visible = false; s.add(m); this.pulses.push({ mesh: m, t: 1 });
    }
    this.cursor = new THREE.Mesh(new THREE.RingGeometry(0.82, 1, 24), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, depthTest: false }));
    this.cursor.rotation.x = -Math.PI / 2; this.cursor.renderOrder = 10; this.cursor.visible = false; s.add(this.cursor);
  }

  /** Water, the boulders that shelter gold, and dark streaks of heavy sand on the bed. */
  private addRiver(r: River) {
    const { terrain, scenery, scene } = this;
    this.water = new Water(terrain.width, (x, z) => (z > -2.4 ? terrain.originalAt(x) : scenery.groundAt(x, z)), r.rocks); scene.add(this.water.group);
    for (const k of r.rocks) {
      const rng = new Rng(k.seed), tone = rng.pick([0x8c867e, 0x7c7974, 0x9a9084]), wet = (p: THREE.Vector3, c: THREE.Color) => c.multiplyScalar(p.y < -0.12 ? 0.5 : p.y < 0.1 ? 0.78 : 1);
      const bits = [part(boulder(1, k.seed, 6), tone, { scale: [1.15, 0.86, 0.95], surf: 'stone', paint: wet })];
      for (let i = 0; i < 6; i++) { const a = rng.range(0, 6.28), d = rng.range(1.05, 1.6), s = rng.range(0.12, 0.3); bits.push(part(boulder(s, k.seed + i + 1, 3), rng.pick([0x8c867e, 0x7c7974, 0x9a9084]), { at: [Math.cos(a) * d, -0.42 + s * 0.3, Math.sin(a) * d * 0.8], surf: 'stone', paint: (_, c) => c.multiplyScalar(0.72) })); }
      const m = mesh(build(bits)); m.scale.setScalar(k.r); m.rotation.y = rng.range(0, 6.28); m.position.set(k.x, WATER + k.r * 0.12, k.z); scene.add(m);
    }
    const mat = new THREE.MeshStandardMaterial({ transparent: true, roughness: 0.5, metalness: 0.35, vertexColors: true, polygonOffset: true, polygonOffsetFactor: -2, depthWrite: false });
    for (const b of r.blackSand) {
      const g = new THREE.PlaneGeometry(PANNING.cell * 1.25, 2.2, 14, 22).rotateX(-Math.PI / 2), p = g.attributes.position, col = new Float32Array(p.count * 4);
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i) + b.x, z = p.getZ(i) - 1.2, edge = Math.min(1, (PANNING.cell * 0.62 - Math.abs(p.getX(i))) * 4, (1.1 - Math.abs(p.getZ(i))) * 3), n = Math.sin(x * 2.1 + z * 6 + Math.sin(x * 5) * 1.2) * 0.5 + Math.sin(z * 13 + x * 3.1) * 0.35;
        p.setXYZ(i, x, terrain.originalAt(x) + 0.012, z); col.set([0.018, 0.017, 0.022, Math.max(0, Math.min(1, (n + b.amount * 1.1 - 0.35) * 2)) * Math.max(0, edge) * 0.92], i * 4);
      }
      g.setAttribute('color', new THREE.BufferAttribute(col, 4)); g.computeVertexNormals();
      const m = new THREE.Mesh(g, mat); m.receiveShadow = true; m.renderOrder = 1; scene.add(m); this.blackSand.set(b.x, m);
      // The same pocket in the cut face: a dark lens lying on the bed.
      const n = 28, w = PANNING.cell * 0.72, lens: number[] = [], shade: number[] = [], idx: number[] = [];
      for (let i = 0; i <= n; i++) {
        const u = (i / n) * 2 - 1, x = b.x + u * w, top = terrain.originalAt(x) + 0.004, thick = (0.16 + b.amount * 0.24) * Math.sqrt(1 - u * u) * (0.8 + 0.25 * Math.sin(x * 7) + 0.12 * Math.sin(x * 19));
        for (const [v, a] of [[0, 1], [0.7, 0.95], [1.25, 0]]) { lens.push(x, top - thick * v, 0.012); shade.push(0.02, 0.018, 0.024, a); }
        if (i) for (let k = 0; k < 2; k++) { const q = i * 3 + k, o = q - 3; idx.push(o, o + 1, q, q, o + 1, q + 1); }
      }
      const f = new THREE.BufferGeometry(); f.setAttribute('position', new THREE.Float32BufferAttribute(lens, 3)); f.setAttribute('color', new THREE.Float32BufferAttribute(shade, 4)); f.setIndex(idx); f.computeVertexNormals();
      const cut = new THREE.Mesh(f, mat); cut.receiveShadow = true; cut.renderOrder = 4; m.add(cut);
    }
  }
  /** The streak goes into the pan with the gravel. */
  clearBlackSand(x: number) { const m = this.blackSand.get(x); if (m) { this.scene.remove(m); m.traverse((o) => (o as THREE.Mesh).geometry.dispose()); this.blackSand.delete(x); } }

  setLamp(id: string, on: boolean) { const l = this.lamps.get(id); if (l) l.flame.visible = on; }
  /** The five lamps throw their light on one spot. */
  shine(x: number) {
    if (this.beam) return;
    const y = this.terrain.originalAt(x), h = 7, mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 v; void main(){ float s=1.-abs(v.x*2.-1.); gl_FragColor=vec4(vec3(1.,.62,.28)*s*s*pow(1.-v.y,1.6)*.55,1.); }' });
    this.beam = new THREE.Mesh(new THREE.PlaneGeometry(2.6, h), mat); this.beam.position.set(x, y + h / 2 - 0.2, -1.6); this.beam.renderOrder = 3; this.scene.add(this.beam);
    this.spotLight = new THREE.PointLight(0xffa24a, 26, 8, 1.4); this.spotLight.position.set(x, y + 1.7, -0.6); this.scene.add(this.spotLight);
  }

  private addObstacle(o: Obstacle) {
    const r = new Rng(o.seed * 1e6);
    let geo: THREE.BufferGeometry;
    if (o.slab) {
      geo = build([part(puff(o.rx * 2, o.ry * 1.7, 0.9, 0.12), 0xa9a294, { at: [0, 0.02, 0], jitter: 0.015, surf: 'stone' }), ...[-1.1, -0.55, 0, 0.55, 1.1].map((x) => part(torus(0.12, 0.022, 7, 18), 0x4a443b, { at: [x, 0.02, 0.45], surf: 'plain' }))]);
    } else if (o.kind === 'rock') {
      geo = build([part(boulder(1, o.seed * 90, 5), r.pick([0x8c867e, 0x7c7974, 0x9a9084]), { scale: [o.rx * 1.02, o.ry * 1.04, 0.72] })]);
    } else {
      // A gnarled root with side shoots, following one gentle curve.
      const n = 16, at = (u: number): [number, number, number] => [u * o.rx, Math.sin(u * 4 + o.seed * 9) * 0.09, Math.cos(u * 3 + o.seed * 5) * 0.03], bits: THREE.BufferGeometry[] = [];
      const limb = (a: number[], b: number[], r0: number, r1: number) => { const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize())); bits.push(part(cyl(r1, r0, d.length() * 1.12, 7), 0x7b5d3e, { at: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], rot: [e.x, e.y, e.z], surf: 'wood' })); };
      const thick = (u: number) => o.ry * (1 - Math.abs(u) * 0.72);
      for (let i = 0; i < n; i++) { const u = (i / n) * 2 - 1, w = ((i + 1) / n) * 2 - 1; limb(at(u), at(w), thick(u), thick(w)); }
      for (let i = 0; i < 6; i++) { const u = r.range(-0.8, 0.8), p = at(u), dir = i % 2 ? 1 : -1, q = [p[0] + r.range(0.08, 0.2) * dir, p[1] - r.range(0.08, 0.22), p[2] + 0.03], z = [q[0] + r.range(-0.08, 0.12), q[1] - r.range(0.06, 0.2), q[2]]; limb(p, q, o.ry * 0.3, o.ry * 0.2); limb(q, z, o.ry * 0.2, o.ry * 0.06); }
      geo = build(bits);
    }
    const m = mesh(geo);
    // Poke through the cut face so players can read the ground and plan around it.
    m.position.set(o.x, o.y, o.kind === 'rock' ? -0.34 : 0.02);
    this.scene.add(m); this.obstacles.set(o, m);
    if (o.kind === 'rock') { const back = new THREE.Mesh(geo, m.material); back.position.set(0, 0, -1.35); m.add(back); }
  }

  removeObstacle(o: Obstacle) {
    const m = this.obstacles.get(o);
    if (m) { this.scene.remove(m); m.geometry.dispose(); this.obstacles.delete(o); }
    this.dirt.burst({ x: o.x, y: o.y + o.ry, count: o.kind === 'rock' ? 34 : 16, colors: o.kind === 'rock' ? [0x8c867e, 0xa8a197, 0x6d6964] : [0x8d6a47, 0x6a4a30], speed: 3.4, up: 4, size: 0.2, life: 1.1, spread: o.rx });
  }
  nudgeObstacle(o: Obstacle) { const m = this.obstacles.get(o); if (m && !o.slab) m.rotation.z = (Math.random() - 0.5) * 0.09; }

  /** Create or refresh meshes for finds, but only once soil has actually been cleared from them. */
  syncFinds(buried: readonly Buried[], camX: number) {
    for (const b of buried) {
      let g = this.finds.get(b);
      if (b.collected) { if (g) { this.scene.remove(g); disposeModel(g); this.finds.delete(b); } continue; }
      if (Math.abs(b.x - camX) > 25) continue;
      const e = exposure(this.terrain, b);
      if (!g && e > 0.04) {
        g = createTreasureModel(b.def, b.item.condition, this.engine.env);
        g.scale.setScalar(b.def.size); g.rotation.set(-0.25, b.bias * 0.7, b.bias * 0.5);
        this.scene.add(g); this.finds.set(b, g);
      }
      if (g) {
        g.visible = e > 0.02; g.position.set(b.x, b.y, -1.15);
        if (e > 0.3 && b.def.rarity !== 'junk' && Math.random() < 0.05) this.glow.burst({ x: b.x, y: b.y + b.def.size, count: 1, colors: [0xfff3b8, 0xffd75a], speed: 0.4, up: 0.7, size: 0.09, life: 0.7, gravity: 0, spread: b.def.size * 2 });
      }
    }
  }

  spoil(x: number, volume: number, color: number) {
    let m = this.mounds.find((k) => Math.abs(k.x - x) < 1.5);
    if (!m) {
      const g = build([part(boulder(1, x, 5), color, { scale: [1.35, 0.5, 0.55], surf: 'stone' }), ...Array.from({ length: 22 }, (_, i) => { const a = i * 2.4, d = 0.75 + (i % 5) * 0.14; return part(boulder(0.05 + (i % 4) * 0.025, i + 1, 2), color, { at: [Math.cos(a) * 1.3 * d, 0.06, Math.sin(a) * 0.55 * d], surf: 'stone' }); })]);
      m = { mesh: mesh(g), x, vol: 0 }; m.mesh.position.set(x, this.terrain.originalAt(x) - 0.05, -2.8); this.scene.add(m.mesh); this.mounds.push(m);
    }
    m.vol += volume; m.mesh.scale.setScalar(Math.min(1.25, Math.pow(m.vol, 0.42) * 0.72));
  }

  flag(x: number, n: number) {
    const f = mesh(build([part(cyl(0.022, 0.022, 0.9, 5), 0x6a452c, { at: [0, 0.45, 0] }), part(box(0.34, 0.22, 0.02), n % 2 ? 0xe2574c : 0xf0b93a, { at: [0.18, 0.78, 0], sway: 0.02 })]));
    f.position.set(x, this.terrain.originalAt(x), -2.1); this.scene.add(f); return f;
  }

  pulse(x: number, y: number, strength: number, color?: number) {
    const p = this.pulses[this.nextPulse++ % this.pulses.length];
    p.t = 0; p.mesh.visible = true; p.mesh.position.set(x, y + 0.05, -1.15); p.mesh.userData.s = 0.35 + strength * 0.75;
    const m = p.mesh.material as THREE.MeshBasicMaterial;
    if (color !== undefined) m.color.set(color); else m.color.setHSL(0.16 - strength * 0.14, 1, 0.6);
  }

  /** day: 0 sunrise..1 sunset. night: 0..1 lantern time. */
  update(dt: number, rig: CameraRig, playerX: number, playerY: number, day: number, night: number) {
    this.t += dt;
    const dirty = this.terrain.consumeDirty();
    if (dirty) { this.terrainMesh.update(dirty); this.scenery.trimGrass(dirty); }
    if (this.water) this.water.light.value = 1 - night * 0.93 - smooth(0.7, 1, day) * 0.04;
    this.scenery.update(dt, rig.x, rig.aspect, day, night);
    this.dirt.update(dt, (x) => this.terrain.heightAt(x)); this.glow.update(dt);
    // A raking key light: golden at both ends of the day, with cool skylight filling the shadows.
    const low = smooth(0.55, 1, day), dawn = 1 - smooth(0, 0.3, day);
    this.sun.color.set(this.loc.theme.sun).lerp(WHITE, 0.3 * (1 - low)).lerp(DUSK, Math.max(low * 0.75, dawn * 0.25));
    this.sun.intensity = (5.6 - low * 1.6) * (1 - night * 0.965);
    this.scene.environmentIntensity = (0.7 - low * 0.2) * (1 - night * 0.74);
    this.hemi.intensity = 0.25 + night * 0.75; this.hemi.color.set(0xcfe2ff).lerp(MOON, night);
    // Moving the shadow frame in steps keeps shadow edges from crawling while the camera pans.
    const cx = Math.round(rig.x * 2) / 2, half = Math.min(36, (rig.view * rig.aspect) / 2 * 1.35 + 5), c = this.sun.shadow.camera;
    if (Math.abs(c.right - half) > 0.5) { c.left = -half; c.right = half; c.updateProjectionMatrix(); }
    this.sun.position.set(cx - 15 + smooth(0.42, 0.82, day) * 28, 16 - low * 8 - dawn * 2, 9.5); this.sun.target.position.set(cx, -1, -2);
    if (this.lantern) { this.lanternFill = night; if (this.lampAt) this.lantern.position.copy(this.lampAt); else this.lantern.position.set(playerX, playerY + 1.9, 1.1); this.lantern.intensity = this.lanternFill * (34 + Math.sin(this.t * 13) * 1.6); }
    for (const [, l] of this.lamps) { const k = 1 + Math.sin(this.t * 11 + l.flame.position.x) * 0.06 + Math.sin(this.t * 17.3 + l.flame.position.x * 2) * 0.05; l.light.intensity = l.flame.visible ? 17 * k : 0; l.flame.scale.set(k, k * (1 + Math.sin(this.t * 9 + l.flame.position.x) * 0.1), k); }
    for (const p of this.pulses) {
      if (!p.mesh.visible) continue;
      p.t += dt * 2.6;
      if (p.t >= 1) { p.mesh.visible = false; continue; }
      p.mesh.scale.setScalar(clamp(0.2 + p.t) * p.mesh.userData.s); (p.mesh.material as THREE.MeshBasicMaterial).opacity = 0.9 * (1 - p.t);
    }
  }

  dispose() {
    this.terrainMesh.dispose(); this.scenery.dispose(); this.dirt.dispose(); this.glow.dispose(); this.sun.shadow.map?.dispose(); this.skyLight.dispose();
    this.finds.forEach(disposeModel); this.water?.dispose(); this.blackSand.forEach((m) => (m.material as THREE.Material).dispose()); (this.beam?.material as THREE.Material | undefined)?.dispose(); this.lamps.forEach((l) => (l.flame.material as THREE.Material).dispose());
    // Catches the character, truck, flags, mounds and anything else added along the way.
    this.scene.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) m.geometry.dispose(); });
  }
}
