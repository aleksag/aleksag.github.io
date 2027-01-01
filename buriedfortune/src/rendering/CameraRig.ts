import * as THREE from 'three';
import { clamp, damp } from '../core/rng';

/** Downward angle of the camera. */
export const TILT = 0.29;
/** A long lens: little perspective, like photographing a model from across the table. */
const FOV = 20;
export const distanceFor = (view: number) => view / 2 / Math.tan((FOV * Math.PI) / 360);
/** Working distance at the usual zoom. */
export const DIST = distanceFor(11);

/** Follow camera with zoom, shake and world limits. */
export class CameraRig {
  readonly camera = new THREE.PerspectiveCamera(FOV, 1.6, 5, 200);
  /** Visible height in metres, measured at the cut face. */
  view = 13; targetView = 13;
  x = 0; y = 0; tx = 0; ty = 0;
  limits: [number, number] = [0, 100];
  aspect = 1.6;
  minView = 7.5; maxView = 17;
  private shake = 0;
  private t = 0;

  setAspect(a: number) { this.aspect = a; }
  /** Usual zoom on a trip. Tall screens stand further back, so there is still some ground to either side. */
  tripView() { this.targetView = clamp(8 / this.aspect, 11, 17); this.minView = 7.5; this.maxView = Math.max(17, this.targetView * 1.2); }
  zoom(delta: number) { this.targetView = clamp(this.targetView * (1 + delta), this.minView, this.maxView); }
  addShake(s: number) { this.shake = Math.min(0.5, this.shake + s); }
  snap() { this.x = this.tx; this.y = this.ty; this.view = this.targetView; this.update(0); }

  update(dt: number) {
    this.t += dt;
    this.view = damp(this.view, this.targetView, 7, dt);
    const halfW = (this.view * this.aspect) / 2 + 0.9, dist = distanceFor(this.view);
    const [a, b] = this.limits;
    const cx = b - a < halfW * 2 ? (a + b) / 2 : clamp(this.tx, a + halfW, b - halfW);
    this.x = damp(this.x, cx, 5, dt); this.y = damp(this.y, this.ty, 4, dt);
    this.shake = Math.max(0, this.shake - dt * 1.4);
    const sx = Math.sin(this.t * 71) * this.shake * 0.35, sy = Math.sin(this.t * 93 + 2) * this.shake * 0.35;
    const c = this.camera;
    c.aspect = this.aspect; c.near = Math.max(1, dist - 14); c.far = dist + 90;
    c.position.set(this.x + sx, this.y + sy + Math.sin(TILT) * dist, Math.cos(TILT) * dist);
    c.rotation.set(-TILT, 0, 0);
    c.updateProjectionMatrix(); c.updateMatrixWorld();
  }

  /** Project to CSS pixels. */
  project(v: THREE.Vector3, w: number, h: number): { x: number; y: number } {
    const p = v.clone().project(this.camera);
    return { x: (p.x * 0.5 + 0.5) * w, y: (-p.y * 0.5 + 0.5) * h };
  }
  /** Mouse position on the open cut face (plane z). */
  unproject(px: number, py: number, w: number, h: number, z = 0): { x: number; y: number } {
    const o = this.camera.position, d = new THREE.Vector3((px / w) * 2 - 1, -(py / h) * 2 + 1, 0.5).unproject(this.camera).sub(o);
    const t = (z - o.z) / d.z;
    return { x: o.x + d.x * t, y: o.y + d.y * t };
  }
}
