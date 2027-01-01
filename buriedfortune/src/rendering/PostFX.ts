import * as THREE from 'three';

const VERT = 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }';
const DEPTH = `
  uniform sampler2D tDepth; uniform mat4 uInvProj; uniform mat4 uCamWorld;
  vec3 viewPos(vec2 uv){ float d=texture2D(tDepth,uv).r; vec4 p=uInvProj*vec4(vec3(uv,d)*2.-1.,1.); return p.xyz/p.w; }`;

/**
 * Turns the raw render into a photograph of a miniature: contact shadows, a tilted focal plane
 * that keeps the whole cut face sharp while the background melts away, bloom and filmic tone.
 */
export class PostFX {
  /** Full effect, or tone mapping only when the machine cannot keep up. */
  full = true;
  exposure = 1;
  /** Close-up: everything further away than `focus` metres from the lens melts, by `macro` 0..1. */
  macro = 0; focus = 0;
  private main!: THREE.WebGLRenderTarget; private ao!: THREE.WebGLRenderTarget; private aoBlur!: THREE.WebGLRenderTarget;
  private half!: THREE.WebGLRenderTarget; private blur!: THREE.WebGLRenderTarget; private glowA!: THREE.WebGLRenderTarget; private glowB!: THREE.WebGLRenderTarget;
  private scene = new THREE.Scene(); private cam = new THREE.Camera(); private quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  private invProj = { value: new THREE.Matrix4() }; private camWorld = { value: new THREE.Matrix4() }; private depth = { value: null as THREE.Texture | null };
  private mats: Record<'ao' | 'aoBlur' | 'prep' | 'bokeh' | 'glow' | 'final', THREE.ShaderMaterial>;

  constructor(private renderer: THREE.WebGLRenderer) {
    this.scene.add(this.quad); this.quad.frustumCulled = false;
    const mat = (frag: string, uniforms: Record<string, THREE.IUniform>) => new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, vertexShader: VERT, fragmentShader: `varying vec2 v; ${frag}`, uniforms: { tDepth: this.depth, uInvProj: this.invProj, uCamWorld: this.camWorld, uPx: { value: new THREE.Vector2() }, ...uniforms } });
    const t = () => ({ value: null as THREE.Texture | null });
    this.mats = {
      ao: mat(`${DEPTH} uniform vec2 uPx; uniform float uScale;
        void main(){
          vec3 p=viewPos(v); if(texture2D(tDepth,v).r>.9999){ gl_FragColor=vec4(1.); return; }
          vec3 r=viewPos(v+vec2(uPx.x,0.))-p, l=p-viewPos(v-vec2(uPx.x,0.)), u=viewPos(v+vec2(0.,uPx.y))-p, d=p-viewPos(v-vec2(0.,uPx.y));
          vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l, abs(u.z)<abs(d.z)?u:d));
          float spin=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))*6.283, occ=0.;
          for(int i=0;i<16;i++){ float f=(float(i)+.5)/16., a=spin+float(i)*2.39996, R=.9*f*f+.05;
            vec2 o=vec2(cos(a),sin(a))*R*uScale/-p.z; vec3 q=viewPos(v+o*vec2(uPx.x/uPx.y,1.))-p; float dd=dot(q,q);
            occ+=max(0.,dot(n,q)/sqrt(dd+1e-4)-.12)*smoothstep(1.6,.1,dd/(R*R+.02)*.5); }
          gl_FragColor=vec4(vec3(clamp(1.-occ/16.*2.1,0.,1.)),1.);
        }`, { uScale: { value: 1 } }),
      aoBlur: mat(`${DEPTH} uniform sampler2D tMap; uniform vec2 uPx;
        void main(){ float z=viewPos(v).z,s=0.,w=0.; for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){ vec2 o=v+vec2(x,y)*uPx; float k=exp(-abs(viewPos(o).z-z)*5.); s+=texture2D(tMap,o).r*k; w+=k; } gl_FragColor=vec4(vec3(s/w),1.); }`, { tMap: t() }),
      // Half-size colour, with blur radius (0..1) in alpha.
      prep: mat(`${DEPTH} uniform sampler2D tMap,tAO; uniform vec2 uPx; uniform float uMacro,uFocus;
        void main(){
          vec3 w=(uCamWorld*vec4(viewPos(v),1.)).xyz;
          float far=smoothstep(5.2,30.,-w.z); far=pow(far,.62)*step(.02,far);
          float edge=pow(smoothstep(.26,-.02,v.y),1.4)*.62+pow(smoothstep(.8,1.05,v.y),1.3)*.5;
          far=max(far*(1.-uMacro),smoothstep(0.,3.,-viewPos(v).z-uFocus)*uMacro); edge*=1.-uMacro;
          vec3 c=(texture2D(tMap,v+uPx*vec2(.25,.25)).rgb+texture2D(tMap,v+uPx*vec2(-.25,.25)).rgb+texture2D(tMap,v+uPx*vec2(.25,-.25)).rgb+texture2D(tMap,v-uPx*.25).rgb)*.25;
          gl_FragColor=vec4(min(c,vec3(12.))*texture2D(tAO,v).r,clamp(max(far,edge),0.,1.));
        }`, { tMap: t(), tAO: t(), uMacro: { value: 0 }, uFocus: { value: 0 } }),
      bokeh: mat(`uniform sampler2D tMap; uniform vec2 uPx; uniform float uRadius;
        void main(){ vec4 c=texture2D(tMap,v); vec3 s=c.rgb; float w=1.;
          if(c.a>.01) for(int i=1;i<40;i++){ float f=sqrt(float(i)/40.), a=float(i)*2.39996; vec4 q=texture2D(tMap,v+vec2(cos(a),sin(a))*f*c.a*uRadius*uPx);
            float k=smoothstep(f*c.a-.18,f*c.a+.02,q.a+.02)*(1.+min(2.,dot(q.rgb,vec3(.33))*.8)); s+=q.rgb*k; w+=k; }
          gl_FragColor=vec4(s/w,c.a); }`, { tMap: t(), uRadius: { value: 8 } }),
      glow: mat(`uniform sampler2D tMap; uniform vec2 uDir; uniform float uCut;
        void main(){ vec3 s=vec3(0.); float w=0.; for(int i=-6;i<=6;i++){ float k=exp(-float(i*i)/14.); vec3 c=texture2D(tMap,v+uDir*float(i)).rgb; float l=max(c.r,max(c.g,c.b)); s+=c*(uCut>0.?max(0.,l-uCut)/(l+.001):1.)*k; w+=k; } gl_FragColor=vec4(s/w,1.); }`, { tMap: t(), uDir: { value: new THREE.Vector2() }, uCut: { value: 0 } }),
      final: mat(`uniform sampler2D tMap,tAO,tBlur,tGlow; uniform float uFull,uExposure;
        vec3 film(vec3 x){ // ACES fit (Hill), keeps highlights from clipping
          x=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*x;
          x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);
          return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*x,0.,1.); }
        void main(){
          vec3 c=texture2D(tMap,v).rgb;
          if(uFull>.5){ c*=texture2D(tAO,v).r; vec4 b=texture2D(tBlur,v); c=mix(c,b.rgb,smoothstep(.04,.2,b.a)); c+=texture2D(tGlow,v).rgb*.55; }
          c=film(c*uExposure);
          float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.);
          c+=(fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5)/255.;
          gl_FragColor=vec4(c,1.);
          #include <colorspace_fragment>
        }`, { tMap: t(), tAO: t(), tBlur: t(), tGlow: t(), uFull: { value: 1 }, uExposure: { value: 1 } }),
    };
  }

  setSize(w: number, h: number) {
    [this.main, this.ao, this.aoBlur, this.half, this.blur, this.glowA, this.glowB].forEach((r) => r?.dispose());
    const hdr = (d: number) => new THREE.WebGLRenderTarget(Math.max(1, Math.ceil(w / d)), Math.max(1, Math.ceil(h / d)), { type: THREE.HalfFloatType, depthBuffer: false });
    this.main = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: 4, depthTexture: new THREE.DepthTexture(w, h, THREE.UnsignedIntType) });
    this.ao = hdr(2); this.aoBlur = hdr(2); this.half = hdr(2); this.blur = hdr(2); this.glowA = hdr(8); this.glowB = hdr(8);
    this.depth.value = this.main.depthTexture;
  }

  private run(m: THREE.ShaderMaterial, to: THREE.WebGLRenderTarget | null) {
    if (to) (m.uniforms.uPx.value as THREE.Vector2).set(1 / to.width, 1 / to.height);
    this.quad.material = m; this.renderer.setRenderTarget(to); this.renderer.render(this.scene, this.cam);
  }

  render(scene: THREE.Scene, camera: THREE.PerspectiveCamera) {
    const { mats, renderer } = this;
    renderer.setRenderTarget(this.main); renderer.render(scene, camera);
    // The fullscreen passes must not re-render shadow maps.
    const f = mats.final.uniforms; f.tMap.value = this.main.texture; f.uFull.value = this.full ? 1 : 0; f.uExposure.value = this.exposure;
    if (this.full) {
      this.invProj.value.copy(camera.projectionMatrixInverse); this.camWorld.value.copy(camera.matrixWorld);
      mats.ao.uniforms.uScale.value = camera.projectionMatrix.elements[5] * 0.5; this.run(mats.ao, this.ao);
      mats.aoBlur.uniforms.tMap.value = this.ao.texture; this.run(mats.aoBlur, this.aoBlur);
      mats.prep.uniforms.tMap.value = this.main.texture; mats.prep.uniforms.tAO.value = this.aoBlur.texture; mats.prep.uniforms.uMacro.value = this.macro; mats.prep.uniforms.uFocus.value = this.focus; this.run(mats.prep, this.half);
      mats.bokeh.uniforms.tMap.value = this.half.texture; mats.bokeh.uniforms.uRadius.value = this.half.height * 0.0125; this.run(mats.bokeh, this.blur);
      const g = mats.glow.uniforms;
      g.tMap.value = this.half.texture; g.uCut.value = 1.15; g.uDir.value.set(1.2 / this.glowA.width, 0); this.run(mats.glow, this.glowA);
      g.tMap.value = this.glowA.texture; g.uCut.value = 0; g.uDir.value.set(0, 1.2 / this.glowA.height); this.run(mats.glow, this.glowB);
      f.tAO.value = this.aoBlur.texture; f.tBlur.value = this.blur.texture; f.tGlow.value = this.glowB.texture;
    }
    this.run(mats.final, null);
  }
}
