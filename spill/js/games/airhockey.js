import * as D from '../core/doodle.js';

export default {
  create(api) {
    const { w, h, input, sfx, rng } = api;
    const X0 = 60, X1 = w - 60, Y0 = 96, Y1 = h - 30, cx = w / 2, cy = (Y0 + Y1) / 2;
    const GOAL = 105; // half gap
    const RM = 46, RP = 30, TO_WIN = 3;
    const m = [{ x: X0 + 160, y: cy, vx: 0, vy: 0 }, { x: X1 - 160, y: cy, vx: 0, vy: 0 }];
    const puck = { x: cx, y: cy, vx: 0, vy: 0 };
    const score = [0, 0];
    let t = 0, pause = 0.6, idle = 0, flash = 0, flashSide = 0, done = false;
    const serve = (towards) => { puck.x = cx; puck.y = cy; puck.vx = puck.vy = 0; pause = 0.9; idle = 0; m[0].x = X0 + 160; m[1].x = X1 - 160; m[0].y = m[1].y = cy; void towards; };

    function clampMallet(i, x, y) {
      const lo = i === 0 ? X0 + RM : cx + RM, hi = i === 0 ? cx - RM : X1 - RM;
      return [D.clamp(x, lo, hi), D.clamp(y, Y0 + RM, Y1 - RM)];
    }
    function goal(scorer) {
      score[scorer]++; flash = 1; flashSide = scorer; sfx('coin'); sfx('boing', { pitch: 0.8 });
      if (score[scorer] >= TO_WIN || (t > 75 && score[0] !== score[1])) { done = true; setTimeout(() => {}, 0); finish = scorer; }
      else serve(1 - scorer);
    }
    let finish = -2, finT = 0;
    // ---- computer opponent (player 2): defends on a line near its goal, strikes toward the other goal ----
    const solo = !!api.solo, lvl = Math.max(0, Math.min(1, (api.level ?? 0.3) / 0.5));
    const cpu = { aimErr: 0, x: m[1].x, y: m[1].y, react: 0, err: 0, mode: 'def' };
    const foldY = (y0) => { const lo = Y0 + RP, hi = Y1 - RP, span = hi - lo; let u = (y0 - lo) % (2 * span); if (u < 0) u += 2 * span; return lo + (u > span ? 2 * span - u : u); };

    return {
      ai(dt) {
        if (!solo || done || finish !== -2) return;
        const sp = Math.hypot(puck.vx, puck.vy), defX = X1 - 120;
        let tx, ty;
        cpu.react -= dt;
        const myHalf = puck.x > cx - 30;
        if (pause > 0) { tx = X1 - 160; ty = cy; }
        else if (myHalf && sp < 150 + 250 * lvl && puck.x < X1 - 90) {
          // strike: line up behind the puck (relative to the enemy goal) then drive through it
          const gx = X0 - 20, gy = cy + D.clamp((cy - puck.y) * 0.4, -60, 60) + cpu.aimErr;
          let ux = gx - puck.x, uy = gy - puck.y; const ul = Math.hypot(ux, uy) || 1; ux /= ul; uy /= ul;
          const bx = puck.x - ux * (RM + RP + 22), by = puck.y - uy * (RM + RP + 22);
          const near = Math.hypot(cpu.x - bx, cpu.y - by) < 34 || cpu.mode === 'hit';
          if (near && Math.hypot(cpu.x - puck.x, cpu.y - puck.y) > RM + RP - 4) { cpu.mode = 'hit'; tx = puck.x + ux * 40; ty = puck.y + uy * 40; }
          else { if (cpu.mode === 'hit' && Math.hypot(cpu.x - puck.x, cpu.y - puck.y) < RM + RP + 6) { tx = puck.x + ux * 40; ty = puck.y + uy * 40; } else { cpu.mode = 'def'; tx = Math.max(bx, cx + RM); ty = by; } }
        } else {
          cpu.mode = 'def';
          if (puck.vx > 60 && cpu.react <= 0) { const tt = (defX - puck.x) / puck.vx; ty = foldY(puck.y + puck.vy * tt) + cpu.err; }
          else ty = cy + (puck.y - cy) * 0.55;
          if (puck.vx <= 60) cpu.react = 0.32 - 0.28 * lvl + rng() * 0.06;
          if (puck.vx > 60 && cpu.react > 0) ty = cy + (puck.y - cy) * 0.55;
          if (puck.vx <= 60) { cpu.err = rng.range(-1, 1) * (30 + (1 - lvl) * 160); cpu.wrong = rng() < 0.65 + 0.3 * (1 - lvl); cpu.aimErr = rng.range(-1, 1) * (260 + (1 - lvl) * 350); cpu.ws = rng.sign() * rng.range(130, 230); }
          if (cpu.wrong) ty = cy + cpu.ws;
          tx = defX;
        }
        const maxStep = (300 + 700 * lvl) * dt, dx = tx - cpu.x, dy = ty - cpu.y, d = Math.hypot(dx, dy);
        if (d > maxStep) { cpu.x += (dx / d) * maxStep; cpu.y += (dy / d) * maxStep; } else { cpu.x = tx; cpu.y = ty; }
        input.drive(1, { x: cpu.x, y: cpu.y });
      },
      update(dt) {
        t += dt; flash = Math.max(0, flash - dt * 2);
        if (finish >= 0) { finT += dt; if (finT > 0.8) { const f = finish; finish = -3; api.roundOver(f); } return; }
        if (done) return;
        // mallets follow pointers (speed limited so a flick can't teleport)
        for (let i = 0; i < 2; i++) {
          const q = input.p[i].pointer, [tx, ty] = clampMallet(i, q.x, q.y), k = m[i];
          let dx = tx - k.x, dy = ty - k.y; const d = Math.hypot(dx, dy), step = 1900 * dt;
          if (d > step) { dx = (dx / d) * step; dy = (dy / d) * step; }
          k.vx = dx / dt; k.vy = dy / dt; k.x += dx; k.y += dy;
        }
        if (pause > 0) { pause -= dt; return; }
        // puck
        const sp0 = Math.hypot(puck.vx, puck.vy);
        puck.x += puck.vx * dt; puck.y += puck.vy * dt;
        puck.vx *= Math.exp(-0.25 * dt); puck.vy *= Math.exp(-0.25 * dt);
        if (sp0 < 25) { idle += dt; if (idle > 2.5) { puck.vx = rng.sign() * 260; puck.vy = rng.range(-160, 160); idle = 0; sfx('blip'); } } else idle = 0;
        if (puck.y < Y0 + RP) { puck.y = Y0 + RP; puck.vy = Math.abs(puck.vy); sfx('tick'); }
        if (puck.y > Y1 - RP) { puck.y = Y1 - RP; puck.vy = -Math.abs(puck.vy); sfx('tick'); }
        const inGap = Math.abs(puck.y - cy) < GOAL;
        if (puck.x < X0 + RP && !inGap) { puck.x = X0 + RP; puck.vx = Math.abs(puck.vx); sfx('tick'); }
        if (puck.x > X1 - RP && !inGap) { puck.x = X1 - RP; puck.vx = -Math.abs(puck.vx); sfx('tick'); }
        if (puck.x < X0 - RP) return goal(1);
        if (puck.x > X1 + RP) return goal(0);
        for (const k of m) {
          const dx = puck.x - k.x, dy = puck.y - k.y, d = Math.hypot(dx, dy) || 1;
          if (d < RM + RP) {
            const nx = dx / d, ny = dy / d;
            puck.x = k.x + nx * (RM + RP); puck.y = k.y + ny * (RM + RP);
            const rv = (puck.vx - k.vx) * nx + (puck.vy - k.vy) * ny;
            if (rv < 0) { puck.vx -= 1.9 * rv * nx; puck.vy -= 1.9 * rv * ny; sfx('hit', { pitch: 0.8 + Math.min(1, Math.hypot(k.vx, k.vy) / 1500) * 0.6 }); }
          }
        }
        const sp = Math.hypot(puck.vx, puck.vy);
        if (sp > 1700) { puck.vx *= 1700 / sp; puck.vy *= 1700 / sp; }
      },
      draw(ctx) {
        D.paper(ctx, w, h);
        D.rect(ctx, X0 - 14, Y0 - 14, X1 - X0 + 28, Y1 - Y0 + 28, '#dff1ff', { r: 40, lw: 6 });
        // goals
        for (const s of [0, 1]) {
          const gx = s ? X1 + 2 : X0 - 34;
          D.rect(ctx, gx, cy - GOAL, 32, GOAL * 2, flash > 0 && flashSide !== s ? D.PCOL[flashSide] : '#8aa4bd', { r: 8, lw: 5 });
        }
        ctx.strokeStyle = '#9ec6e6'; ctx.lineWidth = 6; ctx.setLineDash([16, 14]);
        ctx.beginPath(); ctx.moveTo(cx, Y0); ctx.lineTo(cx, Y1); ctx.stroke(); ctx.setLineDash([]);
        D.circle(ctx, cx, cy, 90, null, { lw: 5, stroke: '#9ec6e6' });
        D.text(ctx, String(score[0]), cx - 200, cy, { size: 170, color: 'rgba(255,178,56,.55)' });
        D.text(ctx, String(score[1]), cx + 200, cy, { size: 170, color: 'rgba(142,108,255,.55)' });
        // puck is a cookie with eyes
        const near = Math.hypot(puck.x - m[0].x, puck.y - m[0].y) < Math.hypot(puck.x - m[1].x, puck.y - m[1].y) ? m[0] : m[1];
        D.shadow(ctx, puck.x + 4, puck.y + RP * 0.9, RP, RP * 0.4);
        D.blob(ctx, puck.x, puck.y, RP, D.COL.pink, { look: [near.x, near.y], lw: 4 });
        m.forEach((k, i) => {
          D.shadow(ctx, k.x + 5, k.y + RM * 0.9, RM, RM * 0.35);
          D.blob(ctx, k.x, k.y, RM, D.PCOL[i], { pat: D.PPAT[i], look: [puck.x, puck.y], noEyes: false });
        });
        if (flash > 0.6) D.sticker(ctx, 'MÅL!', cx, cy - 4, D.COL.yellow, 80, -0.06);
      },
    };
  },
};
