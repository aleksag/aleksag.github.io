import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { FoundItem } from '../core/types';
import { treasureById } from '../data/treasures';
import { createTreasureModel, disposeModel } from './models/treasures';

/** Small second renderer for inventory thumbnails and the rotating reveal model. */
export class ItemPreview {
  private renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(32, 1, 0.1, 20);
  private model: THREE.Group | null = null;
  private cache = new Map<string, string>();
  private live = false;
  private t = 0;

  constructor() {
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping; this.renderer.toneMappingExposure = 0.7;
    const pm = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pm.fromScene(new RoomEnvironment(), 0.03).texture; pm.dispose();
    const key = new THREE.DirectionalLight(0xfff0d0, 3); key.position.set(2, 3, 4);
    const rim = new THREE.DirectionalLight(0x8fd0ff, 1.6); rim.position.set(-3, 1, -2);
    this.scene.add(key, rim);
    this.camera.position.set(0, 0.5, 4.6); this.camera.lookAt(0, 0, 0);
  }

  private show(defId: string, condition: number) {
    if (this.model) { this.scene.remove(this.model); disposeModel(this.model); }
    this.model = createTreasureModel(treasureById(defId), condition);
    this.scene.add(this.model);
  }

  /** PNG data URL, cached per type and rough condition. */
  thumb(defId: string, condition = 0.95): string {
    const c = Math.round(condition * 4) / 4, key = `${defId}:${c}`, hit = this.cache.get(key);
    if (hit) return hit;
    if (this.live) return '';
    this.renderer.setPixelRatio(1); this.renderer.setSize(144, 144, false);
    this.show(defId, c); this.model!.rotation.set(0.12, -0.45, 0);
    this.renderer.render(this.scene, this.camera);
    const url = this.renderer.domElement.toDataURL();
    this.cache.set(key, url);
    return url;
  }

  /** Thumbnail of any other model, such as shop equipment. */
  thumbOf(key: string, make: () => THREE.Object3D): string {
    const hit = this.cache.get(key);
    if (hit) return hit;
    if (this.model) { this.scene.remove(this.model); disposeModel(this.model); this.model = null; }
    const o = make(), fill = new THREE.AmbientLight(0xffffff, 1.4);
    this.renderer.setPixelRatio(1); this.renderer.setSize(224, 224, false);
    o.rotation.y = -0.4; this.scene.add(o, fill);
    this.renderer.render(this.scene, this.camera);
    this.scene.remove(o, fill);
    const url = this.renderer.domElement.toDataURL();
    this.cache.set(key, url);
    return url;
  }

  start(item: FoundItem, host: HTMLElement) {
    this.live = true; this.t = 0;
    this.renderer.setPixelRatio(Math.min(2, devicePixelRatio)); this.renderer.setSize(340, 340, false);
    this.show(item.defId, item.condition); host.appendChild(this.renderer.domElement);
  }
  stop() { this.live = false; this.renderer.domElement.remove(); }
  update(dt: number) {
    if (!this.live || !this.model) return;
    this.t += dt;
    const pop = Math.min(1, this.t / 0.55), s = 1 + 1.7 * Math.pow(pop - 1, 3) + 0.7 * Math.pow(pop - 1, 2);
    this.model.scale.setScalar(Math.max(0.01, s) * 1.08);
    this.model.rotation.set(0.12 + Math.sin(this.t * 0.9) * 0.08, this.t * 0.95 - 0.5 + (1 - pop) * 5, 0);
    this.renderer.render(this.scene, this.camera);
  }
}
