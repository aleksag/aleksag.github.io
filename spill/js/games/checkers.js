import * as D from '../core/doodle.js';

// Damspill: 8x8, forced captures, multi-jumps, kings. P1 (mango) starts at the bottom, P2 (grape) at the top.
// board[i]: 0 empty, 1 P1 man, 2 P1 king, 3 P2 man, 4 P2 king. i = row*8+col.
export default {
  create(api) {
    const { w, h, input, sfx, rng, names } = api;
    const S = 76, BX = (w - S * 8) / 2, BY = 82;
    const owner = (v) => (v ? (v - 1) >> 1 : -1);
    const isKing = (v) => v > 0 && v % 2 === 0;
    const board = Array(64).fill(0), BOARD = board;
    const solo = !!api.solo, lvl = Math.max(0, Math.min(1, (api.level ?? 0.3) / 0.5));
    let aiT = null, aiPlan = null;
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
      if ((r + c) % 2 !== 1) continue;
      if (r < 3) board[r * 8 + c] = 3; else if (r > 4) board[r * 8 + c] = 1;
    }
    let turn = api.firstPlayer, sel = -1, lock = -1, t = 0, quiet = 0, timer = 0;
    let endT = -1, result = null, over = false, msg = '', msgT = 0;
    let anim = null; // {to, fx, fy, t}
    const TURN_TIME = 20, HURRY_AT = 50, HURRY_TIME = 0.7, DRAW_AFTER = 60;
    const tt = () => (t > HURRY_AT ? HURRY_TIME : TURN_TIME);
    timer = TURN_TIME;

    function dirs(v) {
      if (isKing(v)) return [[-1, -1], [-1, 1], [1, -1], [1, 1]];
      return owner(v) === 0 ? [[-1, -1], [-1, 1]] : [[1, -1], [1, 1]];
    }
    const inb = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;
    function jumpsFrom(idx, board = BOARD) {
      const v = board[idx], r = (idx / 8) | 0, c = idx % 8, out = [];
      for (const [dr, dc] of dirs(v)) {
        const r1 = r + dr, c1 = c + dc, r2 = r + 2 * dr, c2 = c + 2 * dc;
        if (!inb(r2, c2)) continue;
        const m = board[r1 * 8 + c1];
        if (m && owner(m) !== owner(v) && board[r2 * 8 + c2] === 0) out.push({ from: idx, to: r2 * 8 + c2, cap: r1 * 8 + c1 });
      }
      return out;
    }
    function stepsFrom(idx, board = BOARD) {
      const v = board[idx], r = (idx / 8) | 0, c = idx % 8, out = [];
      for (const [dr, dc] of dirs(v)) {
        const r1 = r + dr, c1 = c + dc;
        if (inb(r1, c1) && board[r1 * 8 + c1] === 0) out.push({ from: idx, to: r1 * 8 + c1, cap: -1 });
      }
      return out;
    }
    function legal(p, board = BOARD, lock = LOCK()) {
      if (lock >= 0) return jumpsFrom(lock, board);
      const jumps = [], steps = [];
      for (let i = 0; i < 64; i++) if (owner(board[i]) === p) { jumps.push(...jumpsFrom(i, board)); steps.push(...stepsFrom(i, board)); }
      return jumps.length ? jumps : steps;
    }
    function LOCK() { return lock; }
    let moves = legal(turn);

    function say(s) { msg = s; msgT = 1.6; }
    function exec(m) {
      const v = board[m.from];
      board[m.from] = 0; board[m.to] = v;
      anim = { to: m.to, fx: m.from % 8, fy: (m.from / 8) | 0, t: 0 };
      let crowned = false;
      const row = (m.to / 8) | 0;
      if (!isKing(v) && ((owner(v) === 0 && row === 0) || (owner(v) === 1 && row === 7))) { board[m.to] = v + 1; crowned = true; }
      if (m.cap >= 0) {
        board[m.cap] = 0; quiet = 0; sfx('hit'); sfx('coin', { pitch: 1.3 });
        if (!crowned && jumpsFrom(m.to).length) { lock = m.to; sel = m.to; moves = legal(turn); timer = TURN_TIME; say('Hopp igjen!'); return; }
      } else { quiet++; sfx('blip', { pitch: turn ? 0.8 : 1.1 }); }
      if (crowned) { sfx('boing'); say('Dame!'); }
      lock = -1; sel = -1; turn = 1 - turn; timer = TURN_TIME;
      moves = legal(turn);
      if (!moves.length) { result = 1 - turn; endT = 0; sfx('win'); }
      else if (quiet >= (t > HURRY_AT ? 16 : DRAW_AFTER)) { result = -1; endT = 0; sfx('draw'); }
    }
    const cellAt = (x, y) => {
      const c = Math.floor((x - BX) / S), r = Math.floor((y - BY) / S);
      return inb(r, c) ? r * 8 + c : -1;
    };

    // ---- computer opponent: alpha-beta over board copies (each jump step is one ply) ----
    function applyM(b, m, p) {
      const nb = b.slice(), v = nb[m.from];
      nb[m.from] = 0; nb[m.to] = v;
      const row = (m.to / 8) | 0;
      let crowned = false;
      if (!isKing(v) && ((owner(v) === 0 && row === 0) || (owner(v) === 1 && row === 7))) { nb[m.to] = v + 1; crowned = true; }
      if (m.cap >= 0) {
        nb[m.cap] = 0;
        if (!crowned && jumpsFrom(m.to, nb).length) return { b: nb, p, lk: m.to };
      }
      return { b: nb, p: 1 - p, lk: -1 };
    }
    function evalB(b) {
      let sc = 0;
      for (let i = 0; i < 64; i++) {
        const v = b[i]; if (!v) continue;
        const o = owner(v), r = (i / 8) | 0, adv = o === 1 ? r : 7 - r;
        const val = isKing(v) ? 170 : 100 + adv * 4 + (i % 8 === 0 || i % 8 === 7 ? 3 : 0);
        sc += o === 1 ? val : -val;
      }
      return sc;
    }
    function ab(b, p, lk, depth, alpha, beta) { // score for player index 1 (the computer)
      const ms = legal(p, b, lk);
      if (!ms.length) return p === 1 ? -9000 - depth : 9000 + depth;
      if (depth <= 0) return evalB(b);
      if (p === 1) {
        let best = -1e9;
        for (const m of ms) { const n = applyM(b, m, p); best = Math.max(best, ab(n.b, n.p, n.lk, depth - 1, alpha, beta)); alpha = Math.max(alpha, best); if (alpha >= beta) break; }
        return best;
      }
      let best = 1e9;
      for (const m of ms) { const n = applyM(b, m, p); best = Math.min(best, ab(n.b, n.p, n.lk, depth - 1, alpha, beta)); beta = Math.min(beta, best); if (alpha >= beta) break; }
      return best;
    }
    function choose() {
      const ms = legal(1);
      if (rng() < 0.06 + 0.94 * (1 - lvl) ** 1.1) { // sloppy: random legal move
        return rng.pick(ms);
      }
      const depth = lvl > 0.8 ? 4 : lvl > 0.3 ? 2 : 1;
      let best = -1e9, picks = [];
      for (const m of ms) {
        const n = applyM(board, m, 1);
        const v = ab(n.b, n.p, n.lk, depth - 1, -1e9, 1e9) + rng() * 2;
        if (v > best) { best = v; picks = [m]; } else if (v === best) picks.push(m);
      }
      return picks[0] || rng.pick(ms);
    }
    return {
      // Computer = player 2: taps a piece, pauses, taps the destination.
      ai(dt) {
        if (!solo || over || endT >= 0 || turn !== 1) { aiT = null; aiPlan = null; return; }
        if (aiT === null) aiT = (0.7 - 0.3 * lvl) * (0.7 + rng() * 0.6);
        if (t > HURRY_AT) aiT = Math.min(aiT, 0.25);
        aiT -= dt;
        if (aiT > 0) return;
        const cen = (i) => [BX + (i % 8) * S + S / 2, BY + ((i / 8) | 0) * S + S / 2];
        if (!aiPlan) {
          aiPlan = choose();
          if (lock < 0) { input.tap(1, ...cen(aiPlan.from)); aiT = 0.35; return; }
        }
        input.tap(1, ...cen(aiPlan.to)); aiPlan = null; aiT = null;
      },
      update(dt) {
        t += dt; msgT -= dt;
        if (anim) { anim.t += dt; if (anim.t > 0.22) anim = null; }
        if (over) return;
        if (t > HURRY_AT && endT < 0 && Math.floor(t) !== Math.floor(t - dt) && t < HURRY_AT + 1.1) say('Tidsfrist! Fort deg!');
        if (endT >= 0) { endT += dt; if (endT > 1.4) { over = true; api.roundOver(result); } return; }
        for (const tp of input.taps) {
          if (solo && tp.p !== turn) continue;
          const c = cellAt(tp.x, tp.y);
          if (c < 0) continue;
          const mv = sel >= 0 ? moves.find((m) => m.from === sel && m.to === c) : null;
          if (mv) { exec(mv); break; }
          if (lock < 0 && owner(board[c]) === turn && moves.some((m) => m.from === c)) { sel = c; sfx('select'); }
          else if (lock < 0 && owner(board[c]) === turn) { sfx('buzz', { vol: 0.5 }); say(moves.some((m) => m.cap >= 0) ? 'Du må ta!' : 'Sitter fast'); }
          else if (lock < 0) sel = -1;
        }
        if (endT >= 0) return;
        if (t > 125) { // safety net: material decides
          let a = 0, c = 0; board.forEach((v) => { if (v) { if (owner(v) === 0) a++; else c++; } });
          result = a === c ? -1 : a > c ? 0 : 1; endT = 0; sfx(result < 0 ? 'draw' : 'win'); return;
        }
        timer = Math.min(timer - dt, solo && turn === 1 ? (t > HURRY_AT ? 2.5 : 8) : tt());
        if (timer <= 0) exec(rng.pick(moves));
      },
      draw(ctx) {
        D.paper(ctx, w, h);
        D.rect(ctx, BX - 14, BY - 14, S * 8 + 28, S * 8 + 28, D.COL.brown, { r: 22, lw: 6 });
        for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
          ctx.fillStyle = (r + c) % 2 ? '#a8d5b5' : '#fff3d6';
          ctx.fillRect(BX + c * S, BY + r * S, S, S);
        }
        ctx.strokeStyle = D.COL.ink; ctx.lineWidth = 4; ctx.strokeRect(BX, BY, S * 8, S * 8);
        const cen = (i) => [BX + (i % 8) * S + S / 2, BY + ((i / 8) | 0) * S + S / 2];
        const showMoves = endT < 0 ? moves : [];
        // highlights: movable pieces, and destinations for selected piece
        if (endT < 0) {
          const pulse = 0.5 + Math.sin(t * 6) * 0.5;
          for (const m of showMoves) {
            const [x, y] = cen(m.from);
            if (sel < 0 || lock >= 0) { ctx.globalAlpha = 0.3 + pulse * 0.3; D.circle(ctx, x, y, 34, null, { stroke: D.PCOL[turn], lw: 6 }); ctx.globalAlpha = 1; }
          }
          for (const m of showMoves) if (m.from === sel) {
            const [x, y] = cen(m.to);
            D.circle(ctx, x, y, 14 + pulse * 3, m.cap >= 0 ? D.COL.red : D.COL.yellow, { lw: 4 });
          }
          if (sel >= 0) { const [x, y] = cen(sel); D.circle(ctx, x, y, 38, null, { stroke: D.COL.yellow, lw: 7 }); }
        }
        for (let i = 0; i < 64; i++) {
          const v = board[i]; if (!v) continue;
          let [x, y] = cen(i);
          if (anim && anim.to === i) { const k = 1 - anim.t / 0.22; x += (anim.fx - (i % 8)) * S * k; y += (anim.fy - ((i / 8) | 0)) * S * k - Math.sin(k * Math.PI) * 16; }
          const o = owner(v), ac = o === turn && endT < 0 && showMoves.some((m) => m.from === i);
          D.shadow(ctx, x + 3, y + 26, 28, 10);
          D.blob(ctx, x, y - (ac ? Math.abs(Math.sin(t * 5 + i)) * 4 : 0), 29, D.PCOL[o], { pat: D.PPAT[o], look: [w / 2, h / 2], sy: isKing(v) ? 1 : 0.95 });
          if (isKing(v)) {
            const cy = y - 34;
            D.poly(ctx, [[x - 18, cy + 12], [x - 20, cy - 8], [x - 8, cy], [x, cy - 12], [x + 8, cy], [x + 20, cy - 8], [x + 18, cy + 12]], D.COL.yellow, { lw: 3 });
          }
        }
        // side panels
        const cnt = [0, 0]; board.forEach((v) => { if (v) cnt[owner(v)]++; });
        for (let i = 0; i < 2; i++) {
          const px = i ? w - 150 : 150, py = 360, act = turn === i && endT < 0;
          D.shadow(ctx, px, py + 80, 64);
          D.blob(ctx, px, py - (act ? Math.abs(Math.sin(t * 5)) * 14 : 0), 66, D.PCOL[i], { pat: D.PPAT[i], look: [w / 2, h / 2] });
          D.text(ctx, names[i], px, py + 108, { size: 32 });
          D.text(ctx, `${cnt[i]} brikker`, px, py + 142, { size: 26, color: D.COL.grey });
          if (act) D.sticker(ctx, 'Din tur!', px, py - 112, D.COL.yellow, 32, i ? 0.08 : -0.08);
        }
        if (endT < 0) {
          const must = moves.some((m) => m.cap >= 0);
          D.text(ctx, `${names[turn]} sin tur${must ? ' – du må ta!' : ''}`, w / 2, 40, { size: 30, color: D.PCOL[turn], stroke: D.COL.ink });
          D.rect(ctx, w / 2 - 120, 700, 240, 12, D.COL.white, { r: 6, lw: 3 });
          D.rect(ctx, w / 2 - 118, 702, Math.max(6, 236 * (timer / (solo && turn === 1 ? (t > HURRY_AT ? 2.5 : 8) : tt()))), 8, D.PCOL[turn], { r: 4, lw: 0 });
        }
        if (msgT > 0 && endT < 0) D.sticker(ctx, msg, w / 2, 350, D.COL.pink, 40, -0.05);
        if (endT >= 0) D.sticker(ctx, result === -1 ? 'Uavgjort!' : `${names[result]} vant!`, w / 2, 350, result === -1 ? D.COL.pink : D.COL.green, 56);
      },
    };
  },
};
