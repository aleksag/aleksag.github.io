import * as THREE from 'three';
import { TILE, surfaces } from '../rendering/Surfaces';
import { CELL, TerrainData, WATER, WORLD_BOTTOM } from './TerrainData';

/** Depth of the diggable slice. The front is cut open at z = 0. */
export const BAND = 2.4;
const CHUNK = 80;

/**
 * Paints soil strata, stones, roots and turf from depth alone, so digging needs no texture updates.
 * All fine detail comes from the baked textures in Surfaces.
 */
function soilMaterial(t: TerrainData): THREE.MeshStandardMaterial {
  const m = new THREE.MeshStandardMaterial({ roughness: 0.95 });
  const L = t.loc.layers;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, surfaces, {
      uL: { value: L.map((l) => new THREE.Color(l.color)) },
      uB: { value: new THREE.Vector3(L[0].until, L[1].until, L[2].until) },
      uG: { value: t.loc.theme.grass.map((c) => new THREE.Color(c)) },
      // Loose sand is smooth and nearly stone-free; heavy soil is lumpy.
      uSand: { value: t.loc.maxSlope < 2 && !t.loc.theme.river ? 1 : 0 }, uStony: { value: t.loc.theme.river ? 1.7 : Math.min(1, 0.35 + t.loc.rocks * 0.16) }, uTurf: { value: t.loc.theme.grassAmount > 0.3 ? 1 : 0 },
      // Turf stops at the water's edge, and river beds are laid down flat.
      uShore: { value: t.loc.theme.river ? WATER + 0.12 : -99 }, uWander: { value: t.loc.theme.river ? 0.22 : 1 },
    });
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aSurf; attribute float aKind; varying vec3 vW; varying float vSurf; varying float vKind;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = position; vSurf = aSurf; vKind = aKind;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vW; varying float vSurf; varying float vKind;
        uniform sampler2D uRelief, uDetail; uniform vec3 uL[4]; uniform vec3 uB; uniform vec3 uG[2]; uniform float uSand, uStony, uTurf, uShore, uWander;
        vec3 soilN = vec3(0., 0., 1.); float soilRough = .95;
        float soft(vec2 p) { return texture2D(uRelief, p).a; }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float depth = vSurf - vW.y;
        bool top = vKind > .5 && vKind < 1.5;
        vec3 gn = normalize(cross(dFdx(vW), dFdy(vW)) + 1e-9); bool wall = top && abs(gn.x) > .62;
        vec2 q = wall ? vec2(vW.z + 5.1, vW.y) : top ? vec2(vW.x, vW.z) : vKind > 1.5 ? vW.xy + vec2(7.3, 3.1) : vW.xy;
        // Two differently scaled samples, swapped by a slow mask, hide the repeat.
        vec2 qa = q / ${TILE.toFixed(1)}, qb = mat2(.8, .6, -.6, .8) * q / ${(TILE * 1.37).toFixed(2)} + .37;
        float pick = smoothstep(.47, .53, soft(q * .031 + .2));
        vec4 re = mix(texture2D(uRelief, qa), texture2D(uRelief, qb), pick), de = mix(texture2D(uDetail, qa), texture2D(uDetail, qb), pick);
        float big = soft(q * .045), mid = soft(q * vec2(.12, .3) + .5);
        // Strata wander, interfinger and blur into each other.
        float d = depth + ((soft(vec2(vW.x * .018, .31)) - .5) * 1.7 + (soft(vec2(vW.x * .11, .77)) - .5) * .42) * uWander * smoothstep(.15, .9, depth) + (de.r - .5) * .16 + (mid - .5) * .16;
        float w = mix(.05, .13, uSand);
        vec3 k = smoothstep(uB - w, uB + w, vec3(d));
        vec3 col = mix(mix(mix(uL[0], uL[1], k.x), uL[2], k.y), uL[3], k.z);
        float rock = k.z;
        // Fine bedding, damp patches, iron stains.
        float bed = soft(vec2(q.x * .035, d * .62)), thin = soft(vec2(q.x * .05 + .4, d * 2.3));
        col *= .66 + .42 * bed + .3 * thin;
        col = mix(col, col * vec3(1.22, .92, .66), smoothstep(.52, .72, big) * .5);
        col *= mix(1., .7, smoothstep(.5, .75, soft(q * .07 + .6)));
        float ghost = 0.;
        // Stones: more of them, and paler, further down.
        float dens = mix(mix(.22, .62, clamp(d / 5., 0., 1.)) * (.5 + uStony), .06, uSand * (1. - rock));
        float st = de.g * smoothstep(dens + .02, dens - .02, de.b);
        ghost = de.g * (1. - st) * (1. + .4 * uSand); col *= .55 + .55 * mix(re.z, .72, ghost * .8) + .3 * mix(de.r, .45, ghost * .8);
        vec3 stone = mix(vec3(.27, .245, .215), vec3(.47, .43, .37), fract(de.b * 7.3)); stone = mix(stone, col * 1.5, .32) * (.7 + .5 * re.a + .2 * de.r);
        col = mix(col, stone, st);
        // Cracked bedrock.
        float crack = 1. - smoothstep(0., .02, abs(soft(q * vec2(.09, .16) + .15) - .5)); col *= 1. - .5 * crack * rock;
        // Humus and rootlets just under the turf.
        if (!top) { float humus = (1. - smoothstep(.05, .55, depth + (mid - .5) * .4)) * uTurf * smoothstep(uShore, uShore + .15, vSurf); col *= mix(vec3(1.), vec3(.5, .46, .42), humus);
          col = mix(col, vec3(.42, .3, .18), de.a * (1. - smoothstep(.3, 1.6, depth)) * uTurf * smoothstep(uShore, uShore + .15, vSurf) * .75); }
        else { col *= .9; }
        col *= 1. - .22 * smoothstep(1., 7., depth);
        col = mix(vec3(dot(col, vec3(.3, .59, .11))), col, .84);
        vec2 bump = (re.xy * 2. - 1.) * (1. - .7 * ghost) * mix(1., .42, uSand) * vec2(1., 1.) - vec2(0., (thin - .5) * .35);
        soilRough = mix(.97, .72, st); 
        // Turf mat, fraying over the lip.
        float fray = .05 + .17 * soft(vec2(vW.x * .55, .2)) + .1 * texture2D(uDetail, vec2(vW.x * .9, .5)).r;
        float turf = top ? 1. - smoothstep(.03, .07, depth) : 1. - smoothstep(fray - .012, fray + .012, depth);
        turf *= uTurf * smoothstep(uShore, uShore + .1, vSurf + (mid - .5) * .12);
        vec3 g = mix(uG[0], uG[1], smoothstep(.35, .65, soft(vec2(vW.x, vW.z) * .22))) * (top ? .5 : .34) * (.55 + .8 * texture2D(uDetail, top ? q * .9 : vec2(vW.x * 2.6, vW.y * .35)).r);
        g = mix(g, uL[0] * .55, .35 * (1. - re.z));
        col = mix(col, g, turf); bump *= 1. - .5 * turf;
        soilN = normalize(vec3(bump * 1.15, 1.));
        diffuseColor.rgb = col;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = soilRough;')
      .replace('#include <normal_fragment_maps>', `{ vec3 T = normalize((viewMatrix * vec4(1., 0., 0., 0.)).xyz), N = normal; T = normalize(T - N * dot(T, N)); vec3 B = cross(N, T);
        normal = normalize(T * soilN.x + B * (vKind > .5 && vKind < 1.5 ? -soilN.y : soilN.y) + N * soilN.z); }`);
  };
  return m;
}

interface Chunk { mesh: THREE.Mesh; start: number; count: number }

/** Renders TerrainData as chunks of three strips each: cut face, floor and rear wall. */
export class TerrainMesh {
  readonly group = new THREE.Group();
  private chunks: Chunk[] = [];
  private material: THREE.MeshStandardMaterial;

  constructor(private data: TerrainData) {
    this.material = soilMaterial(data);
    for (let s = 0; s < data.n - 1; s += CHUNK) this.chunks.push(this.makeChunk(s, Math.min(CHUNK, data.n - 1 - s) + 1));
    for (const c of this.chunks) this.write(c);
  }

  private makeChunk(start: number, count: number): Chunk {
    const g = new THREE.BufferGeometry(), verts = count * 6;
    for (const [name, size] of [['position', 3], ['normal', 3], ['aSurf', 1], ['aKind', 1]] as const)
      g.setAttribute(name, new THREE.BufferAttribute(new Float32Array(verts * size), size).setUsage(THREE.DynamicDrawUsage));
    const idx: number[] = [];
    for (let i = 0; i < count - 1; i++) for (let k = 0; k < 3; k++) {
      const a = i * 6 + k * 2, b = a + 1, c = a + 6, d = a + 7;
      idx.push(a, b, c, c, b, d);
    }
    g.setIndex(idx);
    const mesh = new THREE.Mesh(g, this.material);
    mesh.castShadow = mesh.receiveShadow = true;
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3((start + count / 2) * CELL, -4, -1), 14);
    this.group.add(mesh);
    return { mesh, start, count };
  }

  private write({ mesh, start, count }: Chunk) {
    const { h, h0, n } = this.data, g = mesh.geometry;
    const p = g.attributes.position.array as Float32Array, nr = g.attributes.normal.array as Float32Array;
    const su = g.attributes.aSurf.array as Float32Array, kd = g.attributes.aKind.array as Float32Array;
    for (let i = 0; i < count; i++) {
      const c = start + i, x = c * CELL, y = h[c], s = h0[c];
      const slope = (h[Math.min(n - 1, c + 1)] - h[Math.max(0, c - 1)]) / (2 * CELL), inv = 1 / Math.hypot(1, slope);
      const v = i * 6;
      const set = (k: number, py: number, pz: number, nx: number, ny: number, nz: number, kind: number) => {
        const o = (v + k) * 3;
        p[o] = x; p[o + 1] = py; p[o + 2] = pz; nr[o] = nx; nr[o + 1] = ny; nr[o + 2] = nz; su[v + k] = s; kd[v + k] = kind;
      };
      set(0, y, 0, 0, 0.12, 0.99, 0); set(1, WORLD_BOTTOM - 4, 0, 0, 0.12, 0.99, 0);
      set(2, y, -BAND, -slope * inv, inv, 0, 1); set(3, y, 0, -slope * inv, inv, 0, 1);
      set(4, s, -BAND, 0, 0.1, 0.99, 2); set(5, y, -BAND, 0, 0.1, 0.99, 2);
    }
    for (const a of ['position', 'normal', 'aSurf', 'aKind']) g.attributes[a].needsUpdate = true;
  }

  update(range: [number, number]) {
    for (const c of this.chunks) if (range[1] + 1 >= c.start && range[0] - 1 <= c.start + c.count) this.write(c);
  }
  dispose() { this.chunks.forEach((c) => c.mesh.geometry.dispose()); this.material.dispose(); }
}
