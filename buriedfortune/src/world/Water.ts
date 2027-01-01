import * as THREE from 'three';
import { noise1 } from '../core/rng';
import { shared } from '../rendering/geo';
import { surfaces } from '../rendering/Surfaces';
import type { RiverRock } from '../systems/Panning';
import { WATER } from './TerrainData';

const FAR = -8.4;

/** The river: a clear sheet over the bed, cut open at the front like resin in a diorama. The current runs left to right. */
export class Water {
  readonly group = new THREE.Group();
  private disposables: { dispose(): void }[] = [];
  /** Daylight on the cut face, which is drawn without the scene's lights. */
  readonly light = { value: 1 };

  constructor(width: number, ground: (x: number, z: number) => number, rocks: readonly RiverRock[]) {
    const x0 = -30, x1 = width + 30, step = 0.25, zs = Array.from({ length: 30 }, (_, k) => (k / 29) * FAR), nx = Math.ceil((x1 - x0) / step) + 1;
    const pos: number[] = [], extra: number[] = [], idx: number[] = [];
    zs.forEach((z, k) => {
      for (let i = 0; i < nx; i++) {
        const x = x0 + i * step, depth = WATER - ground(x, z); let foam = 0;
        // White water piles up against a boulder and trails off below it.
        for (const r of rocks) { const dx = x - r.x, dz = (z - r.z) * 1.15, d = Math.hypot(dx, dz) / r.r; if (d < 1.7) foam = Math.max(foam, 1.7 - d); if (dx > 0 && dx < 4.5) foam = Math.max(foam, (1 - dx / 4.5) * Math.exp(-(((Math.abs(dz) - r.r * 0.8) / (0.18 + dx * 0.07)) ** 2)) * 0.8); }
        pos.push(x, WATER, z); extra.push(depth, foam + Math.max(0, noise1(x * 0.35 + z, 3) - 0.55) * 0.8);
        if (k && i) { const p = k * nx + i; idx.push(p - 1 - nx, p - nx, p - 1, p - nx, p, p - 1); }
      }
    });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aWater', new THREE.Float32BufferAttribute(extra, 2)); g.setIndex(idx); g.computeVertexNormals();
    const top = new THREE.MeshStandardMaterial({ transparent: true, roughness: 0.1, metalness: 0 });
    top.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, surfaces, { uTime: shared.time });
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aWater; varying vec2 vWater; varying vec2 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWater = aWater; vP = position.xz;');
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec2 vWater; varying vec2 vP; uniform sampler2D uRelief, uDetail; uniform float uTime; vec2 rip; float foam;')
        .replace('#include <color_fragment>', `#include <color_fragment>
          vec2 a = vP * vec2(.09, .16) - vec2(uTime * .055, 0.), b = vP * vec2(.21, .37) - vec2(uTime * .13, .2 + uTime * .006);
          rip = (texture2D(uRelief, a).xy - .5) * .9 + (texture2D(uRelief, b).xy - .5) * .6;
          float n = texture2D(uRelief, vP * vec2(.16, .8) - vec2(uTime * .11, 0.)).a * .6 + texture2D(uDetail, vP * vec2(.22, 1.1) - vec2(uTime * .16, .3)).r * .4;
          // Long streaks drawn out by the current: sky on one side of each ripple, river bed on the other.
          float streak = texture2D(uRelief, vP * vec2(.047, .42) + rip * .05 - vec2(uTime * .026, uTime * .004)).a * .5 + texture2D(uRelief, vP * vec2(.213, .97) + rip * .09 - vec2(uTime * .1, .4)).a * .5;
          float glint = smoothstep(.49, .68, streak);
          float shore = smoothstep(.09, .0, vWater.x);
          foam = smoothstep(.6, .8, n * .75 + vWater.y * .5 + shore * .3);
          float deep = smoothstep(0., .62, vWater.x);
          diffuseColor.rgb = mix(mix(mix(vec3(.10, .27, .26), vec3(.018, .115, .135), deep), vec3(.36, .55, .62), glint * .5), vec3(.86, .92, .92), foam);
          diffuseColor.a = max(mix(.22, .74, deep) + glint * .16, foam * .9) * smoothstep(-.03, .015, vWater.x);`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(.09, .7, foam);')
        .replace('#include <normal_fragment_maps>', 'normal = normalize(normal + mat3(viewMatrix) * vec3(rip.x, 0., -rip.y) * .5);');
    };
    const sheet = new THREE.Mesh(g, top); sheet.receiveShadow = true; sheet.renderOrder = 2;
    // The cut face. The soil's own cut hides it wherever there is ground, so it also fills new holes.
    const face = new THREE.PlaneGeometry(width, 2.4, 1, 1).translate(width / 2, WATER - 1.2, -0.015);
    const side = new THREE.ShaderMaterial({
      transparent: true, uniforms: { ...surfaces, uTime: shared.time, uLight: this.light },
      vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `varying vec3 p; uniform sampler2D uRelief; uniform float uTime, uLight;
        void main(){ float d = ${(-WATER).toFixed(2)} + p.y; d = -d; float lip = texture2D(uRelief, vec2(p.x * .12 - uTime * .06, .4)).a - .5; d += lip * .05; if (d < 0.) discard;
          float ray = texture2D(uRelief, vec2(p.x * .22 + p.y * .1 - uTime * .02, p.y * .05 + uTime * .01)).a;
          vec3 c = mix(vec3(.23, .45, .42), vec3(.05, .19, .2), smoothstep(0., .9, d)) * (.7 + .7 * ray); c += vec3(.75, .9, .88) * smoothstep(.028, .0, d) * .55;
          gl_FragColor = vec4(c * uLight, mix(.55, .8, smoothstep(0., .7, d)) + smoothstep(.03, 0., d) * .3); }`,
    });
    const front = new THREE.Mesh(face, side); front.renderOrder = 3;
    this.group.add(sheet, front); this.disposables.push(g, top, face, side);
  }
  dispose() { this.disposables.forEach((d) => d.dispose()); }
}
