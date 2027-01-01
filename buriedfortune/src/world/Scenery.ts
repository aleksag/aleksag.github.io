import * as THREE from 'three';
import type { LocationDef, PropKind } from '../core/types';
import { Rng, noise1, smooth } from '../core/rng';
import { boulder, build, cyl, part, propMaterial, shared, sphere, swayVertex } from '../rendering/geo';
import { surfaces } from '../rendering/Surfaces';
import { PROPS } from '../rendering/models/props';
import { DIST, TILT } from '../rendering/CameraRig';
import { CELL, TerrainData, WATER } from './TerrainData';
import { BAND } from './TerrainMesh';

const BACK = 10;
const BIG: Partial<Record<PropKind, number>> = { barn: 7, manor: 8, ruinhouse: 4, oak: 3, boat: 6 };

/** Everything that is not diggable: meadow, plants, hills, sky and clouds. */
export class Scenery {
  readonly group = new THREE.Group();
  /** Tufts that grow on diggable soil, by terrain column, so they can be removed. */
  private tufts = new Map<number, { mesh: THREE.InstancedMesh; i: number }[]>();
  private layers: { obj: THREE.Object3D; factor: number }[] = [];
  private skyMat: THREE.ShaderMaterial;
  private sky: THREE.Mesh;
  private hillMat!: THREE.ShaderMaterial;
  private disposables: { dispose(): void }[] = [];

  constructor(private terrain: TerrainData, private loc: LocationDef, seed: number, private keepClear: (x: number, z: number) => boolean = () => false) {
    const rng = new Rng(seed + 31);
    this.buildMeadow(seed);
    this.buildGrass(rng);
    this.buildProps(rng);
    this.buildHills(seed);
    this.buildLitter(rng);
    this.skyMat = new THREE.ShaderMaterial({
      depthWrite: false, depthTest: false,
      uniforms: { ...surfaces, uTop: { value: new THREE.Color(loc.theme.skyTop) }, uBot: { value: new THREE.Color(loc.theme.skyBottom) }, uSun: { value: new THREE.Color(loc.theme.sun) }, uDay: { value: 0 }, uNight: { value: 0 }, uAspect: { value: 1.6 }, uDrift: { value: 0 } },
      vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0.99999, 1.); }',
      fragmentShader: `varying vec2 v; uniform sampler2D uRelief; uniform vec3 uTop,uBot,uSun; uniform float uDay,uNight,uAspect,uDrift;
        float cl(vec2 p){ return texture2D(uRelief,p).a*.6+texture2D(uRelief,p*2.7+.3).a*.27+texture2D(uRelief,p*7.1+.6).a*.13; }
        void main(){
          float y = smoothstep(.5,1.,v.y), low = smoothstep(.55,1.,uDay);
          vec3 bot = mix(uBot*1.05, vec3(1.15,.55,.26), low*.8), top = mix(uTop*1.05, vec3(.2,.2,.38), low*.7);
          vec3 c = mix(bot, top, pow(y,.7));
          vec2 sp = vec2(.16 + uDay*.66, .93 - uDay*uDay*.3); float d = length((v-sp)*vec2(uAspect,1.));
          vec3 sun = mix(uSun, vec3(1.,.62,.32), low);
          c += sun*(.55*exp(-d*5.)+.5*exp(-d*16.));
          // Soft cumulus, lit from the sun's side.
          vec2 p = vec2(v.x*uAspect*.2+uDrift, v.y*.42); float n = cl(p), n2 = cl(p+normalize(sp-v+1e-4)*.012);
          float cover = smoothstep(.53,.66,n)*smoothstep(.55,.8,v.y);
          vec3 cc = mix(mix(uBot,vec3(.86,.92,1.),.75)*1.2, vec3(2.,1.95,1.85)*mix(vec3(1.),vec3(1.1,.62,.42),low), clamp(.55+(n-n2)*9.,0.,1.));
          c = mix(c, cc, cover*.85);
          c += sun*9.*smoothstep(.024,.020,d)*(1.-cover*.8);
          c = mix(c, mix(vec3(.05,.075,.17), vec3(.008,.013,.045), y)*(1.+cover*.7), uNight);
          vec2 g = floor(v*vec2(110.*uAspect,110.)), gf = fract(v*vec2(110.*uAspect,110.))-.5; float st = fract(sin(dot(g,vec2(12.9,78.2)))*43758.5);
          c += uNight*(1.-cover)*step(.99,st)*smoothstep(.25,.0,length(gf))*step(.5,v.y)*(.6+st);
          gl_FragColor = vec4(c,1.);
        }`,
    });
    this.sky = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.skyMat);
    this.sky.frustumCulled = false; this.sky.renderOrder = -100;
    this.group.add(this.sky);
    this.disposables.push(this.skyMat, this.sky.geometry);
  }

  /** Ground height anywhere behind the band. */
  groundAt(x: number, z: number) {
    if (this.loc.theme.river) {
      // The channel runs along the front and slips behind the spit where the truck is parked.
      const near = this.terrain.originalAt(x), mid = WATER - 0.5 + noise1(x * 0.3 + z, 21) * 0.14, bank = 0.08 + noise1(x * 0.16 + z * 0.2, 12) * 0.3;
      const bed = near + (mid - near) * smooth(-4.3, -5.4, z); return bed + (bank - bed) * smooth(-6.6 + noise1(x * 0.3, 8) * 0.5, -8.1, z);
    }
    const f = Math.min(1, Math.max(0, (-z - BAND) / 5));
    return this.terrain.originalAt(x) * (1 - f * 0.5) + f * noise1(x * 0.13 + z * 0.21, 12) * 0.45;
  }

  /** Under water, or so close to it that nothing grows. */
  private wet(x: number, z: number) { return !!this.loc.theme.river && (z > -BAND ? this.terrain.originalAt(x) : this.groundAt(x, z)) < WATER + 0.17; }

  private buildMeadow(seed: number) {
    const { terrain, loc } = this, x0 = -30, x1 = terrain.width + 30, step = 0.4, zs = Array.from({ length: 17 }, (_, k) => k * 0.62);
    const nx = Math.ceil((x1 - x0) / step) + 1, pos: number[] = [], col: number[] = [], idx: number[] = [];
    const a = new THREE.Color(loc.theme.grass[0]), b = new THREE.Color(loc.theme.grass[1]), haze = new THREE.Color(loc.theme.sea ? loc.layers[0].color : loc.theme.hills[0]), c = new THREE.Color();
    zs.forEach((dz, k) => {
      for (let i = 0; i < nx; i++) {
        const x = x0 + i * step, z = -BAND - dz;
        pos.push(x, k === 0 ? terrain.originalAt(x) - 0.005 : this.groundAt(x, z), z);
        c.copy(a).lerp(b, 0.5 + 0.5 * noise1(x * 0.4 + k * 3.7, seed % 97)).lerp(haze, (k / zs.length) * 0.3).multiplyScalar(loc.theme.grassAmount > 0.3 ? 0.55 : 0.9);
        if (this.wet(x, z)) c.set(loc.layers[0].color).multiplyScalar(0.8);
        col.push(c.r, c.g, c.b);
        if (k && i) { const p = k * nx + i; idx.push(p - 1 - nx, p - nx, p - 1, p - nx, p, p - 1); }
      }
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96 });
    mat.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, surfaces);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vP; varying float vH;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = position.xz; vH = position.y;');
      s.uniforms.uWet = { value: loc.theme.river ? WATER + 0.14 : -99 };
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vP; varying float vH; uniform float uWet; uniform sampler2D uRelief, uDetail;')
        .replace('#include <color_fragment>', '#include <color_fragment>\nvec4 st = texture2D(uDetail, vP * .3); if (vH < uWet) diffuseColor.rgb *= mix(vec3(.8), mix(vec3(1.1, 1.05, .95), vec3(1.9, 1.8, 1.7), fract(st.b * 7.3)), st.g);\nvec4 re = texture2D(uRelief, vP * .25); diffuseColor.rgb *= (.45 + .5 * texture2D(uDetail, vP * .4).r + .4 * re.z) * (.7 + .6 * texture2D(uRelief, vP * .06).a);')
        .replace('#include <normal_fragment_maps>', 'normal = normalize(normal + mat3(viewMatrix) * vec3(re.x * 2. - 1., 0., -(re.y * 2. - 1.)) * .55);');
    };
    const m = new THREE.Mesh(g, mat); m.receiveShadow = true;
    this.group.add(m); this.disposables.push(g, mat);
  }

  /** Curved blades in tufts. Split into stretches so only what is on screen gets drawn. */
  private buildGrass(rng: Rng) {
    const { terrain, loc } = this, amount = loc.theme.grassAmount, W = terrain.width;
    if (amount <= 0.02) return;
    const pos: number[] = [], nor: number[] = [], col: number[] = [], sway: number[] = [];
    for (let b = 0; b < 8; b++) {
      const a = b * 2.4, r = 0.028 * Math.sqrt(b) * 1.6, x = Math.cos(a) * r, z = Math.sin(a) * r, h = 0.17 + ((b * 37) % 10) * 0.018, yaw = a + 0.6, lx = Math.cos(a) * h * 0.42, lz = Math.sin(a) * h * 0.3;
      const wx = Math.cos(yaw) * 0.0095, wz = Math.sin(yaw) * 0.0095;
      const P = (t: number, side: number) => { const k = (1 - t * 0.35) * side; pos.push(x + lx * t * t + wx * k, h * t * (1 - 0.12 * t), z + lz * t * t + wz * k); nor.push(lx * 1.5, 1, 0.45); const s = 0.4 + 0.75 * t; col.push(s, s, s * (1 - t * 0.12)); sway.push(0.045 * t * t); };
      P(0, -1); P(0, 1); P(0.55, -1); P(0.55, -1); P(0, 1); P(0.55, 1); P(0.55, -1); P(0.55, 1); P(1, 0);
    }
    const g = new THREE.BufferGeometry();
    for (const [n, a, k] of [['position', pos, 3], ['normal', nor, 3], ['color', col, 3], ['aSway', sway, 1]] as const) g.setAttribute(n, new THREE.Float32BufferAttribute(a, k));
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, side: THREE.DoubleSide });
    mat.onBeforeCompile = (s) => {
      s.uniforms.uTime = shared.time; s.uniforms.uWind = shared.wind;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aSway; uniform float uTime; uniform float uWind;').replace('#include <begin_vertex>', swayVertex('aSway'));
      s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0'));
    };
    this.disposables.push(g, mat);
    const LEN = 8, m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), c1 = new THREE.Color(loc.theme.grass[0]), c2 = new THREE.Color(loc.theme.grass[1]), straw = new THREE.Color(0xb39a55), c = new THREE.Color(), v = new THREE.Vector3(), sc = new THREE.Vector3();
    for (let x0 = -16; x0 < W + 16; x0 += LEN) {
      const spots: { x: number; z: number; band: boolean }[] = [];
      for (let i = 0; i < LEN * 105 * amount; i++) { const x = x0 + rng.range(0, LEN); if (x > 0.05 && x < W - 0.05) spots.push({ x, z: -Math.pow(rng.next(), 1.25) * (BAND - 0.02) - 0.01, band: true }); }
      for (let i = 0; i < LEN * 150 * amount; i++) spots.push({ x: x0 + rng.range(0, LEN), z: -BAND - Math.pow(rng.next(), 1.5) * (BACK - BAND), band: false });
      const im = new THREE.InstancedMesh(g, mat, spots.length); im.receiveShadow = true;
      const none = new THREE.Matrix4().makeScale(0, 0, 0);
      spots.forEach((b, i) => {
        if (this.wet(b.x, b.z)) { im.setMatrixAt(i, none); return; }
        // Short where people walk and dig, wilder further back, patchy everywhere.
        const patch = 0.5 + 0.5 * noise1(b.x * 0.5 + b.z * 0.8, 5), s = rng.range(0.55, 1.05) * (b.band ? 0.8 : 1 + patch * 0.75);
        q.setFromEuler(e.set(0, rng.range(0, 6.28), 0));
        im.setMatrixAt(i, m.compose(v.set(b.x, (b.band ? terrain.originalAt(b.x) : this.groundAt(b.x, b.z)) - 0.01, b.z), q, sc.set(s, s * rng.range(0.8, 1.2), s)));
        im.setColorAt(i, c.copy(c1).lerp(c2, patch * 0.6 + rng.next() * 0.4).lerp(straw, rng.next() < 0.12 ? 0.6 : 0.08));
        if (b.band) { const k = Math.round(b.x / CELL); (this.tufts.get(k) ?? this.tufts.set(k, []).get(k)!).push({ mesh: im, i }); }
      });
      im.computeBoundingSphere(); this.group.add(im); this.disposables.push(im);
    }
  }

  /** Remove the tufts that no longer have turf beneath them. */
  trimGrass([a, b]: [number, number]) {
    const zero = new THREE.Matrix4().makeScale(0, 0, 0);
    for (let k = a; k <= b; k++) {
      const list = this.tufts.get(k);
      if (!list || this.terrain.h0[k] - this.terrain.h[k] < 0.05) continue;
      for (const t of list) { t.mesh.setMatrixAt(t.i, zero); t.mesh.instanceMatrix.needsUpdate = true; }
      this.tufts.delete(k);
    }
  }

  /** Pebbles, twigs and wild flowers. */
  private buildLitter(rng: Rng) {
    const W = this.terrain.width, { grassAmount } = this.loc.theme, green = grassAmount > 0.5;
    const flower = (c: number, mid: number) => build([part(cyl(0.006, 0.008, 0.26, 4), 0x5d7f3a, { at: [0, 0.13, 0], sway: 0.02, surf: 'leaf' }), ...[0, 1, 2, 3, 4].map((i) => part(sphere(0.026, 5, 4), c, { at: [Math.cos(i * 1.257) * 0.034, 0.265, Math.sin(i * 1.257) * 0.034], scale: [1, 0.35, 1], sway: 0.02, surf: 'leaf' })), part(sphere(0.018, 5, 4), mid, { at: [0, 0.275, 0], sway: 0.02 })]);
    const kinds: [THREE.BufferGeometry, number, number, number][] = [
      [build([part(boulder(0.07, 4, 2), 0x9a9084, { scale: [1.2, 0.7, 1] })]), W * 2.2, 0.4, 1.5],
      [build([part(cyl(0.012, 0.016, 0.5, 5), 0x6b5c4e, { rot: [0, 0, 1.5], at: [0, 0.02, 0] }), part(cyl(0.006, 0.01, 0.2, 5), 0x6b5c4e, { rot: [0.7, 0, 1.1], at: [0.08, 0.03, 0.06] })]), W * 0.5, 0.6, 1.3],
      ...(green ? [[flower(0xf4efe4, 0xe0b030), W * 1.3, 0.7, 1.2], [flower(0xe2b93a, 0xb07a20), W * 0.8, 0.7, 1.2], [flower(0x8e78c4, 0xe8d070), W * 0.5, 0.7, 1.3]] as [THREE.BufferGeometry, number, number, number][] : []),
    ];
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(), s3 = new THREE.Vector3();
    for (const [geo, n, lo, hi] of kinds) {
      const im = new THREE.InstancedMesh(geo, propMaterial, Math.round(n)); im.castShadow = im.receiveShadow = true; im.frustumCulled = false;
      let cx = 0, cz = -4;
      for (let i = 0; i < im.count; i++) {
        if (i % 6 === 0) { cx = rng.range(-6, W + 6); cz = rng.range(-9, -2.7); }
        const x = cx + rng.range(-1.1, 1.1), z = Math.min(-BAND - 0.08, cz + rng.range(-0.8, 0.8));
        im.setMatrixAt(i, m.compose(v.set(x, this.groundAt(x, z), z), q.setFromAxisAngle(up, rng.range(0, 6.28)), s3.setScalar(geo !== kinds[0][0] && this.wet(x, z) ? 0 : rng.range(lo, hi))));
      }
      this.group.add(im); this.disposables.push(geo, im);
    }
  }

  private buildProps(rng: Rng) {
    const W = this.terrain.width, taken: [number, number, number][] = [];
    for (const [kind, per] of this.loc.theme.props) {
      const variants = PROPS[kind](), count = per <= 2 ? per : Math.round((per * W) / 100);
      const spots: { x: number; z: number; s: number; r: number }[][] = variants.map(() => []);
      const size = BIG[kind] ?? 1;
      for (let i = 0; i < count; i++) for (let tries = 0; tries < 12; tries++) {
        const x = rng.range(-6, W + 6), z = this.loc.theme.river ? rng.range(-11, -8.3) : size > 3.5 ? rng.range(-7.5, -6) : ['oak', 'pine', 'birch', 'palm'].includes(kind) ? rng.range(-9, -4.8) : ['fence', 'bench', 'lamp', 'hedge'].includes(kind) ? rng.range(-4.4, -3.4) : -rng.range(3.4, BACK - 1);
        if (this.keepClear(x, z) || taken.some((t) => Math.abs(t[0] - x) < (t[2] + size) * 0.55 && Math.abs(t[1] - z) < (Math.max(t[2], size) >= 6 ? 6 : 1.3))) continue;
        taken.push([x, z, size]);
        const tree = kind === 'oak' || kind === 'pine' || kind === 'birch' || kind === 'palm';
        const upright = ['barn', 'manor', 'bench', 'fence', 'lamp', 'tent'].includes(kind);
        spots[rng.int(0, variants.length - 1)].push({ x, z, s: upright ? 1 : tree ? rng.range(0.72, 1.05) : rng.range(0.8, 1.25), r: upright ? 0 : rng.range(-0.6, 0.6) });
        break;
      }
      variants.forEach((geo, v) => {
        this.disposables.push(geo);
        // In stretches of the map, so whatever is out of frame costs nothing.
        const stretches = new Map<number, typeof spots[number]>();
        for (const s of spots[v]) { const k = Math.floor(s.x / 16), list = stretches.get(k); if (list) list.push(s); else stretches.set(k, [s]); }
        const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
        for (const list of stretches.values()) {
          const im = new THREE.InstancedMesh(geo, propMaterial, list.length); im.castShadow = im.receiveShadow = true;
          list.forEach((s, i) => im.setMatrixAt(i, m.compose(new THREE.Vector3(s.x, this.groundAt(s.x, s.z) - 0.05, s.z), q.setFromAxisAngle(up, s.r), new THREE.Vector3(s.s, s.s, s.s))));
          im.computeBoundingSphere(); this.group.add(im); this.disposables.push(im);
        }
      });
    }
  }

  /** A painted backdrop in layers, like the back wall of a diorama: hazy, wooded and out of focus. */
  private buildHills(seed: number) {
    const { theme } = this.loc, W = this.terrain.width, haze = new THREE.Color(theme.skyBottom).lerp(new THREE.Color(theme.skyTop), 0.3).multiplyScalar(1.18);
    const mat = this.hillMat = new THREE.ShaderMaterial({
      side: THREE.DoubleSide, uniforms: { ...surfaces, uTint: { value: new THREE.Color() }, uTime: shared.time },
      vertexShader: 'attribute vec3 color; attribute vec2 aHill; varying vec3 c; varying vec3 p; varying vec2 a; void main(){ c=color; p=position; a=aHill; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec3 c; varying vec3 p; varying vec2 a; uniform sampler2D uRelief,uDetail; uniform vec3 uTint; uniform float uTime;
        void main(){ vec3 k=c; float big=texture2D(uRelief,p.xy*vec2(.012,.03)+a.y*.1).a;
          if(a.y>8.5){ float w=texture2D(uRelief,vec2(p.x*.02+uTime*.004,p.y*.35)).a, w2=texture2D(uRelief,vec2(p.x*.09-uTime*.01,p.y*1.7)).a; k*=.78+.4*w; k+=smoothstep(.5,.75,w2)*.09+smoothstep(.62,.66,texture2D(uDetail,vec2(p.x*.3+uTime*.01,p.y*2.6)).r)*.16; }
          else { float wood=smoothstep(.48,.6,big), tree=texture2D(uDetail,p.xy*vec2(.16,.2)).r; k*=mix(.95+.25*big,.6+.55*tree,wood*step(a.y,5.)); k*=.72+.4*smoothstep(-3.,.5,-a.x); 
            if(a.y>5.){ float r=texture2D(uRelief,p.xy*vec2(.05,.035)).x-.5, sn=smoothstep(2.6,1.2,a.x+texture2D(uRelief,p.xy*.06).a*2.6-.8); k=mix(k*(.8+r*1.6),vec3(.95,.97,1.)*(.85+r*1.2),sn); } }
          gl_FragColor=vec4(k*uTint,1.); }`,
    });
    const strip = (z: number, base: number, amp: number, freq: number, color: THREE.Color, factor: number, kind: number, s: number) => {
      const x0 = -60, x1 = W + 60, step = 0.5, pos: number[] = [], idx: number[] = [], col: number[] = [], hill: number[] = [], lift = z * Math.tan(TILT), k = (DIST - z) / DIST;
      const n = Math.floor((x1 - x0) / step) + 1;
      for (let i = 0; i < n; i++) {
        const x = x0 + i * step;
        let y = base + amp * (noise1(x * freq, s) + 0.45 * noise1(x * freq * 2.7, s + 4));
        if (kind === 6) y += amp * (0.5 - Math.abs(noise1(x * 0.23, s + 9))) * 1.5 + 0.22 * noise1(x * 1.1, s + 2);
        else if (kind < 6) y += 0.1 * Math.abs(noise1(x * 1.9, s)) + 0.07 * noise1(x * 4.3, s + 1);
        // Layers sit behind the scene but are placed as the lens sees them, so scale with distance.
        [y, y - 1.6, y - 4, -7].forEach((h) => { pos.push(x, h * k + lift, z); col.push(color.r, color.g, color.b); hill.push(y - h, kind); });
        if (i) for (let j = 0; j < 3; j++) { const p = i * 4 + j; idx.push(p - 4, p - 3, p, p, p - 3, p + 1); }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('aHill', new THREE.Float32BufferAttribute(hill, 2)); g.setIndex(idx);
      const m = new THREE.Mesh(g, mat); m.frustumCulled = false;
      this.layers.push({ obj: m, factor }); this.group.add(m); this.disposables.push(g);
    };
    const c = theme.hills.map((h, i) => new THREE.Color(h).multiplyScalar(0.8).lerp(haze, (0.06 + i * 0.2) * (theme.sea ? 0.4 : 1)));
    if (theme.mountains) strip(-40, 6.4, 1.7, 0.07, new THREE.Color(0x66788a).lerp(haze, 0.3), 0.4, 6, seed % 50);
    const flat = theme.sea ? 0.03 : 1, kind = (i: number) => (theme.sea ? 9 : i);
    strip(-34, 4.7, 1.4 * flat, 0.05, c[2], 0.25, kind(3), (seed + 3) % 50);
    strip(-28, theme.sea ? 4.2 : 3.9, 1.1 * flat, 0.07, c[1], 0.12, kind(2), (seed + 7) % 50);
    strip(-22, theme.sea ? 3.7 : 3.1, 0.8 * flat, 0.1, c[0], 0, kind(1), (seed + 11) % 50);
    this.disposables.push(mat);
  }

  update(dt: number, cameraX: number, aspect: number, day: number, night: number) {
    shared.time.value += dt; shared.lamp.value = 0.3 + night * 2.2 + Math.max(0, day - 0.75) * 2;
    const centre = this.terrain.width / 2;
    for (const l of this.layers) l.obj.position.x = (cameraX - centre) * l.factor;
    // The backdrop is unlit, so tint it by hand for dusk and night.
    const low = Math.max(0, day - 0.6) / 0.4;
    this.hillMat.uniforms.uTint.value.setRGB((1 + low * 0.05) * (1 - night * 0.95), (1 - low * 0.28) * (1 - night * 0.93), (1 - low * 0.45) * (1 - night * 0.84));
    const u = this.skyMat.uniforms; u.uDay.value = day; u.uNight.value = night; u.uAspect.value = aspect; u.uDrift.value = shared.time.value * 0.0012 + cameraX * 0.0015;
  }
  dispose() { this.disposables.forEach((d) => d.dispose()); }
}
