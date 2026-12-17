import * as D from '../core/doodle.js';

// Kryss & Bolle: shared 3x3 board. Player 1 = bolle (mango blob), player 2 = kryss (grape X).
export default {
  create(api) {
    const { w, h, input, sfx, rng, names } = api;
    const C = 160, X0 = (w - C * 3) / 2, Y0 = 118;
    const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
    const board = Array(9).fill(-1), placeT = Array(9).fill(0);
    const TURN_TIME = 10;
    const solo = !!api.solo, lvl = Math.max(0, Math.min(1, (api.level ?? 0.3) / 0.5));
    let aiWait = 0.9;
    let turn = api.firstPlayer, timer = TURN_TIME, t = 0, endT = -1, winLine = null, result = null, over = false;

    const cellAt = (x, y) => {
      const cx = Math.floor((x - X0) / C), cy = Math.floor((y - Y0) / C);
      return cx < 0 || cx > 2 || cy < 0 || cy > 2 ? -1 : cy * 3 + cx;
    };
    function place(i) {
      board[i] = turn; placeT[i] = t;
      sfx(turn ? 'bonk' : 'blip', { pitch: turn ? 1 : 1.2 });
      const l = LINES.find((ln) => ln.every((k) => board[k] === turn));
      if (l) { winLine = l; result = turn; endT = 0; sfx('win'); return; }
      if (board.every((v) => v >= 0)) { result = -1; endT = 0; sfx('draw'); return; }
      turn = 1 - turn; timer = TURN_TIME; aiWait = 0.5 + rng() * (1.2 - 0.5);
    }

    // minimax from the point of view of `me`; returns score (+ = good for me)
    function mm(b, p, me, depth) {
      for (const ln of LINES) if (ln.every((k) => b[k] === 0 || b[k] === 1) && b[ln[0]] === b[ln[1]] && b[ln[1]] === b[ln[2]] && b[ln[0]] >= 0) return b[ln[0]] === me ? 10 + depth : -10 - depth;
      if (depth <= 0 || b.every((v) => v >= 0)) return 0;
      let best = p === me ? -99 : 99;
      for (let i = 0; i < 9; i++) {
        if (b[i] >= 0) continue;
        b[i] = p; const v = mm(b, 1 - p, me, depth - 1); b[i] = -1;
        best = p === me ? Math.max(best, v) : Math.min(best, v);
      }
      return best;
    }
    // expected result if the opponent plays randomly (used to pick the most promising of equally good moves)
    function em(b, p, me) {
      for (const ln of LINES) if (b[ln[0]] >= 0 && b[ln[0]] === b[ln[1]] && b[ln[1]] === b[ln[2]]) return b[ln[0]] === me ? 1 : -1;
      let n = 0, sum = 0;
      for (let i = 0; i < 9; i++) {
        if (b[i] >= 0) continue;
        b[i] = p; const v = em(b, 1 - p, me); b[i] = -1; n++;
        if (p === me) sum = n === 1 ? v : Math.max(sum, v); else sum += v;
      }
      if (!n) return 0;
      return p === me ? sum : sum / n;
    }
    function choose() {
      const free = []; board.forEach((v, i) => { if (v < 0) free.push(i); });
      if (rng() < 0.2 + 0.78 * (1 - lvl)) return rng.pick(free); // blunder
      const depth = lvl > 0.8 ? 9 : lvl > 0.4 ? 3 : 1;
      let best = -99, picks = [];
      for (const i of free) {
        board[i] = 1; const v = mm(board, 0, 1, depth - 1); board[i] = -1;
        if (v > best) { best = v; picks = [i]; } else if (v === best) picks.push(i);
      }
      if (lvl > 0.8 && picks.length > 1) {
        let bv = -9, bp = [];
        for (const i of picks) { board[i] = 1; const v = em(board, 0, 1); board[i] = -1; if (v > bv + 1e-9) { bv = v; bp = [i]; } else if (Math.abs(v - bv) < 1e-9) bp.push(i); }
        picks = bp;
      }
      return rng.pick(picks);
    }
    return {
      // Computer = player 2: thinks for a moment, then taps a cell.
      ai(dt) {
        if (!solo || over || endT >= 0 || turn !== 1) return;
        aiWait -= dt;
        if (aiWait > 0) return;
        const c = choose(); aiWait = 1;
        input.tap(1, X0 + (c % 3) * C + C / 2, Y0 + Math.floor(c / 3) * C + C / 2);
      },
      update(dt) {
        t += dt;
        if (over) return;
        if (endT >= 0) { endT += dt; if (endT > 1.2) { over = true; api.roundOver(result); } return; }
        for (const tp of input.taps) {
          if (solo && tp.p !== turn) continue;
          const c = cellAt(tp.x, tp.y);
          if (c >= 0 && board[c] < 0) { place(c); break; }
          if (c >= 0) sfx('buzz', { vol: 0.4 });
        }
        if (endT >= 0) return;
        timer -= dt;
        if (timer < 3 && Math.floor(timer + dt) !== Math.floor(timer) && timer > 0) sfx('tick');
        if (timer <= 0) {
          const free = []; board.forEach((v, i) => { if (v < 0) free.push(i); });
          place(rng.pick(free));
        }
      },
      draw(ctx) {
        D.paper(ctx, w, h);
        D.sticker(ctx, 'Kryss & Bolle', w / 2, 52, D.COL.yellow, 34, -0.03);
        // board: hand drawn grid
        D.rect(ctx, X0 - 12, Y0 - 12, C * 3 + 24, C * 3 + 24, D.COL.white, { r: 28, lw: 6 });
        for (let k = 1; k < 3; k++) {
          D.line(ctx, X0 + k * C, Y0 + 14, X0 + k * C, Y0 + C * 3 - 14, 8, D.COL.grey);
          D.line(ctx, X0 + 14, Y0 + k * C, X0 + C * 3 - 14, Y0 + k * C, 8, D.COL.grey);
        }
        // hover hint for the current player's pointer
        if (endT < 0) {
          const q = input.p[turn].pointer, c = cellAt(q.x, q.y);
          if (c >= 0 && board[c] < 0) {
            const cx = X0 + (c % 3) * C, cy = Y0 + Math.floor(c / 3) * C;
            ctx.globalAlpha = 0.25; D.rect(ctx, cx + 10, cy + 10, C - 20, C - 20, D.PCOL[turn], { r: 24, lw: 0 }); ctx.globalAlpha = 1;
          }
        }
        for (let i = 0; i < 9; i++) {
          if (board[i] < 0) continue;
          const cx = X0 + (i % 3) * C + C / 2, cy = Y0 + Math.floor(i / 3) * C + C / 2;
          const a = D.clamp((t - placeT[i]) * 5, 0, 1), s = a < 1 ? 1 + Math.sin(a * Math.PI) * 0.25 : 1;
          const win = winLine && winLine.includes(i), wob = win ? Math.sin(t * 12 + i) * 0.08 : 0;
          const r = 54 * a * s;
          if (board[i] === 0) D.blob(ctx, cx, cy + (win ? Math.sin(t * 10 + i) * 6 : 0), r, D.COL.p1, { pat: 'dots', look: [w / 2, h / 2], rot: wob });
          else {
            ctx.save(); ctx.translate(cx, cy); ctx.rotate(wob); ctx.scale(s * a, s * a);
            D.line(ctx, -44, -44, 44, 44, 30, D.COL.ink); D.line(ctx, 44, -44, -44, 44, 30, D.COL.ink);
            D.line(ctx, -44, -44, 44, 44, 20, D.COL.p2); D.line(ctx, 44, -44, -44, 44, 20, D.COL.p2);
            D.eyes(ctx, 0, 0, 40, w / 2 - cx, h / 2 - cy);
            ctx.restore();
          }
        }
        if (winLine) {
          const a = winLine[0], b = winLine[2];
          const ax = X0 + (a % 3) * C + C / 2, ay = Y0 + Math.floor(a / 3) * C + C / 2;
          const bx = X0 + (b % 3) * C + C / 2, by = Y0 + Math.floor(b / 3) * C + C / 2;
          const k = D.clamp(endT * 4, 0, 1);
          D.line(ctx, ax, ay, D.lerp(ax, bx, k), D.lerp(ay, by, k), 14, D.COL.red);
        }
        // side characters
        for (let i = 0; i < 2; i++) {
          const px = i ? w - 170 : 170, py = 380, act = turn === i && endT < 0;
          const bounce = act ? Math.abs(Math.sin(t * 5)) * 16 : 0;
          D.shadow(ctx, px, py + 92, 70);
          D.blob(ctx, px, py - bounce, 74, D.PCOL[i], { pat: D.PPAT[i], look: [w / 2, Y0 + C * 1.5] });
          D.text(ctx, names[i], px, py + 124, { size: 34 });
          D.text(ctx, i ? 'Kryss' : 'Bolle', px, py + 160, { size: 26, color: D.COL.grey });
          if (act) D.sticker(ctx, 'Din tur!', px, py - 120, D.COL.yellow, 34, i ? 0.08 : -0.08);
        }
        // bottom turn banner + timer bar
        if (endT < 0) {
          D.text(ctx, `${names[turn]} sin tur`, w / 2, 660, { size: 36, color: D.PCOL[turn], stroke: D.COL.ink });
          D.rect(ctx, w / 2 - 150, 690, 300, 16, D.COL.white, { r: 8, lw: 3 });
          D.rect(ctx, w / 2 - 148, 692, Math.max(8, 296 * (timer / TURN_TIME)), 12, timer < 3 ? D.COL.red : D.PCOL[turn], { r: 6, lw: 0 });
        } else if (result === -1) D.sticker(ctx, 'Uavgjort!', w / 2, 668, D.COL.pink, 44);
        else D.sticker(ctx, `${names[result]} vant!`, w / 2, 668, D.COL.green, 44);
      },
    };
  },
};
