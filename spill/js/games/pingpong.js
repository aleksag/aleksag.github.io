import * as D from '../core/doodle.js';

// Bordtennis: side-view pong table. Drag your racket up/down; paddle motion adds spin that curves the ball.
export default {
  create(api) {
    const { w, h, input, sfx, rng, names } = api;
    const X0 = 70, X1 = w - 70, Y0 = 104, Y1 = h - 40, cx = w / 2, cy = (Y0 + Y1) / 2;
    const BR = 15, PH = 62, PW = 14, TO_WIN = 7, PX = [X0 + 46, X1 - 46];
    const pad = [{ y: cy, vy: 0 }, { y: cy, vy: 0 }];
    const ball = { x: cx, y: cy, vx: 0, vy: 0, spin: 0, rot: 0 };
    const score = [0, 0];
    let t = 0, pause = 0.9, server = api.firstPlayer, speed = 520, rally = 0, flash = 0, flashSide = 0;
    let finish = -2, finT = 0, trail = [];

    function serve() {
      ball.x = cx; ball.y = cy + rng.range(-120, 120); ball.spin = 0;
      const a = rng.range(-0.35, 0.35), dir = server === 0 ? 1 : -1;
      speed = 520; rally = 0;
      ball.vx = Math.cos(a) * speed * dir; ball.vy = Math.sin(a) * speed;
      pause = 0.9; trail = [];
    }
    serve();
    // ---- computer opponent (player 2): predicts the bounce, moves its pointer with limited speed ----
    const solo = !!api.solo, lvl = Math.max(0, Math.min(1, (api.level ?? 0.3) / 0.5));
    const cpu = { y: cy, tgt: cy, react: 0, err: 0, off: 0, seen: false };
    const reflectY = (y0) => { // fold y into the table (wall bounces)
      const lo = Y0 + BR, hi = Y1 - BR, span = hi - lo; let u = (y0 - lo) % (2 * span); if (u < 0) u += 2 * span;
      return lo + (u > span ? 2 * span - u : u);
    };
    function point(p) {
      score[p]++; flash = 1; flashSide = p; sfx('coin'); sfx('boing', { pitch: 0.8 });
      const sudden = t > 100;
      if (score[p] >= TO_WIN || (sudden && score[0] !== score[1])) { finish = p; sfx('win'); return; }
      server = 1 - p; serve();
    }

    return {
      ai(dt) {
        if (!solo || finish !== -2) return;
        const toward = ball.vx > 0 && pause <= 0;
        if (toward && !cpu.seen) { // ball just turned toward us: pick reaction delay, error and where on the racket to hit
          cpu.seen = true; cpu.react = 0.6 - 0.4 * lvl + rng() * 0.25;
          cpu.err = rng.range(-1, 1) * (30 + (1 - lvl) * 230); if (rng() < 0.1 + 0.5 * (1 - lvl)) cpu.err = rng.sign() * rng.range(110, 260); // sometimes badly misjudges
          cpu.wrong = cpu.wrongNext;
          const foe = pad[0].y; cpu.off = (foe > cy ? -1 : 1) * rng.range(0.25, 0.7) * PH * (lvl > 0.5 ? 1 : 0.3);
        }
        if (!toward) {
          if (cpu.seen || cpu.wrongNext === undefined) { cpu.seen = false; cpu.wrongNext = rng() < 0.5 + 0.45 * (1 - lvl) ** 0.8; cpu.wsign = rng.sign(); cpu.wmag = rng() * 60; } // low levels: wanders off to the wrong side before the ball even comes
          cpu.tgt = cpu.wrongNext ? cy + cpu.wsign * (170 + cpu.wmag) : cy + (ball.y - cy) * 0.15 * lvl;
        }
        else {
          cpu.react -= dt;
          if (cpu.react <= 0) {
            const tt = (PX[1] - PW - BR - ball.x) / ball.vx;
            cpu.tgt = reflectY(ball.y + ball.vy * Math.max(0, tt)) + cpu.err - cpu.off;
            if (cpu.wrong) cpu.tgt = cy + cpu.wsign * (170 + cpu.wmag);
          }
        }
        const maxStep = (300 + 450 * lvl) * dt, d = D.clamp(cpu.tgt, Y0 + PH, Y1 - PH) - cpu.y;
        cpu.y += Math.abs(d) > maxStep ? Math.sign(d) * maxStep : d;
        input.drive(1, { x: PX[1], y: cpu.y });
      },
      update(dt) {
        t += dt; flash = Math.max(0, flash - dt * 2);
        if (finish >= 0) { finT += dt; if (finT > 1) { const f = finish; finish = -3; api.roundOver(f); } return; }
        if (finish === -3) return;
        for (let i = 0; i < 2; i++) {
          const q = input.p[i].pointer, ty = D.clamp(q.y, Y0 + PH, Y1 - PH);
          let d = ty - pad[i].y; const step = 1700 * dt;
          if (Math.abs(d) > step) d = Math.sign(d) * step;
          pad[i].vy = d / dt; pad[i].y += d;
        }
        if (pause > 0) { pause -= dt; return; }
        // spin curves the ball (Magnus-like), then decays
        const sp = Math.hypot(ball.vx, ball.vy);
        ball.vy += ball.spin * Math.abs(ball.vx) * 0.0016 * dt * 60 * 0.6;
        ball.spin *= Math.exp(-0.35 * dt);
        ball.rot += ball.spin * dt * 0.02 + dt * 4 * Math.sign(ball.vx);
        ball.x += ball.vx * dt; ball.y += ball.vy * dt;
        trail.push([ball.x, ball.y]); if (trail.length > 8) trail.shift();
        // keep it from going too vertical
        const minVx = 240;
        if (Math.abs(ball.vx) < minVx) ball.vx = minVx * (ball.vx < 0 ? -1 : 1);
        if (ball.y < Y0 + BR) { ball.y = Y0 + BR; ball.vy = Math.abs(ball.vy); ball.spin *= -0.5; sfx('tick', { pitch: 1.3 }); }
        if (ball.y > Y1 - BR) { ball.y = Y1 - BR; ball.vy = -Math.abs(ball.vy); ball.spin *= -0.5; sfx('tick', { pitch: 1.3 }); }
        for (let i = 0; i < 2; i++) {
          const dirIn = i === 0 ? -1 : 1; // ball moves toward this paddle when vx has this sign
          if (Math.sign(ball.vx) !== dirIn) continue;
          if (Math.abs(ball.x - PX[i]) < PW + BR && Math.abs(ball.y - pad[i].y) < PH + BR * 0.6) {
            rally++; speed = Math.min(1150, 520 + rally * 42);
            const off = D.clamp((ball.y - pad[i].y) / (PH + BR), -1, 1);
            const ang = off * 0.75 + D.clamp(pad[i].vy / 2400, -0.35, 0.35);
            const dir = -dirIn;
            ball.vx = Math.cos(ang) * speed * dir; ball.vy = Math.sin(ang) * speed;
            ball.spin = D.clamp(pad[i].vy * 0.9, -900, 900) * dir;
            ball.x = PX[i] + dir * (PW + BR + 1);
            sfx('hit', { pitch: 0.8 + Math.min(1, speed / 1150) * 0.6 });
            if (Math.abs(pad[i].vy) > 700) sfx('whoosh', { vol: 0.5 });
          }
        }
        void sp;
        if (ball.x < X0 - BR * 2) point(1);
        else if (ball.x > X1 + BR * 2) point(0);
      },
      draw(ctx) {
        D.paper(ctx, w, h);
        // table
        D.rect(ctx, X0 - 12, Y0 - 12, X1 - X0 + 24, Y1 - Y0 + 24, '#2f9e7a', { r: 24, lw: 6 });
        D.rect(ctx, X0 + 10, Y0 + 10, X1 - X0 - 20, Y1 - Y0 - 20, '#58c9a0', { r: 14, lw: 3 });
        ctx.strokeStyle = D.COL.white; ctx.lineWidth = 6; ctx.strokeRect(X0 + 30, Y0 + 30, X1 - X0 - 60, Y1 - Y0 - 60);
        // net
        for (let y = Y0 + 4; y < Y1 - 6; y += 22) D.line(ctx, cx, y, cx, y + 12, 8, D.COL.white);
        D.line(ctx, cx, Y0 - 14, cx, Y0 + 6, 10, D.COL.ink); D.line(ctx, cx, Y1 - 6, cx, Y1 + 14, 10, D.COL.ink);
        D.text(ctx, String(score[0]), cx - 220, cy, { size: 190, color: 'rgba(255,255,255,.7)' });
        D.text(ctx, String(score[1]), cx + 220, cy, { size: 190, color: 'rgba(255,255,255,.7)' });
        // serve hint
        if (pause > 0 && finish < 0) D.text(ctx, `${names[server]} server`, cx, Y0 + 54, { size: 30, color: D.COL.white, stroke: D.COL.ink });
        // ball trail + ball
        trail.forEach(([x, y], i) => { ctx.globalAlpha = (i / trail.length) * 0.35; D.circle(ctx, x, y, BR * (0.4 + i / 16), D.COL.white, { lw: 0 }); });
        ctx.globalAlpha = 1;
        D.shadow(ctx, ball.x + 5, ball.y + BR * 0.9, BR, BR * 0.4);
        D.circle(ctx, ball.x, ball.y, BR, D.COL.white, { lw: 4 });
        D.line(ctx, ball.x + Math.cos(ball.rot) * BR * 0.8, ball.y + Math.sin(ball.rot) * BR * 0.8, ball.x - Math.cos(ball.rot) * BR * 0.8, ball.y - Math.sin(ball.rot) * BR * 0.8, 3, D.COL.red);
        // players: blob behind the table edge, holding a racket
        for (let i = 0; i < 2; i++) {
          const dir = i ? -1 : 1, px = PX[i], py = pad[i].y;
          const bx = i ? X1 + 6 : X0 - 6, by = py;
          D.blob(ctx, bx - dir * 18, by, 52, D.PCOL[i], { pat: D.PPAT[i], look: [ball.x, ball.y] });
          D.line(ctx, bx + dir * 20, by, px, py, 12, D.COL.brown);
          D.rect(ctx, px - PW, py - PH, PW * 2, PH * 2, D.COL.red, { r: PW, lw: 5 });
          D.rect(ctx, px - PW + 5, py - PH + 14, PW * 2 - 10, PH * 2 - 28, D.COL.pink, { r: 6, lw: 0 });
        }
        if (flash > 0.55) D.sticker(ctx, `${names[flashSide]} +1`, cx, cy - 150, D.COL.yellow, 56, -0.06);
      },
    };
  },
};
