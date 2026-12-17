// House art style: hand-drawn "kitchen table doodles" – wobbly ink outlines, pastel fills, googly eyes.
export const COL = {
  paper: '#fbf6ea', line: '#d3e6f5', ink: '#2b2540', p1: '#ffb238', p2: '#8e6cff',
  red: '#ff6b6b', green: '#6fcf97', blue: '#5bb8ff', pink: '#ff9ecb', yellow: '#ffe066',
  white: '#fffdf7', brown: '#c58b5a', grey: '#b9b5c9', teal: '#4fd1c5', orange: '#ff9a4d',
};
export const PCOL = [COL.p1, COL.p2];
export const PPAT = ['dots', 'stripes'];
export const TAU = Math.PI * 2;
const FONT = '"Baloo 2","Fredoka","Nunito","Trebuchet MS",ui-rounded,system-ui,sans-serif';

let reduced = false;
export const setReduced = (b) => { reduced = !!b; };
const F = () => (reduced ? 0 : Math.floor(performance.now() / 125));
const j = (i, s) => { const x = Math.sin(i * 12.9898 + s * 78.233 + F() * 4.1) * 43758.5453; return x - Math.floor(x) - 0.5; };

export function paper(ctx, w, h) {
  ctx.fillStyle = COL.paper; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = COL.line; ctx.lineWidth = 2; ctx.beginPath();
  for (let y = 40; y < h; y += 40) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
  for (let x = 40; x < w; x += 40) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
  ctx.globalAlpha = 0.55; ctx.stroke(); ctx.globalAlpha = 1;
}

function wobblyPath(ctx, x, y, rx, ry, seed = 0) {
  const N = Math.max(20, Math.min(72, Math.round(Math.max(rx, ry) / 4)));
  ctx.beginPath();
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * TAU, k = 1 + j(i % N, seed) * (N > 30 ? 0.012 : 0.07);
    const px = x + Math.cos(a) * rx * k, py = y + Math.sin(a) * ry * k;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.closePath();
}
function finish(ctx, fill, o) {
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (o.lw !== 0) { ctx.strokeStyle = o.stroke || COL.ink; ctx.lineWidth = o.lw || 4; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); }
  if (o.pat) pattern(ctx, o.pat, o.patCol); // last: clips to the current path, then replaces it
}
function pattern(ctx, pat, col = 'rgba(43,37,64,.28)') {
  ctx.save(); ctx.clip(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 4;
  const b = ctx.__bounds;
  if (b) {
    if (pat === 'stripes') {
      ctx.beginPath();
      for (let t = b.x - b.h; t < b.x + b.w; t += 14) { ctx.moveTo(t, b.y + b.h); ctx.lineTo(t + b.h, b.y); }
      ctx.stroke();
    } else {
      for (let yy = b.y + 8; yy < b.y + b.h; yy += 16)
        for (let xx = b.x + 8 + ((yy / 16) % 2) * 8; xx < b.x + b.w; xx += 16) { ctx.beginPath(); ctx.arc(xx, yy, 2.5, 0, TAU); ctx.fill(); }
    }
  }
  ctx.restore();
}

// Wobbly circle/ellipse. o: {stroke, lw, seed, pat, patCol}
export function circle(ctx, x, y, r, fill, o = {}) {
  wobblyPath(ctx, x, y, o.rx || r, o.ry || r, o.seed || 0);
  ctx.__bounds = { x: x - r, y: y - r, w: r * 2, h: r * 2 };
  finish(ctx, fill, o);
}
// Wobbly rounded rectangle (x,y = top-left).
export function rect(ctx, x, y, w, h, fill, o = {}) {
  const r = Math.min(o.r ?? 10, w / 2, h / 2), s = o.seed || 0;
  const p = (i) => [j(i, s) * 3, j(i + 9, s) * 3];
  const [a, b] = p(0), [c, d] = p(1), [e, f] = p(2), [g, hh] = p(3);
  ctx.beginPath();
  ctx.moveTo(x + r + a, y + b);
  ctx.lineTo(x + w - r + c, y + d); ctx.quadraticCurveTo(x + w, y, x + w + c, y + r + d);
  ctx.lineTo(x + w + e, y + h - r + f); ctx.quadraticCurveTo(x + w, y + h, x + w - r + e, y + h + f);
  ctx.lineTo(x + r + g, y + h + hh); ctx.quadraticCurveTo(x, y + h, x + g, y + h - r + hh);
  ctx.lineTo(x + a, y + r + b); ctx.quadraticCurveTo(x, y, x + r + a, y + b);
  ctx.closePath();
  ctx.__bounds = { x, y, w, h };
  finish(ctx, fill, o);
}
export function poly(ctx, pts, fill, o = {}) {
  ctx.beginPath();
  pts.forEach(([px, py], i) => { const jx = j(i, o.seed || 0) * 3, jy = j(i + 5, o.seed || 0) * 3; i ? ctx.lineTo(px + jx, py + jy) : ctx.moveTo(px + jx, py + jy); });
  ctx.closePath();
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  ctx.__bounds = { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
  finish(ctx, fill, o);
}
export function line(ctx, x1, y1, x2, y2, w = 5, col = COL.ink) {
  ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}
export function star(ctx, x, y, r, fill = COL.yellow, o = {}) {
  const pts = [];
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r; pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); }
  poly(ctx, pts, fill, o);
}
export function eyes(ctx, x, y, r, tx = x, ty = y) {
  for (const s of [-1, 1]) {
    const ex = x + s * r * 0.32, ey = y - r * 0.12, er = r * 0.27;
    ctx.beginPath(); ctx.arc(ex, ey, er, 0, TAU); ctx.fillStyle = COL.white; ctx.fill();
    ctx.strokeStyle = COL.ink; ctx.lineWidth = Math.max(2, r * 0.07); ctx.stroke();
    const a = Math.atan2(ty - ey, tx - ex), d = er * 0.45;
    ctx.beginPath(); ctx.arc(ex + Math.cos(a) * d, ey + Math.sin(a) * d, er * 0.45, 0, TAU); ctx.fillStyle = COL.ink; ctx.fill();
  }
}
// Round character with googly eyes. o: {sx, sy, look:[x,y], pat, noEyes, rot}
export function blob(ctx, x, y, r, fill, o = {}) {
  ctx.save();
  ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot);
  const sx = o.sx || 1, sy = o.sy || 1;
  circle(ctx, 0, 0, r, fill, { ...o, rx: r * sx, ry: r * sy });
  if (!o.noEyes) {
    const l = o.look || [x, y];
    // eye target in local space (rotation ignored for simplicity)
    eyes(ctx, 0, 0, r, l[0] - x, l[1] - y);
  }
  ctx.restore();
}
export function text(ctx, str, x, y, o = {}) {
  ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot);
  ctx.font = `${o.weight || 800} ${o.size || 40}px ${FONT}`;
  ctx.textAlign = o.align || 'center'; ctx.textBaseline = o.base || 'middle';
  if (o.stroke) { ctx.lineWidth = o.sw || Math.max(4, (o.size || 40) * 0.14); ctx.strokeStyle = o.stroke; ctx.lineJoin = 'round'; ctx.strokeText(str, 0, 0); }
  ctx.fillStyle = o.color || COL.ink; ctx.fillText(str, 0, 0);
  ctx.restore();
}
// Sticker label ("POW!") with a slight tilt.
export function sticker(ctx, str, x, y, fill = COL.yellow, size = 48, rot = -0.08) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.font = `800 ${size}px ${FONT}`;
  const w = ctx.measureText(str).width + size * 0.9, h = size * 1.5;
  rect(ctx, -w / 2, -h / 2, w, h, fill, { r: h / 3, lw: 4 });
  text(ctx, str, 0, 2, { size });
  ctx.restore();
}
export function shadow(ctx, x, y, rx, ry = rx * 0.35) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fillStyle = 'rgba(43,37,64,.14)'; ctx.fill();
}
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const dist = (ax, ay, bx, by) => Math.hypot(ax - bx, ay - by);
