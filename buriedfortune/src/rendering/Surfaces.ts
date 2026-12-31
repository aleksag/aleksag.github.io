import * as THREE from 'three';

const SIZE = 2048;
/** Metres covered by one repeat of the baked textures. */
export const TILE = 4;

const blank = () => { const t = new THREE.DataTexture(new Uint8Array([128, 128, 255, 128]), 1, 1); t.needsUpdate = true; return t; };
/**
 * Tiling ground detail, baked once at start-up. Kept as plain pixels so both renderers can use it.
 * relief: normal x, normal y, cavity shade, large soft noise. detail: height, stone mask, stone id, root fibres.
 */
export const surfaces = { uRelief: { value: blank() as THREE.Texture }, uDetail: { value: blank() as THREE.Texture } };

const NOISE = `
  vec2 h2(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
  float vn(vec2 p,float per){ vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.);
    return mix(mix(h2(mod(i,per)).x,h2(mod(i+vec2(1,0),per)).x,f.x),mix(h2(mod(i+vec2(0,1),per)).x,h2(mod(i+vec2(1,1),per)).x,f.x),f.y); }
  float fbm(vec2 uv,float per,int oct){ float a=.5,s=0.,t=0.; for(int i=0;i<oct;i++){ s+=a*vn(uv*per+float(i)*7.,per); t+=a; a*=.5; per*=2.; } return s/t; }
  // Scattered rounded stones: height, id.
  vec2 stones(vec2 uv,float per,float dens){ vec2 w=(vec2(fbm(uv,per*2.,2),fbm(uv+.37,per*2.,2))-.5)*.3; vec2 p=uv*per+w,g=floor(p),f=fract(p); vec2 r=vec2(0.);
    for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 o=vec2(x,y),c=mod(g+o,per); vec2 h=h2(c+3.),k=h2(c+61.); if(k.x>dens) continue;
      vec2 d=o+.2+h*.6-f; float a=h.y*6.28; d=mat2(cos(a),-sin(a),sin(a),cos(a))*d; d.x*=1.+k.y*.7; float R=.16+.26*h.x;
      float an=atan(d.y,d.x), sd=5.+floor(k.y*3.); float facet=cos(floor(.5+an*sd/6.283)*6.283/sd-an)*length(d); float e=1.-mix(length(d),facet*1.04,.75)/R; if(e>0.){ float z=pow(min(1.,e*1.9),.55); if(z>r.x) r=vec2(z,k.y); } }
    return r; }`;

export function bakeSurfaces(renderer: THREE.WebGLRenderer) {
  const scene = new THREE.Scene(), cam = new THREE.Camera(), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); scene.add(quad); quad.frustumCulled = false;
  const opts = { depthBuffer: false, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping } as const;
  const height = new THREE.WebGLRenderTarget(SIZE, SIZE, { ...opts, type: THREE.HalfFloatType }), out = new THREE.WebGLRenderTarget(SIZE, SIZE, opts);
  const pass = (frag: string, target: THREE.WebGLRenderTarget, src?: THREE.Texture) => {
    const m = new THREE.ShaderMaterial({ uniforms: { uH: { value: src ?? null } }, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: `varying vec2 v; uniform sampler2D uH; ${NOISE} void main(){ ${frag} }` });
    quad.material = m; renderer.setRenderTarget(target); renderer.render(scene, cam); m.dispose();
  };
  const read = () => {
    const px = new Uint8Array(SIZE * SIZE * 4); renderer.readRenderTargetPixels(out, 0, 0, SIZE, SIZE, px);
    const t = new THREE.DataTexture(px, SIZE, SIZE); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true;
    return t;
  };
  pass(`
    float clods=fbm(v,6.,7);
    vec2 c1=stones(v+.13,46.,.9), c2=stones(v+.41,110.,.85);
    vec2 big=stones(v,9.,.5), mid=stones(v+.27,24.,.32);
    float fib=0.; for(int i=0;i<3;i++){ float fi=float(i); vec2 u=v+fi*.31; float n=fbm(u*vec2(1.,1.),5.+fi*3.,3); float l=1.-smoothstep(.0,.011,abs(n-.5)); fib=max(fib,l*smoothstep(.5,.62,vn(u*9.+fi*5.,9.))); }
    float st=max(big.x,mid.x); float id=big.x>mid.x?big.y:mid.y;
    float h=clods*.5+c1.x*.10+c2.x*.045+fib*.05;
    h=mix(h,.42+big.x*.34+clods*.06,smoothstep(0.,.12,big.x)); h=mix(h,h+.03+mid.x*.16,smoothstep(0.,.12,mid.x));
    gl_FragColor=vec4(h,smoothstep(0.,.25,st),id,fib);`, height);
  pass('gl_FragColor=texture2D(uH,v);', out, height.texture);
  surfaces.uDetail.value = read();
  pass(`
    float e=1./${SIZE}.; float h=texture2D(uH,v).r;
    float dx=texture2D(uH,v+vec2(e,0)).r-texture2D(uH,v-vec2(e,0)).r, dy=texture2D(uH,v+vec2(0,e)).r-texture2D(uH,v-vec2(0,e)).r;
    vec2 n=-vec2(dx,dy)*17.; n/=sqrt(1.+dot(n,n));
    float around=0.; for(int i=0;i<16;i++){ float a=float(i)*2.4, r=(2.+float(i)*1.6)*e; around+=texture2D(uH,v+vec2(cos(a),sin(a))*r).r; } around/=16.;
    gl_FragColor=vec4(n*.5+.5,clamp(.72+(h-around)*5.,0.,1.),fbm(v+.6,4.,6));`, out, height.texture);
  surfaces.uRelief.value = read();
  renderer.setRenderTarget(null); height.dispose(); out.dispose(); quad.geometry.dispose();
}
