import * as D from '../core/doodle.js';

// Duell-flipper: a sideways pinball table. Each player guards one end with a flipper pair.
export default {
  create(api) {
    const { w, h, input, rng } = api;
    let simming = false;
    const sfx = (...a) => { if (!simming) api.sfx(...a); };
    const X0 = 70, X1 = w - 70, Y0 = 96, Y1 = h - 30, cx = w / 2, cy = (Y0 + Y1) / 2;
    const HY = 125, FL = 135, FT = 14, BR = 15, REST = 0.55, ACT = -0.45, TO = 3;
    const fl = [{ a: REST }, { a: REST }];
    const bumpers = [
      { x: cx, y: cy, r: 46, f: 0 }, { x: cx, y: cy - 195, r: 36, f: 0 }, { x: cx, y: cy + 195, r: 36, f: 0 },
      { x: cx - 235, y: cy, r: 30, f: 0 }, { x: cx + 235, y: cy, r: 30, f: 0 },
    ];
    const ball = { x: cx, y: cy, vx: 0, vy: 0 };
    const score = [0, 0];
    let t = 0, pause = 1, stall = 0, drift = rng.sign(), serveDir = api.firstPlayer ? -1 : 1, fin = -1, finT = 0, over = false, flash = 0, fside = 0;
    const serve = () => {
      ball.x = cx; ball.y = cy + rng.range(-40, 40);
      const a = rng.range(-0.5, 0.5);
      ball.vx = Math.cos(a) * 380 * serveDir; ball.vy = Math.sin(a) * 380;
      serveDir = -serveDir; pause = 1; stall = 0; drift = rng.sign();
    };
    ball.vx = 0;
    const hinge = (i, k) => ({ x: i ? X1 : X0, y: cy + (k ? HY : -HY) });
    const tipOf = (i, k, a) => { const hg = hinge(i, k), sx = i ? -1 : 1; return { x: hg.x + sx * Math.cos(a) * FL, y: hg.y + (k ? -1 : 1) * Math.sin(a) * FL }; };

    function goal(scorer) {
      score[scorer]++; flash = 1; fside = scorer; sfx('coin'); sfx('win', { pitch: 1.3, vol: 0.5 });
      if (score[scorer] >= TO) { fin = scorer; finT = 0; ball.vx = ball.vy = 0; ball.x = scorer ? X0 - 80 : X1 + 80; return; }
      ball.x = cx; ball.y = cy; ball.vx = ball.vy = 0; pause = 1.3; serveNext = true;
    }
    let serveNext = false;

    function collideFlipper(i, k, oldA) {
      const a = fl[i].a, hg = hinge(i, k), sx = i ? -1 : 1, sy = k ? -1 : 1;
      const dx = sx * Math.cos(a), dy = sy * Math.sin(a);
      const rx = ball.x - hg.x, ry = ball.y - hg.y;
      const s = D.clamp(rx * dx + ry * dy, 0, FL);
      const px = hg.x + dx * s, py = hg.y + dy * s;
      let nx = ball.x - px, ny = ball.y - py, dist = Math.hypot(nx, ny);
      if (dist >= BR + FT / 2) return;
      if (dist < 0.001) { nx = 0; ny = -sy; dist = 1; }
      nx /= dist; ny /= dist;
      ball.x = px + nx * (BR + FT / 2); ball.y = py + ny * (BR + FT / 2);
      const om = (a - oldA) / (1 / 240);
      const vsx = s * om * (-sx * Math.sin(a)), vsy = s * om * (sy * Math.cos(a));
      const vn = (ball.vx - vsx) * nx + (ball.vy - vsy) * ny;
      if (vn < 0) {
        ball.vx -= 1.5 * vn * nx; ball.vy -= 1.5 * vn * ny;
        sfx('hit', { pitch: 0.8 + Math.min(0.6, Math.abs(om) / 30) });
      }
    }

    // ball physics for one step (flippers already moved from start[] to fl[].a); returns scorer or -1
    function integrate(dt, start) {
        const N = 4, sdt = dt / N;
        for (let n = 0; n < N; n++) {
          ball.x += ball.vx * sdt; ball.y += ball.vy * sdt;
          if (ball.y < Y0 + BR) { ball.y = Y0 + BR; ball.vy = Math.abs(ball.vy); }
          if (ball.y > Y1 - BR) { ball.y = Y1 - BR; ball.vy = -Math.abs(ball.vy); }
          const inGap = Math.abs(ball.y - cy) < HY;
          if (!inGap) {
            if (ball.x < X0 + BR) { ball.x = X0 + BR; ball.vx = Math.abs(ball.vx); }
            if (ball.x > X1 - BR) { ball.x = X1 - BR; ball.vx = -Math.abs(ball.vx); }
          }
          if (ball.x < X0 - BR) return 1;
          if (ball.x > X1 + BR) return 0;
          for (let i = 0; i < 2; i++) {
            const a1 = fl[i].a, a0 = start[i], aa = a0 + (a1 - a0) * ((n + 1) / N), prev = a0 + (a1 - a0) * (n / N);
            const save = fl[i].a; fl[i].a = aa;
            collideFlipper(i, 0, prev); collideFlipper(i, 1, prev);
            fl[i].a = save;
          }
          for (const b of bumpers) {
            const dx = ball.x - b.x, dy = ball.y - b.y, d = Math.hypot(dx, dy) || 1;
            if (d < b.r + BR) {
              const nx = dx / d, ny = dy / d;
              ball.x = b.x + nx * (b.r + BR); ball.y = b.y + ny * (b.r + BR);
              const vn = ball.vx * nx + ball.vy * ny;
              if (vn < 0) { ball.vx -= 2 * vn * nx; ball.vy -= 2 * vn * ny; }
              const sp = Math.hypot(ball.vx, ball.vy) || 1, ns = Math.max(sp, 600);
              ball.vx = ball.vx / sp * ns; ball.vy = ball.vy / sp * ns;
              b.f = 1; sfx('boing', { pitch: 0.8 + b.r / 80 });
            }
          }
        }
        let sp = Math.hypot(ball.vx, ball.vy);
        if (!Number.isFinite(sp)) { ball.vx = 300; ball.vy = 0; sp = 300; }
        if (sp > 1250) { ball.vx *= 1250 / sp; ball.vy *= 1250 / sp; }
        else if (sp < 330) { const k = sp < 1 ? 0 : 330 / sp; if (k) { ball.vx *= k; ball.vy *= k; } else { ball.vx = 330; } }
      return -1;
    }

    let aiT = 0, aiPlan = -1, aiPlanAt = 0;
    return {
      // Computer opponent (player 2, right end): tries a few flip timings in a look-ahead of the table physics.
      ai(dt) {
        if (fin !== -1 || pause > 0) { input.drive(1, { held: false }); return; }
        aiT -= dt;
        if (aiT > 0) return;
        const lvl = D.clamp(api.level / 0.5, 0, 1);
        aiT = 0.02 + (1 - lvl) * 0.3;
        if (ball.x < cx - 100 || (ball.vx < -300 && ball.x < X1 - 350)) { input.drive(1, { held: false }); return; }
        const sb = { x: ball.x, y: ball.y, vx: ball.vx, vy: ball.vy }, sa = [fl[0].a, fl[1].a], sf = bumpers.map((q) => q.f), sstall = stall;
        const h0 = input.p[0].held;
        const lag = 0; // decisions are re-made every step, so the lag washes out
        const HZ = 0.5 + 2.1 * lvl;
        let best = -1, bestSc = 1e9, worst = -1, worstSc = -1e9;
        simming = true;
        for (const [dly, dur] of [[-1, 0], [0, 0.12], [0, 0.25], [0, 0.5], [0.04, 0.2], [0.08, 0.2], [0.12, 0.2], [0.18, 0.2], [0.25, 0.25]]) {
          ball.x = sb.x; ball.y = sb.y; ball.vx = sb.vx; ball.vy = sb.vy; fl[0].a = sa[0]; fl[1].a = sa[1];
          let sc = 0;
          for (let tt = 0; tt < HZ; tt += 1 / 60) {
            const st = [fl[0].a, fl[1].a], hh = tt < lag ? input.p[1].held : dly >= 0 && tt >= dly + lag && tt < dly + lag + dur;
            fl[0].a += D.clamp((h0 ? ACT : REST) - fl[0].a, -14 / 60, 14 / 60);
            fl[1].a += D.clamp((hh ? ACT : REST) - fl[1].a, -14 / 60, 14 / 60);
            const g = integrate(1 / 60, st);
            if (g >= 0) { sc = g === 1 ? 1 + (HZ - tt) * 0.1 : -1 - (HZ - tt) * 0.1; break; }
          }
          if (sc === 0) sc = (X1 - ball.x) / (X1 - X0) * 0.4 - 0.2;
          sc = -sc - (dly < 0 ? 0.001 : 0) + (dly < 0 ? 0 : 0.002);
          if (sc < bestSc) { bestSc = sc; best = dly; }
          if (sc > worstSc) { worstSc = sc; worst = dly; }
        }
        simming = false;
        ball.x = sb.x; ball.y = sb.y; ball.vx = sb.vx; ball.vy = sb.vy; fl[0].a = sa[0]; fl[1].a = sa[1];
        bumpers.forEach((q, k) => { q.f = sf[k]; }); stall = sstall;
        if (rng.chance((1 - lvl) * 1.0)) best = worst;
        let hold = best >= 0 && best < 0.05;
        if (rng.chance(0.03 + (1 - lvl) * 0.3)) hold = false;
        if (rng.chance(Math.pow(1 - lvl, 2) * 1.0)) hold = true; // panic: flippers up (which opens the goal wider)
        input.drive(1, { held: hold });
      },
      update(dt) {
        t += dt; flash = Math.max(0, flash - dt * 1.5);
        bumpers.forEach((b) => { b.f = Math.max(0, b.f - dt * 4); });
        if (fin >= 0) { finT += dt; if (finT > 1 && !over) { over = true; api.roundOver(fin); } return; }
        if (t > 150) { over = true; api.roundOver(score[0] === score[1] ? -1 : score[0] > score[1] ? 0 : 1); fin = -2; return; }
        const start = [fl[0].a, fl[1].a];
        if (input.p[0].pressed) sfx('whoosh', { pitch: 1, vol: 0.4 });
        if (input.p[1].pressed) sfx('whoosh', { pitch: 1.2, vol: 0.4 });
        for (let i = 0; i < 2; i++) fl[i].a += D.clamp((input.p[i].held ? ACT : REST) - fl[i].a, -14 * dt, 14 * dt);
        if (pause > 0) {
          pause -= dt;
          if (pause <= 0 && serveNext) { serveNext = false; serve(); pause = 0; sfx('go', { vol: 0.5 }); }
          else if (pause <= 0 && ball.vx === 0 && ball.vy === 0) { serve(); pause = 0; }
          return;
        }
        stall += dt;
        if (stall > 20) ball.vx += drift * (stall - 20) * 40 * dt;
        const sc = integrate(dt, start);
        if (sc >= 0) goal(sc);
      },
      draw(ctx) {
        D.paper(ctx, w, h);
        D.rect(ctx, X0 - 18, Y0 - 18, X1 - X0 + 36, Y1 - Y0 + 36, '#ebe4ff', { r: 50, lw: 7 });
        // drains
        for (let i = 0; i < 2; i++) {
          const gx = i ? X1 : X0 - 30;
          D.rect(ctx, gx, cy - HY, 30, HY * 2, flash > 0 && fside !== i ? D.PCOL[fside] : '#bfb3e8', { r: 8, lw: 5 });
          D.text(ctx, 'MÅL', i ? X1 + 15 : X0 - 15, cy, { size: 18, rot: i ? 1.57 : -1.57, color: D.COL.ink });
        }
        D.text(ctx, String(score[0]), cx - 130, cy - 100, { size: 150, color: 'rgba(255,178,56,.55)' });
        D.text(ctx, String(score[1]), cx + 130, cy + 100, { size: 150, color: 'rgba(142,108,255,.55)' });
        const cols = [D.COL.pink, D.COL.teal, D.COL.teal, D.COL.green, D.COL.green];
        bumpers.forEach((b, k) => {
          D.circle(ctx, b.x, b.y, b.r * (1 + b.f * 0.18), cols[k], { lw: 5 });
          D.eyes(ctx, b.x, b.y, b.r * (1 + b.f * 0.18), ball.x, ball.y);
        });
        for (let i = 0; i < 2; i++) for (let k = 0; k < 2; k++) {
          const hg = hinge(i, k), tp = tipOf(i, k, fl[i].a);
          D.line(ctx, hg.x, hg.y, tp.x, tp.y, FT + 10, D.COL.ink);
          D.line(ctx, hg.x, hg.y, tp.x, tp.y, FT + 1, D.PCOL[i]);
          D.circle(ctx, hg.x, hg.y, 14, D.COL.white, { lw: 4 });
        }
        D.shadow(ctx, ball.x + 4, ball.y + 12, BR, BR * 0.4);
        D.blob(ctx, ball.x, ball.y, BR, D.COL.white, { look: [ball.x + ball.vx, ball.y + ball.vy], lw: 4 });
        if (flash > 0.6) D.sticker(ctx, 'MÅL!', cx, cy, D.COL.yellow, 80, -0.06);
      },
    };
  },
};
