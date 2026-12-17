// Per-player abstract input. Games never touch raw events.
//
// input.p[i] (i = 0 for Player 1, 1 for Player 2):
//   held / pressed / released        – "action" button (touch anywhere in own zone, or Space/F, Enter//)
//   left / right (+ leftPressed, rightPressed) – 2-button input (touch left/right half of own zone, A/D or arrows)
//   up / down                        – keyboard only
//   pointer {x,y,down,pressed,released} – logical coordinates; for drag games (touch/mouse drag or keyboard cursor)
// input.taps: [{x,y,p}] presses this frame from either player (for shared-board games).
// Landscape: P1 owns the left half, P2 the right half. Portrait: P1 bottom, P2 top.
// Solo mode (input.solo): P1 owns the WHOLE screen and both keyboard layouts; player 2 is the computer and is
// driven only through input.drive / input.pulse / input.tap (see below) – exactly what a human could do.
const K = [
  { act: ['Space', 'KeyF'], left: ['KeyA'], right: ['KeyD'], up: ['KeyW'], down: ['KeyS'] },
  { act: ['Enter', 'Slash'], left: ['ArrowLeft'], right: ['ArrowRight'], up: ['ArrowUp'], down: ['ArrowDown'] },
];
const mk = () => ({
  held: false, pressed: false, released: false,
  left: false, right: false, leftPressed: false, rightPressed: false,
  up: false, down: false, _pulse: 0, _pulseSide: 0,
  pointer: { x: 0, y: 0, down: false, pressed: false, released: false },
});

// Difficulty handicap for the computer player, applied to everything it does through the input API:
// reaction lag (seconds before an action takes effect) and a chance that a button press/tap is simply missed.
export function cpuHandicap(level) {
  return { lag: Math.max(0.1, 0.56 - 0.8 * level), miss: Math.max(0.05, 0.42 - 0.6 * level) };
}

// DOM-free input state (also used by tools/smoke.mjs). L = {w,h}.
export function makeInput(L) {
  const I = { p: [mk(), mk()], taps: [], mode: '1B', orientation: 'landscape', solo: false, enabled: false, cpuLag: 0, cpuMiss: 0 };
  const queue = []; let now = 0, seed = 12345;
  const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
  const keys = [{}, {}];
  const touch = [new Map(), new Map()];
  const has = (k, name) => K[k][name].some((c) => keys[k][c]);
  const hasP = (i, name) => has(i, name) || (I.solo && i === 0 && has(1, name));
  const owner = (k) => (I.solo ? 0 : k);

  I.reset = (mode, orientation, solo = false) => {
    I.mode = mode; I.orientation = orientation; I.solo = solo; I.taps.length = 0;
    for (let i = 0; i < 2; i++) {
      keys[i] = {}; touch[i].clear();
      I.p[i] = mk();
      const q = I.p[i].pointer;
      if (orientation === 'portrait') { q.x = L.w / 2; q.y = i === 0 ? L.h * 0.75 : L.h * 0.25; }
      else { q.x = i === 0 ? L.w * 0.25 : L.w * 0.75; q.y = L.h / 2; }
    }
  };

  I.zoneOf = (x, y) => (I.solo ? 0 : I.orientation === 'portrait' ? (y > L.h / 2 ? 0 : 1) : (x < L.w / 2 ? 0 : 1));
  function sideOf(i, x) {
    if (I.solo || I.orientation === 'portrait') return x < L.w / 2 ? -1 : 1;
    const lx = i === 0 ? x : x - L.w / 2;
    return lx < L.w / 4 ? -1 : 1;
  }

  function recompute(i) {
    const p = I.p[i];
    let held = hasP(i, 'act') || (I.mode === '1B' && (hasP(i, 'left') || hasP(i, 'right') || hasP(i, 'up') || hasP(i, 'down')));
    let l = hasP(i, 'left'), r = hasP(i, 'right'), down = false;
    for (const t of touch[i].values()) { held = true; down = true; if (t.side < 0) l = true; else r = true; }
    if (held && !p.held) p.pressed = true;
    if (!held && p.held) p.released = true;
    if (l && !p.left) p.leftPressed = true;
    if (r && !p.right) p.rightPressed = true;
    if (down && !p.pointer.down) p.pointer.pressed = true;
    if (!down && p.pointer.down) p.pointer.released = true;
    p.held = held; p.left = l; p.right = r; p.pointer.down = down;
    p.up = hasP(i, 'up'); p.down = hasP(i, 'down');
  }
  const tap = (i, x, y) => I.taps.push({ x, y, p: i });

  // ---- raw event entry points (used by the DOM layer) ----
  I._touchDown = (id, x, y) => {
    const i = I.zoneOf(x, y);
    touch[i].set(id, { side: sideOf(i, x) });
    const q = I.p[i].pointer; q.x = x; q.y = y;
    tap(i, x, y); recompute(i);
  };
  I._touchMove = (id, x, y) => {
    for (let i = 0; i < 2; i++) if (touch[i].has(id)) { const q = I.p[i].pointer; q.x = x; q.y = y; }
  };
  I._touchUp = (id) => { for (let i = 0; i < 2; i++) if (touch[i].delete(id)) recompute(i); };
  I._keyDown = (code) => {
    for (let k = 0; k < 2; k++) {
      if (!Object.values(K[k]).some((a) => a.includes(code)) || keys[k][code]) continue;
      keys[k][code] = true;
      const i = owner(k);
      if (K[k].act.includes(code)) { const q = I.p[i].pointer; q.pressed = true; tap(i, q.x, q.y); }
      recompute(i);
    }
  };
  I._keyUp = (code) => { for (let k = 0; k < 2; k++) if (keys[k][code]) { keys[k][code] = false; recompute(owner(k)); } };
  I._clearAll = () => { for (let i = 0; i < 2; i++) { keys[i] = {}; touch[i].clear(); recompute(i); } };

  // ---- computer-player API (what a human could do) ----
  // I.drive(i, {held, left, right, x, y, down}) sets persistent levels (edges are detected for you).
  const rawDrive = (i, s) => {
    const p = I.p[i], q = p.pointer;
    if (s.held !== undefined) { if (s.held && !p.held) p.pressed = true; if (!s.held && p.held) p.released = true; p.held = !!s.held; }
    if (s.left !== undefined) { if (s.left && !p.left) p.leftPressed = true; p.left = !!s.left; }
    if (s.right !== undefined) { if (s.right && !p.right) p.rightPressed = true; p.right = !!s.right; }
    if (s.x !== undefined) { q.x = s.x; q.y = s.y; }
    if (s.down !== undefined) { if (s.down && !q.down) q.pressed = true; if (!s.down && q.down) q.released = true; q.down = !!s.down; }
  };
  // I.pulse(i) = a one-frame button press (pressed + held for this step, released next step).
  // I.pulse(i, 'left'|'right') also pulses that side (2B games). 
  const rawPulse = (i, side) => {
    const p = I.p[i];
    p.pressed = true; p.held = true; p._pulse = 1;
    if (side === 'left') { p.leftPressed = true; p.left = true; p._pulseSide = -1; }
    if (side === 'right') { p.rightPressed = true; p.right = true; p._pulseSide = 1; }
  };
  // I.tap(i, x, y) = a board tap / mole whack at a position (works for taps AND pointer.pressed games).
  const rawTap = (i, x, y) => {
    const p = I.p[i], q = p.pointer;
    q.x = x; q.y = y; q.pressed = true; q.down = true; p._tapUp = true;
    tap(i, x, y);
  };

  // The computer's actions are delayed by cpuLag and presses/taps are sometimes missed (see cpuHandicap).
  const later = (i, f, droppable) => {
    if (i !== 1 || !I.solo || !(I.cpuLag > 0)) return f();
    if (droppable && rnd() < I.cpuMiss) return;
    queue.push({ t: now + I.cpuLag * (0.8 + 0.4 * rnd()), f });
  };
  I.drive = (i, s) => later(i, () => rawDrive(i, s), false);
  I.pulse = (i, side) => later(i, () => rawPulse(i, side), true);
  I.tap = (i, x, y) => later(i, () => rawTap(i, x, y), true);
  I.setHandicap = (level) => { const h = cpuHandicap(level); I.cpuLag = h.lag; I.cpuMiss = h.miss; queue.length = 0; };

  // Keyboard cursor for drag / board games.
  I.update = (dt) => {
    now += dt;
    while (queue.length && queue[0].t <= now) queue.shift().f();
    for (let i = 0; i < 2; i++) {
      const q = I.p[i].pointer;
      const dx = (hasP(i, 'right') ? 1 : 0) - (hasP(i, 'left') ? 1 : 0);
      const dy = (hasP(i, 'down') ? 1 : 0) - (hasP(i, 'up') ? 1 : 0);
      if (dx || dy) { q.x = Math.max(0, Math.min(L.w, q.x + dx * 720 * dt)); q.y = Math.max(0, Math.min(L.h, q.y + dy * 720 * dt)); }
    }
  };
  // Call after every fixed update step: clears one-frame edges and ends pulses.
  I.endFrame = () => {
    for (const p of I.p) {
      p.pressed = p.released = p.leftPressed = p.rightPressed = false;
      p.pointer.pressed = p.pointer.released = false;
      if (p._pulse) { p._pulse = 0; p.held = false; p.released = true; if (p._pulseSide < 0) p.left = false; if (p._pulseSide > 0) p.right = false; p._pulseSide = 0; }
      if (p._tapUp) { p._tapUp = false; p.pointer.down = false; p.pointer.released = true; }
    }
    I.taps.length = 0;
  };
  return I;
}

export function createInput(canvas, L) {
  const I = makeInput(L);
  canvas.addEventListener('pointerdown', (e) => {
    if (!I.enabled) return;
    e.preventDefault();
    try { canvas.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    const [x, y] = L.toLogical(e.clientX, e.clientY);
    I._touchDown(e.pointerId, x, y);
  });
  canvas.addEventListener('pointermove', (e) => { const [x, y] = L.toLogical(e.clientX, e.clientY); I._touchMove(e.pointerId, x, y); });
  canvas.addEventListener('pointerup', (e) => I._touchUp(e.pointerId));
  canvas.addEventListener('pointercancel', (e) => I._touchUp(e.pointerId));
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  const CAPTURE = new Set(['Space', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Enter']);
  addEventListener('keydown', (e) => {
    if (!I.enabled) return;
    if (CAPTURE.has(e.code)) e.preventDefault();
    I._keyDown(e.code);
  });
  addEventListener('keyup', (e) => I._keyUp(e.code));
  addEventListener('blur', () => I._clearAll());
  return I;
}
