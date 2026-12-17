import * as D from '../core/doodle.js';

// Kanonbåter: pong at sea with several cannonballs at once. Drag your boat up/down; don't let balls past.
export default {
  create(api) {
    const { w, h, input, sfx, rng, names } = api;
    const X0 = 40, X1 = w - 40, Y0 = 92, Y1 = h - 24, cy = (Y0 + Y1) / 2, TO_WIN = 5;
    const BR = 17, BH = 76, BW = 26, BX = [X0 + 64, X1 - 64];
    const boat = [{ y: cy, vy: 0, hurt: 0 }, { y: cy, vy: 0, hurt: 0 }];
    const score = [0, 0];
    const balls = [];
    let t = 0, nextAdd = 7, flash = 0, flashSide = 0, finish = -2, finT = 0, bonkT = 0;
    const splashes = [];

    function launch(b, delay) {
      b.x = w / 2; b.y = cy + rng.range(-150, 150); b.wait = delay;
      const a = rng.range(-0.5, 0.5), sp = rng.range(330, 400), dir = rng.sign();
      b.vx = Math.cos(a) * sp * dir; b.vy = Math.sin(a) * sp;
    }
    for (let i = 0; i < 2; i++) { const b = { x: 0, y: 0, vx: 0, vy: 0, wait: 0, spin: 0 }; launch(b, 0.9 + i * 0.7); balls.push(b); }

    function goal(scorer, b) {
      score[scorer]++; flash = 1; flashSide = scorer; boat[1 - scorer].hurt = 1;
      sfx('explode', { pitch: 1.1 }); sfx('coin');
      splashes.push({ x: scorer ? X0 + 20 : X1 - 20, y: b.y, t: 0 });
      launch(b, 1.0);
      if (score[scorer] >= TO_WIN || (t > 100 && score[0] !== score[1])) finish = scorer;
    }

    // ---- computer opponent (player 2): intercept the most urgent incoming ball ----
    const solo = !!api.solo, lvl = Math.max(0, Math.min(1, (api.level ?? 0.3) / 0.5));
    const cpu = { y: cy, tgt: cy, react: 0, err: 0, off: 0, ball: null };
    const reflectY = (y0) => {
      const lo = Y0 + BR, hi = Y1 - BR, span = hi - lo; let u = (y0 - lo) % (2 * span); if (u < 0) u += 2 * span;
      return lo + (u > span ? 2 * span - u : u);
    };
    return {
      ai(dt) {
        if (!solo || finish !== -2) return;
        let tb = null, tmin = 1e9;
        for (const b of balls) {
          if (b.wait > 0 || b.vx <= 0) continue;
          const tt = (BX[1] - BW - BR - b.x) / b.vx;
          if (tt >= 0 && tt < tmin) { tmin = tt; tb = b; }
        }
        if (tb !== cpu.ball) { // new target ball: reaction delay + aiming error
          cpu.ball = tb; cpu.react = 0.55 - 0.35 * lvl + rng() * 0.25; cpu.err = rng.range(-1, 1) * (20 + (1 - lvl) * 150); if (rng() < 0.1 + 0.45 * (1 - lvl)) cpu.err = rng.sign() * rng.range(100, 220);
          cpu.wsign = rng.sign(); cpu.wmag = rng() * 80; cpu.wrong = rng() < 0.12 + 0.35 * (1 - lvl); cpu.off = rng.range(-0.6, 0.6) * BH * (lvl > 0.5 ? 1 : 0.3);
        }
        if (!tb) cpu.tgt = cy;
        else {
          cpu.react -= dt;
          if (cpu.react <= 0) { cpu.tgt = reflectY(tb.y + tb.vy * tmin) + cpu.err - cpu.off; if (cpu.wrong) cpu.tgt += cpu.wsign * (BH + BR + 30 + cpu.wmag); }
        }
        const maxStep = (300 + 600 * lvl) * dt, d = D.clamp(cpu.tgt, Y0 + BH, Y1 - BH) - cpu.y;
        cpu.y += Math.abs(d) > maxStep ? Math.sign(d) * maxStep : d;
        input.drive(1, { x: BX[1], y: cpu.y });
      },
      update(dt) {
        t += dt; flash = Math.max(0, flash - dt * 2); bonkT = Math.max(0, bonkT - dt);
        for (const s of splashes) s.t += dt;
        while (splashes.length && splashes[0].t > 1) splashes.shift();
        if (finish >= 0) { finT += dt; if (finT > 1) { const f = finish; finish = -3; api.roundOver(f); } return; }
        if (finish === -3) return;
        for (let i = 0; i < 2; i++) {
          const q = input.p[i].pointer, ty = D.clamp(q.y, Y0 + BH, Y1 - BH);
          let d = ty - boat[i].y; const step = 1400 * dt;
          if (Math.abs(d) > step) d = Math.sign(d) * step;
          boat[i].vy = d / dt; boat[i].y += d; boat[i].hurt = Math.max(0, boat[i].hurt - dt * 1.5);
        }
        if (t > nextAdd && balls.length < 4) { const b = { x: 0, y: 0, vx: 0, vy: 0, wait: 0 }; launch(b, 0.8); balls.push(b); nextAdd += 9; sfx('whoosh'); }
        for (const b of balls) {
          if (b.wait > 0) { b.wait -= dt; continue; }
          b.x += b.vx * dt; b.y += b.vy * dt;
          if (Math.abs(b.vx) < 220) b.vx = 220 * (b.vx < 0 ? -1 : 1);
          const spd = Math.hypot(b.vx, b.vy);
          if (spd > 1000) { b.vx *= 1000 / spd; b.vy *= 1000 / spd; }
          if (b.y < Y0 + BR) { b.y = Y0 + BR; b.vy = Math.abs(b.vy); sfx('splash', { vol: 0.5 }); splashes.push({ x: b.x, y: b.y, t: 0.5 }); }
          if (b.y > Y1 - BR) { b.y = Y1 - BR; b.vy = -Math.abs(b.vy); sfx('splash', { vol: 0.5 }); splashes.push({ x: b.x, y: b.y, t: 0.5 }); }
          for (let i = 0; i < 2; i++) {
            const dirIn = i === 0 ? -1 : 1;
            if (Math.sign(b.vx) !== dirIn) continue;
            if (Math.abs(b.x - BX[i]) < BW + BR && Math.abs(b.y - boat[i].y) < BH + BR * 0.5) {
              const off = D.clamp((b.y - boat[i].y) / (BH + BR), -1, 1);
              const sp = Math.min(900, Math.max(360, spd * 1.04 + 12));
              const ang = off * 0.8 + D.clamp(boat[i].vy / 3000, -0.3, 0.3);
              b.vx = Math.cos(ang) * sp * -dirIn; b.vy = Math.sin(ang) * sp;
              b.x = BX[i] - dirIn * (BW + BR + 1);
              sfx('bonk'); bonkT = 0.15;
            }
          }
          if (b.x < X0 - BR) { goal(1, b); if (finish >= 0) return; }
          else if (b.x > X1 + BR) { goal(0, b); if (finish >= 0) return; }
        }
      },
      draw(ctx) {
        D.paper(ctx, w, h);
        // sea
        D.rect(ctx, X0 - 10, Y0 - 10, X1 - X0 + 20, Y1 - Y0 + 20, '#9fd8ff', { r: 28, lw: 6 });
        ctx.save(); ctx.beginPath(); ctx.rect(X0, Y0, X1 - X0, Y1 - Y0); ctx.clip();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5; ctx.lineCap = 'round';
        for (let r = 0; r < 9; r++) {
          const y = Y0 + 40 + r * 70;
          ctx.beginPath();
          for (let x = X0; x <= X1; x += 20) { const yy = y + Math.sin(x / 40 + t * 1.8 + r * 1.7) * 8; x === X0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
          ctx.globalAlpha = 0.6; ctx.stroke(); ctx.globalAlpha = 1;
        }
        // harbour beaches
        D.rect(ctx, X0 - 20, Y0, 70, Y1 - Y0, '#f6e2b3', { r: 0, lw: 0 });
        D.rect(ctx, X1 - 50, Y0, 70, Y1 - Y0, '#f6e2b3', { r: 0, lw: 0 });
        ctx.restore();
        D.text(ctx, String(score[0]), w / 2 - 190, cy, { size: 180, color: 'rgba(255,255,255,.7)' });
        D.text(ctx, String(score[1]), w / 2 + 190, cy, { size: 180, color: 'rgba(255,255,255,.7)' });
        for (const s of splashes) {
          const k = s.t; ctx.globalAlpha = Math.max(0, 1 - k);
          for (let i = 0; i < 5; i++) D.circle(ctx, s.x + (i - 2) * 12 * (0.5 + k), s.y - Math.sin(k * 3 + i) * 18 * k, 6, '#ffffff', { lw: 3 });
          ctx.globalAlpha = 1;
        }
        // boats (top-down), pointing toward the middle
        for (let i = 0; i < 2; i++) {
          const dir = i ? -1 : 1, bx = BX[i], by = boat[i].y, shake = boat[i].hurt > 0 ? Math.sin(t * 50) * 5 * boat[i].hurt : 0;
          const x = bx + shake;
          D.shadow(ctx, x + 6, by + BH, 36, 12);
          D.poly(ctx, [[x - dir * BW, by - BH], [x + dir * BW * 0.4, by - BH * 0.8], [x + dir * BW * 1.3, by], [x + dir * BW * 0.4, by + BH * 0.8], [x - dir * BW, by + BH]], D.COL.brown, { lw: 5 });
          D.rect(ctx, x - BW * 0.6, by - BH * 0.65, BW * 1.2, BH * 1.3, '#e3b786', { r: 10, lw: 3 });
          D.rect(ctx, dir > 0 ? x + BW * 0.4 - 6 : x - BW * 0.4 - 34, by - 7, 40, 14, D.COL.ink, { r: 6, lw: 0 });
          D.blob(ctx, x - dir * 4, by, 30, D.PCOL[i], { pat: D.PPAT[i], look: [balls[0].x, balls[0].y] });
          if (boat[i].hurt > 0.3) D.text(ctx, 'Au!', x - dir * 10, by - BH - 22, { size: 30, color: D.COL.red, stroke: D.COL.white });
        }
        for (const b of balls) {
          if (b.wait > 0 && Math.floor(t * 8) % 2) continue;
          D.shadow(ctx, b.x + 5, b.y + BR * 0.9, BR, BR * 0.4);
          D.blob(ctx, b.x, b.y, BR, '#4a4660', { look: [b.x + b.vx, b.y + b.vy], lw: 4 });
        }
        if (flash > 0.55) D.sticker(ctx, 'BANG!', w / 2, cy - 170, D.COL.yellow, 56, -0.06);
        D.text(ctx, 'Først til 5', w / 2, 44, { size: 26, color: D.COL.grey });
        void names;
      },
    };
  },
};
