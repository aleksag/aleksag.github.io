// Letterboxed canvas with a fixed logical size. Games always draw in logical coordinates.
export function createLayout(canvas) {
  const L = { w: 1280, h: 720, k: 1, ctx: canvas.getContext('2d') };
  L.resize = () => {
    const s = Math.min(innerWidth / L.w, innerHeight / L.h);
    const cw = L.w * s, ch = L.h * s;
    canvas.style.width = cw + 'px';
    canvas.style.height = ch + 'px';
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(cw * dpr));
    canvas.height = Math.max(1, Math.round(ch * dpr));
    L.k = canvas.width / L.w;
    L.ctx.setTransform(L.k, 0, 0, L.k, 0, 0);
  };
  L.setSize = (w, h) => { L.w = w; L.h = h; L.resize(); };
  L.toLogical = (cx, cy) => {
    const r = canvas.getBoundingClientRect();
    return [((cx - r.left) / r.width) * L.w, ((cy - r.top) / r.height) * L.h];
  };
  addEventListener('resize', L.resize);
  return L;
}
