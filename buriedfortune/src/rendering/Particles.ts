import * as THREE from 'three';
import { boulder } from './geo';

interface P { x: number; y: number; z: number; vx: number; vy: number; vz: number; life: number; max: number; size: number; spin: number; gravity: number; floor: number }
export interface Burst { x: number; y: number; z?: number; count: number; colors: number[]; speed: number; up: number; size: number; life: number; gravity?: number; floor?: number; spread?: number }

/** Pooled, instanced particles. `glow` pools are unlit for sparkles and confetti. */
export class Particles {
  readonly mesh: THREE.InstancedMesh;
  private pool: P[] = [];
  private next = 0;
  private m = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private s = new THREE.Vector3(); private v = new THREE.Vector3(); private c = new THREE.Color();

  constructor(private max: number, glow = false) {
    const geo = glow ? new THREE.OctahedronGeometry(0.5) : boulder(0.5, 6, 1);
    const mat = glow ? new THREE.MeshBasicMaterial() : new THREE.MeshStandardMaterial({ roughness: 0.95 });
    this.mesh = new THREE.InstancedMesh(geo, mat, max);
    this.mesh.frustumCulled = false; this.mesh.castShadow = !glow;
    for (let i = 0; i < max; i++) { this.pool.push({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, life: 0, max: 1, size: 0, spin: 0, gravity: 0, floor: -99 }); this.mesh.setMatrixAt(i, this.m.makeScale(0, 0, 0)); this.mesh.setColorAt(i, this.c.set(0xffffff)); }
  }

  burst(b: Burst) {
    for (let i = 0; i < b.count; i++) {
      const k = this.next; this.next = (this.next + 1) % this.max;
      const p = this.pool[k], a = Math.random() * 6.283, r = Math.random();
      const sp = b.spread ?? 0.2;
      p.x = b.x + (Math.random() - 0.5) * sp; p.y = b.y; p.z = (b.z ?? -1.15) + (Math.random() - 0.5) * sp;
      p.vx = Math.cos(a) * b.speed * r; p.vz = Math.sin(a) * b.speed * r * 0.6; p.vy = b.up * (0.5 + Math.random() * 0.7);
      p.life = p.max = b.life * (0.6 + Math.random() * 0.7); p.size = b.size * (0.5 + Math.random()); p.spin = Math.random() * 12 - 6; p.gravity = b.gravity ?? 14; p.floor = b.floor ?? -99;
      this.mesh.setColorAt(k, this.c.set(b.colors[Math.floor(Math.random() * b.colors.length)]).multiplyScalar(0.85 + Math.random() * 0.3));
    }
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }

  update(dt: number, ground?: (x: number) => number) {
    let any = false;
    for (let i = 0; i < this.max; i++) {
      const p = this.pool[i];
      if (p.life <= 0) continue;
      any = true; p.life -= dt;
      p.vy -= p.gravity * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      if (ground && p.gravity > 0 && p.z < 0) { const f = ground(p.x) + p.size * 0.3; if (p.y < f && p.vy < 0) { p.y = f; p.vy *= -0.22; p.vx *= 0.5; p.vz *= 0.5; p.spin *= 0.4; } }
      const k = p.life <= 0 ? 0 : Math.min(1, (p.life / p.max) * 2.5) * p.size;
      this.q.setFromEuler(this.e.set(p.spin * p.life, p.spin * p.life * 0.7, 0));
      this.mesh.setMatrixAt(i, this.m.compose(this.v.set(p.x, p.y, p.z), this.q, this.s.set(k, k, k)));
    }
    if (any) this.mesh.instanceMatrix.needsUpdate = true;
  }
  dispose() { this.mesh.geometry.dispose(); (this.mesh.material as THREE.Material).dispose(); this.mesh.dispose(); }
}
