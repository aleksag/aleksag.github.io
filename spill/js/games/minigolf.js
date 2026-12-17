import * as D from '../core/doodle.js';

// Minigolf: 3 holes, players alternate strokes. Press = start aiming, drag BACK, release = shoot. Fewest strokes wins.
export default {
  create(api) {
    const { w, h, input, sfx, rng, names } = api;
    const FX0 = 90, FX1 = w - 90, FY0 = 100, FY1 = 636, R = 11, CUP = 17, MAXSTROKES = 6;
    const DEC = 300, SAND_DEC = 950, VMAX = 950, PULL = 170;
    const HOLES = [
      { par: 3, tee: [200, 368], cup: [1060, 368], walls: [[620, 250, 46, 236]], sand: [], bump: [], mover: null },
      { par: 4, tee: [170, 570], cup: [1090, 170], walls: [[410, FY0, 44, 370], [790, 270, 44, FY1 - 270]], sand: [], bump: [], mover: null },
      { par: 4, tee: [170, 368], cup: [1100, 368], walls: [], sand: [[880, FY0, 120, FY1 - FY0]], bump: [[470, 250, 40], [470, 490, 40], [740, 368, 36]], mover: { x: 960, w: 36, h: 130, base: 368, amp: 150, sp: 1.3 } },
    ];
    const NH = HOLES.length;
    const res = [[], []]; // strokes per finished hole
    const balls = [{ x: 0, y: 0, vx: 0, vy: 0, n: 0, done: false, sunk: 0 }, { x: 0, y: 0, vx: 0, vy: 0, n: 0, done: false, sunk: 0 }];
    let hi = 0, turn = 0, phase = 'intro', phaseT = 0, t = 0, idleT = 0, aimT = 0, rollT = 0;
    let aiming = false, anchor = null, forced = false, endT = -1, over = false, msg = '', msgT = 0;
    const GLOBAL_LIMIT = 105;
    const H = () => HOLES[Math.min(hi, NH - 1)];

    function startHole() {
      const hole = H();
      for (const b of balls) { b.x = hole.tee[0]; b.y = hole.tee[1]; b.vx = b.vy = 0; b.n = 0; b.done = false; b.sunk = 0; }
      turn = (api.firstPlayer + hi) % 2; idleT = 0; aiming = false; phase = 'intro'; phaseT = 0;
      sfx('countdown', { vol: 0.6 });
    }
    startHole();

    const mover = () => { const m = H().mover; return m ? [m.x - m.w / 2, m.base + Math.sin(t * m.sp) * m.amp - m.h / 2, m.w, m.h] : null; };
    const rects = () => { const r = H().walls.slice(); const m = mover(); if (m) r.push(m); return r; };
    const inSand = (b) => H().sand.some((s) => b.x > s[0] && b.x < s[0] + s[2] && b.y > s[1] && b.y < s[1] + s[3]);

    function shoot(vx, vy) {
      const b = balls[turn], sp = Math.hypot(vx, vy);
      if (sp > VMAX) { vx *= VMAX / sp; vy *= VMAX / sp; }
      b.vx = vx; b.vy = vy; b.n++; phase = 'roll'; rollT = 0; aiming = false;
      sfx('hit', { pitch: 0.7 + Math.min(1, Math.hypot(vx, vy) / VMAX) * 0.7 });
    }
    // pick the best of `trials` simulated shots from the active ball; returns [vx, vy]
    function bestShot(trials) {
      const b0 = balls[turn], c = H().cup, t0 = t;
      let best = null, bs = 1e9;
      const dirC = Math.atan2(c[1] - b0.y, c[0] - b0.x);
      for (let k = 0; k < trials; k++) {
        const a = k < trials / 4 ? dirC + rng.range(-0.25, 0.25) : rng.range(0, D.TAU), v = k < trials / 4 ? D.clamp(Math.sqrt(2 * DEC * Math.hypot(c[0] - b0.x, c[1] - b0.y)) * rng.range(0.9, 1.1), 220, VMAX) : rng.range(300, VMAX);
        const sb = { x: b0.x, y: b0.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, simSunk: false };
        for (let f = 0; f < 600 && !sb.simSunk && (sb.vx || sb.vy); f++) { t += 1 / 60; step(sb, 1 / 60, true); }
        t = t0;
        const sc = sb.simSunk ? -1000 : Math.hypot(c[0] - sb.x, c[1] - sb.y);
        if (sc < bs) { bs = sc; best = [Math.cos(a) * v, Math.sin(a) * v]; }
      }
      return best;
    }
    function autoShot() { // timeout fallback: a mediocre helper shot
      const s = bestShot(10), a = Math.atan2(s[1], s[0]) + rng.range(-0.15, 0.15), v = Math.hypot(s[0], s[1]);
      shoot(Math.cos(a) * v, Math.sin(a) * v);
      msg = 'Tiden er ute – auto-slag'; msgT = 1.2;
    }
    // ---- computer opponent (player 2): chooses a shot, then presses, drags back and releases the pointer ----
    const solo = !!api.solo, lvl = Math.max(0, Math.min(1, (api.level ?? 0.3) / 0.5));
    const cpu = { stage: 0, wait: 0, plan: null, a0: null, prog: 0 };
    const cpuAi = (dt) => {
      if (phase !== 'aim' || turn !== 1) { cpu.stage = 0; return; }
      const b = balls[1], q = input.p[1].pointer;
      if (cpu.stage === 0) {
        if (!cpu.wait) cpu.wait = 0.6 + (1 - lvl) * 0.8 + rng() * 0.4;
        cpu.wait -= dt;
        if (cpu.wait > 0) return;
        cpu.wait = 0;
        const s = bestShot(Math.round(2 + 24 * lvl));
        const mis = rng() < 0.1 + 0.5 * (1 - lvl); // a blunder: wild direction
        const a = Math.atan2(s[1], s[0]) + rng.range(-1, 1) * (0.05 + (1 - lvl) * 0.35) + (mis ? rng.range(-2, 2) : 0);
        const v = D.clamp(Math.hypot(s[0], s[1]) * (1 + rng.range(-1, 1) * (0.12 + (1 - lvl) * 0.5)), 200, VMAX);
        const len = D.clamp(((v - 110) / (VMAX - 110)) * PULL, 16, PULL);
        cpu.plan = { dx: -Math.cos(a) * len, dy: -Math.sin(a) * len };
        cpu.a0 = { x: b.x, y: b.y }; cpu.prog = 0; cpu.stage = 1;
        input.drive(1, { x: cpu.a0.x, y: cpu.a0.y, down: true });
      } else if (cpu.stage === 1) {
        cpu.prog = Math.min(1, cpu.prog + dt / 0.6);
        input.drive(1, { x: cpu.a0.x + cpu.plan.dx * cpu.prog, y: cpu.a0.y + cpu.plan.dy * cpu.prog, down: true });
        if (cpu.prog >= 1) { cpu.stage = 2; cpu.wait = 0.25; }
      } else {
        cpu.wait -= dt;
        if (cpu.wait <= 0) { input.drive(1, { down: false }); cpu.stage = 0; cpu.wait = 0; }
      }
      void q;
    };
    function strokeEnded() {
      const b = balls[turn];
      if (!b.done && b.n >= MAXSTROKES) { b.done = true; sfx('buzz', { vol: 0.6 }); msg = 'Maks 6 slag'; msgT = 1.2; }
      nextTurn();
    }
    function nextTurn() {
      if (balls[0].done && balls[1].done) { phase = 'holeEnd'; phaseT = 0; return; }
      const o = 1 - turn;
      turn = !balls[o].done ? o : turn;
      phase = 'aim'; idleT = 0; aiming = false;
    }
    function finishHole() {
      res[0].push(balls[0].n); res[1].push(balls[1].n);
      hi++;
      if (hi >= NH) { phase = 'end'; endT = 0; return; }
      startHole();
    }
    function sink(b) {
      b.done = true; b.sunk = 1; b.vx = b.vy = 0; const c = H().cup; b.x = c[0]; b.y = c[1];
      sfx('coin'); sfx('splash', { pitch: 1.4 });
      const par = H().par; msg = b.n === 1 ? 'Hole in one!' : b.n <= par - 1 ? 'Kjempeslag!' : b.n <= par ? 'Flott!' : 'I hullet!'; msgT = 1.4;
    }

    function step(b, dt, sim) {
      const sp0 = Math.hypot(b.vx, b.vy), n = Math.max(1, Math.ceil((sp0 * dt) / 5)), sdt = dt / n;
      const rs = rects(), hole = H();
      for (let s = 0; s < n; s++) {
        b.x += b.vx * sdt; b.y += b.vy * sdt;
        let hit = false;
        if (b.x < FX0 + R) { b.x = FX0 + R; b.vx = Math.abs(b.vx) * 0.85; hit = true; }
        if (b.x > FX1 - R) { b.x = FX1 - R; b.vx = -Math.abs(b.vx) * 0.85; hit = true; }
        if (b.y < FY0 + R) { b.y = FY0 + R; b.vy = Math.abs(b.vy) * 0.85; hit = true; }
        if (b.y > FY1 - R) { b.y = FY1 - R; b.vy = -Math.abs(b.vy) * 0.85; hit = true; }
        for (const r of rs) {
          const px = D.clamp(b.x, r[0], r[0] + r[2]), py = D.clamp(b.y, r[1], r[1] + r[3]);
          let dx = b.x - px, dy = b.y - py, d = Math.hypot(dx, dy);
          if (d >= R) continue;
          if (d < 1e-6) { // centre inside the box: push out along the shallowest axis
            const l = b.x - r[0], rr = r[0] + r[2] - b.x, tt = b.y - r[1], bb = r[1] + r[3] - b.y, m = Math.min(l, rr, tt, bb);
            dx = m === l ? -1 : m === rr ? 1 : 0; dy = m === tt ? -1 : m === bb ? 1 : 0; if (!dx && !dy) dx = 1; d = 0;
            b.x = px + dx * (R + m); b.y = py + dy * (R + m);
          } else { dx /= d; dy /= d; b.x = px + dx * R; b.y = py + dy * R; }
          const vn = b.vx * dx + b.vy * dy;
          if (vn < 0) { b.vx -= 1.85 * vn * dx; b.vy -= 1.85 * vn * dy; hit = true; }
        }
        for (const bu of hole.bump) {
          let dx = b.x - bu[0], dy = b.y - bu[1]; const d = Math.hypot(dx, dy) || 1, rr = R + bu[2];
          if (d >= rr) continue;
          dx /= d; dy /= d; b.x = bu[0] + dx * rr; b.y = bu[1] + dy * rr;
          const vn = b.vx * dx + b.vy * dy;
          if (vn < 0) { b.vx -= 2.1 * vn * dx; b.vy -= 2.1 * vn * dy; if (!sim) sfx('boing', { pitch: 1.1 }); }
        }
        if (hit && !sim) { sfx('tick', { vol: 0.7, pitch: 0.8 + Math.min(1, Math.hypot(b.vx, b.vy) / 800) * 0.6 }); }
        // cup
        const cdx = hole.cup[0] - b.x, cdy = hole.cup[1] - b.y, cd = Math.hypot(cdx, cdy), spd = Math.hypot(b.vx, b.vy);
        if (cd < CUP && spd < 640) { if (sim) { b.simSunk = true; b.vx = b.vy = 0; } else sink(b); return; }
        if (cd < 46 && spd < 420) { b.vx += (cdx / (cd || 1)) * 500 * sdt; b.vy += (cdy / (cd || 1)) * 500 * sdt; }
      }
      // friction
      const sp = Math.hypot(b.vx, b.vy), dec = (inSand(b) ? SAND_DEC : DEC) * dt;
      if (sp <= dec + 10) { b.vx = b.vy = 0; } else { b.vx -= (b.vx / sp) * dec; b.vy -= (b.vy / sp) * dec; }
    }

    return {
      ai(dt) { if (solo && !over) cpuAi(dt); },
      update(dt) {
        t += dt; msgT -= dt; phaseT += dt;
        for (const b of balls) if (b.sunk > 0 && b.sunk < 2) b.sunk += dt * 2;
        if (over) return;
        if (!forced && t > GLOBAL_LIMIT && phase !== 'end') {
          forced = true;
          for (let k = hi; k < NH; k++) {
            if (k === hi) { res[0].push(balls[0].done ? balls[0].n : MAXSTROKES); res[1].push(balls[1].done ? balls[1].n : MAXSTROKES); } else { res[0].push(MAXSTROKES); res[1].push(MAXSTROKES); }
          }
          hi = NH; phase = 'end'; endT = 0; aiming = false;
        }
        if (phase === 'end') {
          endT += dt;
          if (endT > 2.2) { over = true; const a = res[0].reduce((x, y) => x + y, 0), c = res[1].reduce((x, y) => x + y, 0); api.roundOver(a === c ? -1 : a < c ? 0 : 1); }
          return;
        }
        if (phase === 'intro') { if (phaseT > 1.3) { phase = 'aim'; idleT = 0; } return; }
        if (phase === 'holeEnd') { if (phaseT > 1.4) finishHole(); return; }
        const q = input.p[turn].pointer, b = balls[turn];
        if (phase === 'aim') {
          if (!aiming) {
            idleT += dt;
            if (q.pressed) { aiming = true; anchor = { x: q.x, y: q.y }; aimT = 0; sfx('select', { vol: 0.5 }); }
            else if (idleT > 3) autoShot();
          } else {
            aimT += dt;
            const vx = anchor.x - q.x, vy = anchor.y - q.y, len = Math.hypot(vx, vy);
            if (q.released || !q.down) {
              if (len > 14) { const k = D.clamp(len / PULL, 0, 1), v = 110 + k * (VMAX - 110); shoot((vx / len) * v, (vy / len) * v); }
              else { aiming = false; idleT = 0; }
            } else if (aimT > 9) autoShot();
          }
        } else if (phase === 'roll') {
          rollT += dt; step(b, dt);
          if (b.done && b.sunk) { strokeEnded(); }
          else if (b.vx === 0 && b.vy === 0) strokeEnded();
          else if (rollT > 9) { b.vx = b.vy = 0; strokeEnded(); }
        }
      },
      draw(ctx) {
        D.paper(ctx, w, h);
        const hole = H();
        D.rect(ctx, FX0 - 14, FY0 - 14, FX1 - FX0 + 28, FY1 - FY0 + 28, '#7fcf8e', { r: 30, lw: 6 });
        D.rect(ctx, FX0, FY0, FX1 - FX0, FY1 - FY0, '#a9e6b1', { r: 12, lw: 0 });
        for (const s of hole.sand) D.rect(ctx, s[0], s[1], s[2], s[3], '#f6e2a0', { r: 4, lw: 3, pat: 'dots', patCol: 'rgba(197,139,90,.5)' });
        // tee mat
        D.rect(ctx, hole.tee[0] - 30, hole.tee[1] - 30, 60, 60, '#8ed39b', { r: 14, lw: 3 });
        // cup + flag
        const [cx, cy] = hole.cup;
        D.circle(ctx, cx, cy, CUP + 2, D.COL.ink, { lw: 0 });
        D.line(ctx, cx, cy, cx, cy - 74, 5);
        D.poly(ctx, [[cx, cy - 74], [cx + 38, cy - 62], [cx, cy - 48]], D.COL.red, { lw: 3 });
        for (const r of hole.walls) D.rect(ctx, r[0], r[1], r[2], r[3], '#e3b786', { r: 10, lw: 5 });
        const m = mover(); if (m) { D.rect(ctx, m[0], m[1], m[2], m[3], D.COL.pink, { r: 14, lw: 5 }); D.eyes(ctx, m[0] + m[2] / 2, m[1] + m[3] / 2, 26, balls[turn].x, balls[turn].y); }
        for (const bu of hole.bump) D.blob(ctx, bu[0], bu[1], bu[2], D.COL.teal, { look: [balls[turn].x, balls[turn].y] });
        // balls
        for (let i = 0; i < 2; i++) {
          const b = balls[i];
          if (b.sunk >= 1.5) continue;
          const sc = b.sunk ? Math.max(0.2, 1 - (b.sunk - 1)) : 1;
          D.shadow(ctx, b.x + 3, b.y + R * 0.8, R * sc, R * 0.35);
          D.blob(ctx, b.x, b.y, R * 1.15 * sc, D.PCOL[i], { pat: D.PPAT[i], look: [cx, cy], lw: 3 });
        }
        // aiming UI
        const b = balls[turn];
        if (phase === 'aim' || phase === 'roll') {
          if (phase === 'aim' && !b.done) {
            const pulse = 1 + Math.sin(t * 6) * 0.1;
            D.circle(ctx, b.x, b.y, 26 * pulse, null, { stroke: D.PCOL[turn], lw: 5 });
          }
        }
        if (phase === 'aim' && aiming) {
          const q = input.p[turn].pointer, vx = anchor.x - q.x, vy = anchor.y - q.y, len = Math.hypot(vx, vy);
          if (len > 6) {
            const k = D.clamp(len / PULL, 0, 1), ux = vx / len, uy = vy / len, L = 40 + k * 190;
            ctx.setLineDash([4, 16]); D.line(ctx, b.x, b.y, b.x + ux * L, b.y + uy * L, 8, D.COL.ink); ctx.setLineDash([]);
            D.poly(ctx, [[b.x + ux * (L + 22), b.y + uy * (L + 22)], [b.x + ux * L - uy * 14, b.y + uy * L + ux * 14], [b.x + ux * L + uy * 14, b.y + uy * L - ux * 14]], k > 0.85 ? D.COL.red : D.COL.yellow, { lw: 3 });
            D.line(ctx, b.x, b.y, b.x - ux * Math.min(len, PULL) * 0.5, b.y - uy * Math.min(len, PULL) * 0.5, 10, D.PCOL[turn]);
            D.rect(ctx, b.x - 40, b.y + 34, 80, 12, D.COL.white, { r: 6, lw: 3 });
            D.rect(ctx, b.x - 38, b.y + 36, Math.max(4, 76 * k), 8, k > 0.85 ? D.COL.red : D.COL.green, { r: 4, lw: 0 });
          }
        }
        // HUD text (kept clear of the top corners)
        D.text(ctx, `Hull ${Math.min(hi + 1, NH)} av ${NH}  ·  Par ${hole.par}`, w / 2, 30, { size: 30 });
        if (phase === 'aim' || phase === 'roll') {
          D.blob(ctx, w / 2 - 150, 70, 15, D.PCOL[turn], { pat: D.PPAT[turn], look: [b.x, b.y], lw: 3 });
          D.text(ctx, `${names[turn]} sin tur`, w / 2 + 6, 70, { size: 28, color: D.PCOL[turn], stroke: D.COL.ink });
        }
        if (phase === 'aim' && !aiming && !b.done) D.text(ctx, 'Trykk, dra bakover og slipp', w / 2, 664 - 2, { size: 24, color: D.COL.grey });
        for (let i = 0; i < 2; i++) {
          const tot = res[i].reduce((x, y) => x + y, 0), cur = balls[i].n;
          const hist = res[i].length ? res[i].join(' · ') + ' · ' : '';
          if (phase !== 'end' || true) D.text(ctx, `${names[i]}: ${hist}${hi < NH ? cur : ''}${hi >= NH ? ` = ${tot}` : ''}`, i ? w - 300 : 300, 690, { size: 26, color: D.PCOL[i], stroke: D.COL.ink, sw: 5 });
        }
        if (phase === 'intro') D.sticker(ctx, `Hull ${hi + 1}`, w / 2, 340, D.COL.yellow, 66, -0.05);
        if (msgT > 0 && phase !== 'intro' && phase !== 'end') D.sticker(ctx, msg, w / 2, 250, D.COL.pink, 38, 0.04);
        if (phase === 'end') {
          const a = res[0].reduce((x, y) => x + y, 0), c = res[1].reduce((x, y) => x + y, 0);
          D.sticker(ctx, a === c ? `Uavgjort! ${a} slag` : `${names[a < c ? 0 : 1]} vant! ${Math.min(a, c)} mot ${Math.max(a, c)}`, w / 2, 340, a === c ? D.COL.pink : D.COL.green, 54);
        }
      },
    };
  },
};
