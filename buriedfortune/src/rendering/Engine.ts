import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { device } from '../core/device';
import { CameraRig } from './CameraRig';
import { PostFX } from './PostFX';
import { bakeSurfaces } from './Surfaces';

export interface SkyLight { top: number; horizon: number; ground: number; sun: number }

/** Owns the WebGL renderer, canvas size, post-processing and reflection maps. */
export class Engine {
  readonly renderer: THREE.WebGLRenderer;
  readonly rig = new CameraRig();
  readonly post: PostFX;
  /** Studio reflections, for polished treasure. */
  readonly env: THREE.Texture;
  width = 1; height = 1;
  private slow = 0;
  private ratio = Math.min(devicePixelRatio, device.touch ? 1.75 : 2);

  constructor(readonly canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.setPixelRatio(this.ratio);
    const pm = new THREE.PMREMGenerator(this.renderer);
    this.env = pm.fromScene(new RoomEnvironment(), 0.03).texture;
    pm.dispose();
    bakeSurfaces(this.renderer);
    this.post = new PostFX(this.renderer);
    addEventListener('resize', () => this.resize());
    this.resize();
  }
  /** Image-based light from a location's own sky and soil, so shadows pick up believable colour. */
  skyLight(l: SkyLight): THREE.WebGLRenderTarget {
    const c = (h: number) => ({ value: new THREE.Color(h) }), scene = new THREE.Scene();
    const mat = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, uniforms: { a: c(l.top), b: c(l.horizon), g: c(l.ground), s: c(l.sun) },
      vertexShader: 'varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec3 d; uniform vec3 a,b,g,s; void main(){ vec3 n=normalize(d); vec3 c=mix(b*1.15,a*1.25+.12,smoothstep(0.,.75,n.y)); c=mix(g*.42,c,smoothstep(-.12,.06,n.y));
        c+=s*pow(max(0.,dot(n,normalize(vec3(-.3,.7,.65)))),10.)*2.2; gl_FragColor=vec4(c,1.); }`,
    });
    const m = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), mat); scene.add(m);
    const pm = new THREE.PMREMGenerator(this.renderer), rt = pm.fromScene(scene, 0.02);
    pm.dispose(); m.geometry.dispose(); mat.dispose();
    return rt;
  }
  resize() {
    this.width = Math.max(1, innerWidth); this.height = Math.max(1, innerHeight);
    this.renderer.setSize(this.width, this.height, false);
    const s = this.renderer.getDrawingBufferSize(new THREE.Vector2());
    this.post.setSize(s.x, s.y);
    this.rig.setAspect(this.width / this.height);
  }
  /** Aims for 60 frames a second: gives up a little resolution at a time, and only then the lens effects. */
  adapt(rawDt: number) {
    this.slow = rawDt > 1 / 56 && rawDt < 0.2 ? this.slow + rawDt : Math.max(0, this.slow - rawDt * 2);
    if (this.slow < 2) return;
    this.slow = 0;
    if (this.ratio > 1) { this.ratio = Math.max(1, this.ratio - 0.25); this.renderer.setPixelRatio(this.ratio); this.resize(); } else if (rawDt > 1 / 45) this.post.full = false;
  }
  render(scene: THREE.Scene) { this.post.render(scene, this.rig.camera); }
}
