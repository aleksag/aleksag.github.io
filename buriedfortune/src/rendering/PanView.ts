import * as THREE from 'three';
import { Rng, clamp, damp } from '../core/rng';
import type { PanDef } from '../core/types';
import { treasureById } from '../data/treasures';
import { LEAN, RIM, type Grain, type PanLoad } from '../systems/Panning';
import type { CameraRig } from './CameraRig';
import { boulder, mesh, shared, span } from './geo';
import { ELBOW, panHand, panSleeve, SLEEVE, WRIST } from './models/hands';
import { buildPan, PAN } from './models/equipment';
import { createTreasureModel, disposeModel } from './models/treasures';
import { surfaces } from './Surfaces';

const TAU = Math.PI * 2, RINGS = 40, SPOKES = 96, PEBBLES = 130, DROPS = 60, GRAINS = 1900;
/** Height on screen of a unit of bed depth. */
const HEAP = 0.62;
/** The water's surface follows the simulation on a round sheet of this many rings and spokes. */
const WR = 22, WS = 64;
const floorAt = (r: number) => (r < PAN.base ? 0.022 : 0.02 + ((r - PAN.base) / (PAN.rim - PAN.base)) * (PAN.depth - 0.02));

interface Stone { g: Grain; size: number; spin: number; out: number; p: THREE.Vector3 }
/** A loose grain riding on the sand or in the water above it. Only for show: where sand is and how it moves is the simulation's business. */
interface Speck { x: number; z: number; y: number; hop: number; size: number; dark: number; seed: number; out: number }
interface Drop { p: THREE.Vector3; v: THREE.Vector3; life: number; size: number }
interface GoldBit { fleck: Grain; o: THREE.Object3D; size: number; pos: THREE.Vector3; gone: number; seed: number }

/** The pan held up to the lens: gravel, sand, water, gold and the hands that work it. Reads a PanLoad and holds no rules. */
export class PanView {
  readonly group = new THREE.Group();
  private pan = new THREE.Group();
  private sand: THREE.Mesh; private water: THREE.Mesh; private spill: THREE.Mesh;
  private pebbles: THREE.InstancedMesh; private drops: THREE.InstancedMesh; private grains: THREE.InstancedMesh; private specks: Speck[] = [];
  private stones: Stone[] = []; private wetDrops: Drop[] = []; private gold: GoldBit[] = [];
  private flakeGeo: THREE.BufferGeometry[]; private flakeMat: THREE.MeshStandardMaterial;
  private arms: { hand: THREE.Mesh; fore: THREE.Mesh }[] = [];
  private load: PanLoad | null = null;
  private show = 0; private nextDrop = 0; private t = 0;
  private uDay = { value: 1 }; private uMud = { value: 1 }; private uFlow = { value: 0 }; private uSpin = { value: 0 }; private tints: THREE.Color[] = [];
  private m = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private s = new THREE.Vector3(); private v = new THREE.Vector3();
  private fresh = true;
  private disposables: { dispose(): void }[] = [];

  constructor(def: PanDef, private env: THREE.Texture) {
    this.group.visible = false; this.group.add(this.pan);
    const body = mesh(buildPan(def)); this.pan.add(body);

    // Sand: a polar sheet whose heights are set every frame, so it slumps, slides to the lip and thins out. Where it is thinner than a grain the shader leaves only scattered grains.
    const g = new THREE.BufferGeometry(), idx: number[] = [], n = RINGS * (SPOKES + 1);
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 3).fill(0).map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
    for (let k = 1; k < RINGS; k++) for (let i = 1; i <= SPOKES; i++) { const p = k * (SPOKES + 1) + i, o = p - SPOKES - 1; idx.push(o - 1, o, p - 1, o, p, p - 1); }
    g.setAttribute('mix4', new THREE.BufferAttribute(new Float32Array(n * 4), 4)); g.setIndex(idx);
    const sm = new THREE.MeshStandardMaterial({ roughness: 0.62, side: THREE.DoubleSide });
    sm.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, surfaces, { uTime: shared.time });
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 mix4; varying vec4 vM; varying vec2 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = position.xz; vM = mix4;');
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', `#include <common>
          varying vec2 vP; varying vec4 vM; uniform sampler2D uRelief, uDetail; uniform float uTime; vec2 bump;
          float h1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
          // Close-packed grains: the nearest one's height (a round cap), its random number, and the slope of its side.
          vec4 pack(vec2 p){ vec2 c = floor(p), f = fract(p); float best = 9.; vec2 to = vec2(0.); float id = 0.;
            for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 o = vec2(float(i), float(j)), g = c + o; float a = h1(g), b = h1(g + 17.3); vec2 d = o + vec2(a, b) * .8 + .1 - f; float e = dot(d, d) / (.55 + .7 * h1(g + 5.1)); if (e < best) { best = e; to = d; id = h1(g + 9.7); } }
            return vec4(max(0., 1. - best * 1.7), id, -to); }`)
        .replace('#include <color_fragment>', `#include <color_fragment>
          // vM: depth of the sand, how black it is, and which way its top is moving. The grain pattern rides along in two fading phases.
          float deep = vM.x, go = length(vM.zw); vec2 run = vM.zw * min(1., .9 / (go + 1e-4)) * .35; float t1 = fract(uTime * 1.6), t2 = fract(uTime * 1.6 + .5), w = abs(t1 * 2. - 1.), still = 1. - smoothstep(.01, .06, go);
          vec2 p1 = vP - run * (t1 - .5) * (1. - still), p2 = vP - run * (t2 - .5) * (1. - still) + (1. - still) * .37;
          vec4 A = pack(p1 * 84.), B = pack(p2 * 84.), C = pack(p1 * 185. + 7.); if (w > h1(floor(p1 * 84.) + 3.) && still < .5) A = B;
          float big = texture2D(uRelief, vP * .16).a, mid = texture2D(uDetail, vP * .5).r;
          // A bed thinner than a grain is not a sheet: only as many grains as there is sand for.
          float cover = smoothstep(.0, .03, deep + (mid - .5) * .010), keep = max(step(A.y, cover * 1.15 - .08) * step(.1, A.x), step(C.y, cover * 1.3 - .25) * step(.1, C.x)); if (cover < .97 && keep < .5) discard;
          float fine = step(A.x, .22), id = mix(A.y, C.y, fine), dome = mix(A.x, C.x * .6, fine); bump = mix(A.zw, C.zw * .7, fine);
          vec3 tone = mix(vec3(.215, .15, .088), vec3(.43, .335, .215), id); tone = mix(tone, vec3(.60, .56, .49), step(.86, fract(id * 7.3))); tone = mix(tone, vec3(.17, .085, .05), step(.93, fract(id * 13.7))); tone *= .82 + big * .4;
          vec3 black = mix(vec3(.014, .013, .017), vec3(.085, .08, .09), fract(id * 5.1)); black = mix(black, vec3(.22, .065, .045), step(.9, fract(id * 11.3)));
          diffuseColor.rgb = mix(tone, black, step(fract(id * 3.7) * .92 + .04, vM.y)) * (.5 + .62 * smoothstep(0., .55, dome));`)
        .replace('#include <normal_fragment_maps>', 'vec2 rl = (texture2D(uRelief, vP * .5).xy - .5) * .5 - bump * .9; normal = normalize(normal + mat3(viewMatrix) * vec3(-rl.x, 0., -rl.y));');
    };
    this.sand = new THREE.Mesh(g, sm); this.sand.frustumCulled = false; this.sand.receiveShadow = true; this.pan.add(this.sand);

    this.pebbles = new THREE.InstancedMesh(boulder(1, 5, 2), new THREE.MeshStandardMaterial({ roughness: 0.38 }), PEBBLES);
    this.pebbles.frustumCulled = false; this.pebbles.castShadow = this.pebbles.receiveShadow = true; this.pan.add(this.pebbles);

    this.grains = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ roughness: 0.55 }), GRAINS); this.grains.frustumCulled = false; this.grains.receiveShadow = true; this.pan.add(this.grains);

    const wg = new THREE.BufferGeometry(), wn = WR * (WS + 1), wi: number[] = [];
    for (let j = 1; j < WR; j++) for (let i = 1; i <= WS; i++) { const p = j * (WS + 1) + i, o = p - WS - 1; wi.push(o - 1, o, p - 1, o, p, p - 1); }
    wg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(wn * 3), 3)); wg.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(wn * 3), 3)); wg.setAttribute('run', new THREE.BufferAttribute(new Float32Array(wn * 4), 4)); wg.setIndex(wi);
    const wm = new THREE.MeshStandardMaterial({ transparent: true, roughness: 0.06, depthWrite: false });
    wm.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, surfaces, { uTime: shared.time, uMud: this.uMud, uSpin: this.uSpin });
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 run; varying vec4 vRun; varying vec2 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = position.xz; vRun = run;');
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec4 vRun; varying vec2 vP; uniform sampler2D uRelief; uniform float uTime, uMud, uSpin; vec2 rip; float froth;')
        .replace('#include <color_fragment>', `#include <color_fragment>
          // vRun: depth of the water, and which way it is running. The ripples travel with the current, in two fading phases so they never smear.
          float deep = vRun.x, fast = length(vRun.yz); if (deep < .003) discard;
          float cs = cos(uSpin), sn = sin(uSpin); vec2 q = mat2(cs, -sn, sn, cs) * vP, run = mat2(cs, -sn, sn, cs) * vRun.yz * .5; float t1 = fract(uTime * 1.3), t2 = fract(uTime * 1.3 + .5), mixT = abs(t1 * 2. - 1.);
          vec4 ra = texture2D(uRelief, (q - run * t1) * .17), rb = texture2D(uRelief, (q - run * t2) * .17 + .37), r4 = mix(ra, rb, mixT);
          rip = (r4.xy - .5) * (.5 + fast * .35) + (texture2D(uRelief, q * .31 - uTime * .012).xy - .5) * .4;
          froth = smoothstep(.62, 1.05, r4.a * .7 + smoothstep(1.2, 4., fast) * .35) * (.2 + .5 * smoothstep(.8, 3., fast));
          float cloud = 1. - exp(-vRun.w * 260. * (.4 + 1.2 * r4.a)), murk = max(uMud, cloud); float body = max(1. - exp(-deep * mix(5., 26., uMud)), cloud * .8);
          // Sky caught on the slopes of the ripples.
          float sheen = smoothstep(.0, .5, rip.x * .6 - rip.y) * smoothstep(.01, .05, deep) * (.45 + .25 * uMud);
          diffuseColor.rgb = mix(mix(vec3(.05, .11, .10), vec3(.37, .29, .20), murk), vec3(.8, .76, .68), froth); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.62, .72, .74), sheen); diffuseColor.a = (mix(.12, .82, body) + froth * .4 + sheen * .35) * smoothstep(.003, .02, deep);`)
        .replace('#include <normal_fragment_maps>', 'normal = normalize(normal + mat3(viewMatrix) * vec3(rip.x, 0., -rip.y) * .4);');
    };
    this.water = new THREE.Mesh(wg, wm); this.water.renderOrder = 6; this.water.frustumCulled = false; this.pan.add(this.water);

    // The sheet of water going over the lip.
    const sg = new THREE.PlaneGeometry(1, 1, 24, 14), sp = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...surfaces, uTime: shared.time, uFlow: this.uFlow, uMud: this.uMud, uDay: this.uDay },
      vertexShader: 'varying vec2 u; void main(){ u = uv; float k = 1. - uv.y; vec3 p = vec3(position.x * (.95 - k * .3), -k * k * 1.15, k * .42 + .06 * cos(position.x * 3.) ); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }',
      fragmentShader: `varying vec2 u; uniform sampler2D uRelief; uniform float uTime, uFlow, uMud, uDay; void main(){
        float k = 1. - u.y, n = texture2D(uRelief, vec2(u.x * .32, u.y * .12 + uTime * .55)).a, f = texture2D(uRelief, vec2(u.x * .9, u.y * .25 + uTime * .9)).a;
        float edge = smoothstep(0., .22, u.x) * smoothstep(1., .78, u.x), a = smoothstep(.55 - uFlow * .32 + k * .2, .72, n * .7 + f * .35) * edge * smoothstep(1., .45, k) * smoothstep(0., .25, uFlow);
        gl_FragColor = vec4(mix(vec3(.5, .62, .6), vec3(.34, .25, .15), uMud) * (.65 + f * .9) * uDay, a * .85); }`,
    });
    this.spill = new THREE.Mesh(sg, sp); this.spill.renderOrder = 7; this.spill.frustumCulled = false; this.group.add(this.spill);
    this.drops = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshStandardMaterial({ color: 0xb9d2cf, roughness: 0.05, transparent: true, opacity: 0.75 }), DROPS); this.drops.frustumCulled = false; this.group.add(this.drops);
    for (let i = 0; i < DROPS; i++) this.wetDrops.push({ p: new THREE.Vector3(), v: new THREE.Vector3(), life: 0, size: 0.02 });

    this.flakeGeo = [3, 8, 14, 21].map((k) => { const f = boulder(1, k, 3); f.scale(1, 0.34, 0.72 + (k % 3) * 0.12); f.computeVertexNormals(); return f; });
    this.flakeMat = new THREE.MeshStandardMaterial({ color: 0xffbf2e, metalness: 1, roughness: 0.24, envMap: env, envMapIntensity: 1.5, emissive: 0x5a3200, emissiveIntensity: 0.55 });
    for (const s of [-1, 1]) {
      const hand = mesh(panHand(s)), fore = mesh(panSleeve()); this.pan.add(hand); this.group.add(fore); this.arms.push({ hand, fore });
      this.disposables.push(hand.geometry, fore.geometry);
    }
    this.disposables.push(g, sm, this.pebbles.geometry, this.pebbles.material as THREE.Material, wg, wm, sg, sp, this.drops.geometry, this.drops.material as THREE.Material, ...this.flakeGeo, this.flakeMat);
  }

  /** 0 when put away, 1 when held up. */
  get presence() { return this.show; }

  begin(load: PanLoad, seed: number, colors: number[]) {
    this.clearGold(); this.load = load; this.group.visible = true; this.show = 0; this.fresh = true;
    const rng = new Rng(seed), c = new THREE.Color(); this.stones = [];
    for (const g of load.grains) {
      if (g.kind === 'gold' || this.stones.length >= PEBBLES) continue; const i = this.stones.length;
      this.stones.push({ g, size: g.size, spin: rng.range(-3, 3), out: 0, p: new THREE.Vector3() });
      c.set(rng.pick(colors)).multiplyScalar(rng.range(0.55, 1.25)); this.pebbles.setColorAt(i, c);
    }
    for (let i = this.stones.length; i < PEBBLES; i++) this.pebbles.setMatrixAt(i, this.m.makeScale(0, 0, 0));
    this.pebbles.instanceColor!.needsUpdate = true;
    this.tints = colors.map((k) => new THREE.Color(k)); this.specks = [];
    for (let i = 0; i < GRAINS; i++) { const k: Speck = { x: 0, z: 0, y: 0, hop: 0, size: 0.0038 + rng.next() ** 3 * 0.0095, dark: 0, seed: rng.next(), out: 2 }; this.specks.push(k); this.place(k, i); }
    for (const fleck of load.grains) {
      if (fleck.kind !== 'gold') continue; const size = fleck.size; let o: THREE.Object3D;
      if (fleck.item) { o = createTreasureModel(treasureById(fleck.item.defId), fleck.item.condition, this.env); o.scale.setScalar(size); } else { o = new THREE.Mesh(rng.pick(this.flakeGeo), this.flakeMat); o.castShadow = true; }
      o.rotation.set(rng.range(-0.3, 0.3), rng.range(0, TAU), rng.range(-0.3, 0.3)); this.pan.add(o);
      this.gold.push({ fleck, o, size, pos: new THREE.Vector3(), gone: 0, seed: rng.next() });
    }
  }
  end() { this.load = null; }
  private clearGold() { for (const b of this.gold) { this.pan.remove(b.o); if (b.fleck.item) disposeModel(b.o); } this.gold = []; }

  private scaleFor(rig: CameraRig) { const a = rig.aspect; return Math.min(0.31, Math.max(0.25 * a, Math.min(0.34 * a, 0.25))); }
  /** Radius of the pan on screen, in pixels. */
  radius(rig: CameraRig, height: number) { return this.scaleFor(rig) * height; }
  /** Middle of the pan in the world, for measuring the pointer against. */
  centre(out = new THREE.Vector3()) { return out.set(0, 0.1, 0).applyMatrix4(this.group.matrixWorld); }
  /** The visible gold under a pointer, if any. */
  pick(project: (v: THREE.Vector3) => { x: number; y: number }, x: number, y: number, reach: number, ok: (g: Grain) => boolean): Grain | null {
    let best: Grain | null = null, d = reach;
    for (const b of this.gold) { if (!this.load?.visible(b.fleck) || !ok(b.fleck)) continue; const s = project(b.o.getWorldPosition(this.v)), k = Math.hypot(s.x - x, s.y - y) - (b.fleck.item ? 14 : 0); if (k < d) { d = k; best = b.fleck; } }
    return best;
  }
  /** The big stone under a pointer, if any. */
  stoneAt(project: (v: THREE.Vector3) => { x: number; y: number }, x: number, y: number): Grain | null {
    let best: Grain | null = null, d = 30;
    for (const s of this.stones) { if (s.g.state !== 'in' || s.size < 0.05 || !this.load?.visible(s.g)) continue; const q = project(this.pan.localToWorld(this.v.copy(s.p))), k = Math.hypot(q.x - x, q.y - y); if (k < d) { d = k; best = s.g; } }
    return best;
  }
  positionOf(f: Grain, out = new THREE.Vector3()) { return this.gold.find((b) => b.fleck === f)?.o.getWorldPosition(out) ?? this.centre(out); }

  update(dt: number, rig: CameraRig, sunny: number) {
    if (!this.group.visible) return;
    this.t += dt; this.uDay.value = 0.22 + sunny * 0.78; const { load, pan, group } = this;
    this.show = load ? damp(this.show, 1, 6, dt) : Math.max(0, this.show - dt * 3.2);
    if (!load && this.show <= 0) { group.visible = false; this.clearGold(); return; }
    // Held in front of the lens at a constant size on screen, whatever the zoom is doing.
    const dist = rig.view / 2 / Math.tan((rig.camera.fov * Math.PI) / 360), D = Math.max(rig.camera.near + 3, dist * 0.62), high = 2 * D * Math.tan((rig.camera.fov * Math.PI) / 360), size = this.scaleFor(rig) * high, k = this.show * this.show * (3 - 2 * this.show);
    group.scale.setScalar(size); group.quaternion.copy(rig.camera.quaternion).multiply(this.q.setFromEuler(this.e.set(0.93, 0, 0)));
    group.position.set(0, high * (-0.035 - (1 - k) * 1.05), -D).applyQuaternion(rig.camera.quaternion).add(rig.camera.position);

    // Everything below is drawn where the simulation has it.
    const tip = load?.tip ?? 0, flow = tip > 0 ? load?.flow ?? 0 : 0, ease = this.fresh ? 1 : 1 - Math.exp(-14 * dt); this.fresh = false;
    if (load) { const knock = load.jolt > 0 ? Math.sin(load.jolt * 24) * load.jolt * 0.014 : 0; pan.position.set(load.px + knock, 0, load.pz); pan.rotation.set(tip * LEAN + load.vz * 0.02, 0, -load.vx * 0.03); this.uSpin.value += load.spin * load.loose * dt * 0.3; }
    this.uMud.value = damp(this.uMud.value, load ? load.mud : 0, 5, dt); this.uFlow.value = damp(this.uFlow.value, clamp(flow / 1.5), 8, dt);

    const g = this.sand.geometry, p = g.attributes.position as THREE.BufferAttribute, mx = g.attributes.mix4 as THREE.BufferAttribute;
    if (load) {
      for (let i = 0; i <= SPOKES; i++) { const a = (i / SPOKES) * TAU, ca = Math.cos(a), sa = Math.sin(a); for (let j = 0; j < RINGS; j++) {
        const q = j * (SPOKES + 1) + i, r = (j / (RINGS - 1)) * 0.985, x = ca * r, z = sa * r, h = this.sandAt(load, x, z), y = floorAt(r) + this.topAt(load, x, z, h);
        p.setXYZ(q, x, p.getY(q) + (y - p.getY(q)) * ease, z); mx.setXYZW(q, mx.getX(q) + (h - mx.getX(q)) * ease, mx.getY(q) + (load.at(load.dark, x, z) - mx.getY(q)) * ease, load.at(load.rx, x, z), load.at(load.rz, x, z));
      } }
      p.needsUpdate = mx.needsUpdate = true; g.computeVertexNormals(); this.drawSpecks(load, dt);
    }
    this.stones.forEach((s, i) => {
      if (s.out >= 1) return; const n = s.g, r = Math.hypot(n.x, n.z);
      if (n.state === 'in') s.p.lerp(this.v.set(n.x, floorAt(Math.min(1, r)) + (load ? n.y : 0) * HEAP + s.size * 0.35, n.z), ease); else s.out = Math.min(1, s.out + dt * 1.8);
      if (s.out >= 1) { this.pebbles.setMatrixAt(i, this.m.makeScale(0, 0, 0)); return; }
      this.v.copy(s.p); if (s.out > 0) this.fall(this.v, s.out); const k = s.size * (s.out > 0.8 ? (1 - s.out) * 5 : 1), turn = (n.x + n.z) * 5 / (1 + s.size * 20);
      this.pebbles.setMatrixAt(i, this.m.compose(this.v, this.q.setFromEuler(this.e.set(s.spin + turn + s.out * 7, s.spin * 2 + n.x * 3, s.spin * 0.7 + turn * 0.6)), this.s.set(k * 1.2, k * 0.8, k)));
    });
    this.pebbles.instanceMatrix.needsUpdate = true;

    for (const b of this.gold) {
      const f = b.fleck; let k = 1;
      if (f.state === 'in') { this.v.set(f.x, floorAt(Math.min(1, Math.hypot(f.x, f.z))) + f.y * HEAP + b.size * 0.3, f.z); b.pos.lengthSq() ? b.pos.lerp(this.v, ease) : b.pos.copy(this.v); b.o.position.copy(b.pos); }
      else {
        b.gone += dt * (f.state === 'lost' ? 0.8 : 3.6); const o = Math.min(1, b.gone); b.o.position.copy(b.pos);
        if (f.state === 'lost') { this.fall(b.o.position, o); k = 1.3 + Math.sin(o * Math.PI) * 0.9; } else { b.o.position.add(this.v.set((1.25 - b.pos.x) * o * o, Math.sin(o * Math.PI * 0.6) * 0.75, (0.75 - b.pos.z) * o * o)); k = 1.25 - o * 0.7; }
      }
      b.o.scale.setScalar(b.size * k); b.o.visible = b.gone < 1;
    }
    // Bright flakes catch the sun in turn.
    this.flakeMat.emissiveIntensity = (0.45 + 0.3 * Math.sin(this.t * 5)) * (0.4 + sunny * 0.6);

    group.updateMatrixWorld(true);
    const lipY = Math.cos(tip * LEAN) * PAN.depth - Math.sin(tip * LEAN) * PAN.rim, lipZ = Math.cos(tip * LEAN) * PAN.rim + Math.sin(tip * LEAN) * PAN.depth;
    if (load) this.drawWater(load, ease);
    this.spill.position.set(0, lipY + 0.012, lipZ - 0.01); this.spill.visible = this.uFlow.value > 0.03;
    const slop = load && Math.abs(load.tip) < 0.15 ? clamp((Math.hypot(load.sx, load.sz) - 0.28) * 6) : 0; this.nextDrop -= dt * (flow * 26 + slop * 70);
    while (this.nextDrop < 0) {
      this.nextDrop += 1; const d = this.wetDrops.find((x) => x.life <= 0); if (!d) break;
      const wild = slop > 0 && Math.random() < 0.7, a = wild ? Math.atan2(load!.sz, load!.sx) + (Math.random() - 0.5) : Math.PI / 2 + (Math.random() - 0.5) * 0.9;
      d.p.set(Math.cos(a) * 1.0, wild ? 0.34 : lipY + 0.02, wild ? Math.sin(a) : lipZ - 0.04); d.v.set(Math.cos(a) * 0.5 + (Math.random() - 0.5) * 0.3, wild ? 1 + Math.random() * 0.8 : 0.15 + Math.random() * 0.3, Math.sin(a) * 0.55); d.life = 0.7; d.size = 0.008 + Math.random() * 0.016;
    }
    this.wetDrops.forEach((d, i) => { if (d.life > 0) { d.life -= dt; d.v.y -= dt * 3.4; d.p.addScaledVector(d.v, dt); } const g = d.life > 0 ? d.size : 0; this.drops.setMatrixAt(i, this.m.compose(d.p, this.q.identity(), this.s.set(g, g * 1.35, g))); }); this.drops.instanceMatrix.needsUpdate = true;

    // The hands hold the pan and go where it goes. The elbows stay put, so the sleeves swing and the wrists bend.
    this.arms.forEach(({ fore }, i) => {
      const s = i ? 1 : -1, wrist = new THREE.Vector3(s * WRIST[0], WRIST[1], WRIST[2]), elbow = new THREE.Vector3(s * ELBOW[0], ELBOW[1], ELBOW[2]);
      wrist.addScaledVector(this.v.subVectors(elbow, wrist).normalize(), 0.07).applyMatrix4(pan.matrix); span(fore, elbow, wrist, new THREE.Vector3(0, 1, 0.4), SLEEVE);
    });
  }
  private sandAt(load: PanLoad, x: number, z: number) { return load.at(load.sand, x, z) + load.at(load.iron, x, z); }
  /** How high the sand stands above the metal. Pebbles buried in it lift it; pebbles alone on the metal do not. */
  private topAt(load: PanLoad, x: number, z: number, h: number) { return (h + Math.max(0, load.at(load.bed, x, z) - h) * 0.75 * clamp(h / 0.05)) * HEAP + 0.001; }
  /** Put a loose grain down somewhere the pan still has sand. */
  private place(k: Speck, i: number) {
    const load = this.load!; for (let n = 0; n < 6; n++) { const a = Math.random() * TAU, r = Math.sqrt(Math.random()) * 0.97, x = Math.cos(a) * r, z = Math.sin(a) * r, h = this.sandAt(load, x, z) + load.at(load.cloud, x, z) * 6; if (Math.random() * 0.012 > h) continue;
      k.x = x; k.z = z; k.out = 0; k.hop = 0; k.y = 0; k.dark = Math.random() < load.at(load.dark, x, z) ? 1 : 0; const c = this.v3; if (k.dark) c.set(k.seed < 0.12 ? 0x5a1d14 : 0x1d1c20); else c.copy(this.tints[(k.seed * 97 | 0) % this.tints.length]).multiplyScalar(0.6 + k.seed * 0.6); this.grains.setColorAt(i, c); this.tinted = true; return; }
    k.out = 2;
  }
  private v3 = new THREE.Color(); private tinted = false;
  /** Loose grains creep with the top of the sand, and hop along in the water where it runs hard. */
  private drawSpecks(load: PanLoad, dt: number) {
    this.specks.forEach((k, i) => {
      if (k.out >= 1) { if (Math.random() < dt * 6) this.place(k, i); if (k.out >= 1) { this.grains.setMatrixAt(i, this.m.makeScale(0, 0, 0)); return; } }
      if (k.out > 0) k.out = Math.min(1, k.out + dt * 1.9);
      else {
        const ux = load.at(load.wx, k.x, k.z), uz = load.at(load.wz, k.x, k.z), u = Math.hypot(ux, uz), h = this.sandAt(load, k.x, k.z), deep = load.at(load.deep, k.x, k.z), slow = k.dark ? 0.5 : 1;
        if (k.hop <= 0 && u > 1 && deep > 0.01 && Math.random() < (u - 0.9) * 2.2 * slow * dt) k.hop = 0.01;
        if (k.hop > 0) { k.hop += dt * (k.dark ? 5 : 3.4); const e = 0.6 + 0.4 * k.seed; k.x += ux * 0.7 * e * dt; k.z += uz * 0.7 * e * dt; k.y = Math.sin(Math.min(1, k.hop) * Math.PI) * Math.min(0.045, 0.012 + deep * 0.5); if (k.hop >= 1) { k.hop = 0; k.y = 0; } }
        else { const e = 0.5 + k.seed * 0.5, j = load.loose * 0.05 * Math.sqrt(dt); k.x += load.at(load.rx, k.x, k.z) * e * dt + (Math.random() - 0.5) * j; k.z += load.at(load.rz, k.x, k.z) * e * dt + (Math.random() - 0.5) * j; if (h < 0.004 && Math.random() < dt * 1.5 * (1 - h / 0.004)) k.out = 2; else if (Math.random() < dt * 0.12) k.out = 2; }
        const r = Math.hypot(k.x, k.z); if (r > 0.975) { if (k.z > 0.35 && load.tip > 0.2) k.out = 0.01; else { k.x *= 0.97 / r; k.z *= 0.97 / r; } }
        if (k.out >= 2) { this.grains.setMatrixAt(i, this.m.makeScale(0, 0, 0)); return; }
      }
      const r = Math.min(1, Math.hypot(k.x, k.z)); this.v.set(k.x, floorAt(r) + this.topAt(load, k.x, k.z, this.sandAt(load, k.x, k.z)) + k.y + k.size * 0.25, k.z); if (k.out > 0) this.fall(this.v, k.out);
      const z = k.size * (k.out > 0.8 ? (1 - k.out) * 5 : 1); this.grains.setMatrixAt(i, this.m.compose(this.v, this.q.setFromEuler(this.e.set(k.seed * 9 + k.x * 30, k.seed * 31, k.z * 30)), this.s.set(z * (1 + k.seed * 0.4), z * 0.75, z)));
    });
    this.grains.instanceMatrix.needsUpdate = true; if (this.tinted && this.grains.instanceColor) { this.grains.instanceColor.needsUpdate = true; this.tinted = false; }
  }
  /** Lay the sheet over the simulated water. Where the gravel stands dry it lies just under it, so the edge of the pool is the real one. */
  private drawWater(load: PanLoad, ease: number) {
    const g = this.water.geometry, p = g.attributes.position as THREE.BufferAttribute, run = g.attributes.run as THREE.BufferAttribute;
    for (let i = 0; i <= WS; i++) { const a = (i / WS) * TAU, ca = Math.cos(a), sa = Math.sin(a); for (let j = 0; j < WR; j++) {
      const q = j * (WS + 1) + i, r = (j / (WR - 1)) * 0.995, x = ca * r, z = sa * r, deep = Math.max(0, load.at(load.deep, x, z)), y = floorAt(r) + load.at(load.bed, x, z) * HEAP + deep * ((PAN.depth - 0.02) / RIM) - 0.004;
      p.setXYZ(q, x, p.getY(q) + (y - p.getY(q)) * ease, z); run.setXYZW(q, run.getX(q) + (deep - run.getX(q)) * ease, load.at(load.wx, x, z), load.at(load.wz, x, z), load.at(load.cloud, x, z) + load.at(load.haze, x, z));
    } }
    p.needsUpdate = run.needsUpdate = true; g.computeVertexNormals();
  }
  /** Over the lip from where it lay, and down. */
  private fall(v: THREE.Vector3, o: number) { const r = Math.hypot(v.x, v.z) || 1, e = 1 + (o * 0.4) / r; v.x *= e; v.z *= e; v.y = Math.max(v.y, floorAt(Math.min(1, Math.hypot(v.x, v.z))) + 0.03) - Math.max(0, o - 0.35) ** 2 * 3.2; }
  dispose() { this.clearGold(); this.disposables.forEach((d) => d.dispose()); this.pebbles.dispose(); this.grains.geometry.dispose(); (this.grains.material as THREE.Material).dispose(); this.grains.dispose(); this.drops.dispose(); }
}
