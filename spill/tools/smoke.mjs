// Headless smoke test: node tools/smoke.mjs [id ...]   (Node >= 18)
// 2-player scenarios (idle / random / mash humans) and solo scenarios (computer = P2):
//   cpu-idle  : hard CPU vs an idle human   → CPU should WIN most rounds (reports wins/3)
//   cpu-rand  : normal CPU vs a random human → no crash, rounds end
// Checks: exceptions, NaN draw arguments, rounds end, game exposes ai() for solo, CPU actually plays.
import { GAMES } from '../js/games/index.js';
import { createRng } from '../js/core/rng.js';
import { makeInput } from '../js/core/input.js';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const ids = process.argv.slice(2).length ? process.argv.slice(2) : GAMES.map((g) => g.id);
const W = 1280, H = 720;

function fakeCtx(stats) {
  const store = {};
  return new Proxy(store, {
    get(t, k) {
      if (k in t) return t[k];
      if (k === 'measureText') return (s) => ({ width: String(s).length * 12 });
      if (k === 'createLinearGradient' || k === 'createRadialGradient') return () => ({ addColorStop() {} });
      if (k === 'canvas') return { width: W, height: H };
      if (typeof k === 'symbol') return undefined;
      return (...a) => { for (const v of a) if (typeof v === 'number' && !Number.isFinite(v)) stats.nan[k] = (stats.nan[k] || 0) + 1; };
    },
    set(t, k, v) { t[k] = v; return true; },
  });
}
// human driver: idle | random | mash. `only` = indexes of players it controls.
function human(inp, mode, rnd, only) {
  if (mode === 'idle') return;
  for (const i of only) {
    const p = inp.p[i];
    const prob = mode === 'mash' ? 0.3 : 0.03;
    const x0 = i ? W * 0.75 : W * 0.25;
    if (rnd() < prob) {
      const held = !p.held;
      if (held) { p.pressed = true; p.pointer.pressed = true; inp.taps.push({ x: x0 + (rnd() - 0.5) * 500, y: rnd() * H, p: i }); }
      else { p.released = true; p.pointer.released = true; }
      p.held = held; p.pointer.down = held;
    }
    if (rnd() < prob) { const l = rnd() < 0.5; if (l && !p.left) p.leftPressed = true; if (!l && !p.right) p.rightPressed = true; p.left = l; p.right = !l; }
    if (rnd() < 0.1) { p.pointer.x = i ? W / 2 + rnd() * W / 2 : rnd() * W / 2; p.pointer.y = rnd() * H; }
    else { p.pointer.x += (rnd() - 0.5) * 30; p.pointer.y += (rnd() - 0.5) * 30; }
  }
}

const ONLY = process.env.ONLY;
const SCEN = [
  { name: 'idle', solo: false, h: 'idle' }, { name: 'random', solo: false, h: 'random' }, { name: 'mash', solo: false, h: 'mash' },
  { name: 'cpu-idle', solo: true, h: 'idle', level: Number(process.env.HARD ?? 0.5) }, { name: 'cpu-rand', solo: true, h: 'random', level: Number(process.env.LEVEL ?? 0.6) },
];
let failed = 0;
for (const id of ids) {
  const SC = ONLY ? SCEN.filter((x) => x.name === ONLY) : SCEN;
  const meta = GAMES.find((g) => g.id === id);
  if (!meta) { console.log(`?  ${id}: not in registry`); failed++; continue; }
  if (!existsSync(path.join(here, '../js/games', id + '.js'))) { console.log(`-  ${id}: no file yet`); continue; }
  const mod = await import(`../js/games/${id}.js`);
  const res = []; let bad = false;
  for (const sc of SC) {
    const stats = { nan: {} }, rnd = createRng(42);
    const inp = makeInput({ w: W, h: H });
    let overs = [], err = null, aiCalls = 0, aiActs = 0;
    try {
      for (let round = 1; round <= (sc.name === 'cpu-rand' ? Number(process.env.ROUNDS || 3) : 3); round++) {
        inp.reset(meta.controls, 'landscape', sc.solo);
        if (sc.solo) inp.setHandicap(sc.level ?? 0.6);
        let ended = false;
        const api = { w: W, h: H, meta, input: inp, rng: createRng(1000 + round), round, names: ['A', 'B'], firstPlayer: (round - 1) % 2, safeTop: 64,
          solo: sc.solo, level: sc.level ?? 0.6, cpu: [false, sc.solo], sfx() {},
          roundOver: (wn) => { if (ended) err = 'roundOver called twice'; ended = true; overs.push(wn); } };
        const g = mod.default.create(api);
        if (sc.solo && typeof g.ai !== 'function') { err = 'no ai() hook'; break; }
        const ctx = fakeCtx(stats);
        for (let s = 0; s < 60 * 150 && !ended; s++) {
          human(inp, sc.h, rnd, sc.solo ? [0] : [0, 1]);
          const p = inp.p[1], snap = () => `${p.held}${p.left}${p.right}${p.pointer.x | 0}${p.pointer.y | 0}`;
          const before = snap();
          inp.update(1 / 60); // applies lagged CPU actions
          if (sc.solo) {
            g.ai(1 / 60); aiCalls++;
            if (p.pressed || p.leftPressed || p.rightPressed || p.pointer.pressed || inp.taps.some((t) => t.p === 1) || before !== snap()) aiActs++;
          }
          g.update(1 / 60); g.draw(ctx); inp.endFrame();
        }
        for (let k = 0; k < 60; k++) g.draw(ctx);
        if (g.destroy) g.destroy();
        if (!ended) overs.push('NOEND');
      }
    } catch (e) { err = e.stack.split('\n').slice(0, 3).join(' | '); }
    const nan = Object.keys(stats.nan).length ? ` NaN in ${JSON.stringify(stats.nan)}` : '';
    const noend = overs.filter((o) => o === 'NOEND').length;
    let msg;
    if (err) { msg = `ERROR ${err}`; bad = true; }
    else if (nan) { msg = 'NaN' + nan; bad = true; }
    else if (noend && sc.name !== 'idle' && sc.name !== 'cpu-idle') { msg = `no-end×${noend}`; bad = true; }
    else if (sc.name === 'cpu-idle') {
      const w = overs.filter((o) => o === 1).length;
      msg = `cpuWins ${w}/3` + (aiActs === 0 ? ' CPU NEVER ACTS' : '') + (w < 2 ? ' (WEAK)' : '');
      if (aiActs === 0 || w < 2) bad = true;
    } else msg = sc.name === 'cpu-rand' ? `ok[${overs.join(',')}] cpuWins ${overs.filter((o) => o === 1).length}` : `ok[${overs.join(',')}]`;
    res.push(`${sc.name}:${msg}`);
  }
  if (bad) failed++;
  console.log(`${bad ? 'FAIL' : 'ok  '} ${id}  ${res.join('  ')}`);
}
process.exit(failed ? 1 : 0);
