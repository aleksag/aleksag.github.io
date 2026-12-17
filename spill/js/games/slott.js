import * as D from '../core/doodle.js';

// Slottskrig: simultaneous cabbage artillery. Hold = charge, release = lob. Angle sweeps, wind is seeded.
export default {
  create(api) {
    const { w, h, input, sfx, rng } = api;
    const G = 720, MAXHP = 3, RELOAD = 1.0, LIMIT = 70;
    const wind = rng.chance(0.15) ? 0 : rng.range(-150, 150);
    const gy = (x) => 610 - Math.exp(-(((x - 640) / 150) ** 2)) * 140 - Math.exp(-(((x - 140) / 120) ** 2)) * 70 - Math.exp(-(((x - 1140) / 120) ** 2)) * 70;
    const CX = [140, 1140];
    const ph = [rng.range(0, 6), rng.range(0, 6)];
    const P = [0, 1].map(() => ({ hp: MAXHP, charge: 0, dir: 1, holding: false, cool: 0.5, shake: 0 }));
    const balls = [], parts = [];
    let t = 0, done = false, endT = 0, winner = -2, msg = '';
    const angAt = (i, tt) => D.lerp(28, 68, 0.5 + 0.5 * Math.sin(tt * 1.5 + ph[i])) * Math.PI / 180;
    const ang = (i) => angAt(i, t);
    const muzzle = (i) => [CX[i] + (i ? -50 : 50), gy(CX[i]) - 140];
    const burst = (x, y, col, n = 12) => { for (let k = 0; k < n; k++) parts.push({ x, y, vx: rng.range(-260, 260), vy: rng.range(-380, 40), life: rng.range(0.4, 0.9), col }); };
    function finish(wn) { if (done) return; done = true; winner = wn; msg = wn < 0 ? 'Uavgjort!' : ''; }

    // computer opponent (player 2): predicts its own trajectory, releases when the landing point is near the target
    const predict = (i, a, charge) => {
      const v = 330 + 650 * charge, [mx, my] = muzzle(i), e = 1 - i, cx = CX[e], top = gy(cx) - 150;
      let x = mx, y = my, vx = Math.cos(a) * v * (i ? -1 : 1), vy = -Math.sin(a) * v;
      for (let s = 0; s < 400; s++) {
        vx += wind / 60; vy += G / 60; x += vx / 60; y += vy / 60;
        if (Math.abs(x - cx) < 62 && y > top && y < gy(cx) + 5) return x;
        if (y > gy(x) - 8) return x;
      }
      return x;
    };
    let aiRash = 99, aiWait = 0.6, aiErr = null, aiHold = 0, aiSent = -9;
    const lvl = Math.min(1, (api.level ?? 0.2) / 0.5);
    return {
      ai(dt) {
        if (done) return;
        const p = P[1];
        if (!p.holding) {
          aiHold = 0;
          if (p.cool > 0) { aiWait = 0.2 + (1 - lvl) * 2.4 + rng.range(0, 0.3); aiErr = null; return; }
          aiWait -= dt; if (aiWait > 0) return;
          aiErr = rng.range(-1, 1) * (40 + (1 - lvl) ** 0.7 * 650); aiRash = rng.chance((1 - lvl) * 0.5) ? rng.range(0.2, 1.4) : 99;
          if (t - aiSent > 1.0) { aiSent = t; input.drive(1, { held: true }); }
          return;
        }
        aiHold += dt;
        let fc = p.charge, fd = p.dir; const lg = (input.cpuLag || 0) * lvl;
        for (let q = 0; q < Math.round(lg * 60); q++) { fc += fd / 60; if (fc >= 1) { fc = 1; fd = -1; } else if (fc <= 0) { fc = 0; fd = 1; } }
        const land = predict(1, angAt(1, t + lg), fc), want = CX[0] + (aiErr || 0) + (aiHold > 1.2 ? 0 : 0);
        const tol = 20 + aiHold * 14 + (1 - lvl) * 30;
        if (t - aiSent > 0.9 && (Math.abs(land - want) < tol || aiHold > 2.4 || aiHold > aiRash)) { aiSent = t; input.drive(1, { held: false }); }
      },
      update(dt) {
        t += dt;
        if (done) { endT += dt; if (endT > 1.3 && winner > -2) { const wi = winner; winner = -2; api.roundOver(wi); } }
        for (let i = 0; i < 2 && !done; i++) {
          const p = P[i], inp = input.p[i];
          p.cool = Math.max(0, p.cool - dt); p.shake = Math.max(0, p.shake - dt * 3);
          if (inp.pressed && p.cool <= 0 && !p.holding) { p.holding = true; p.charge = 0; p.dir = 1; sfx('tick'); }
          if (p.holding) {
            p.charge += p.dir * dt / 1.0;
            if (p.charge >= 1) { p.charge = 1; p.dir = -1; } else if (p.charge <= 0) { p.charge = 0; p.dir = 1; }
            if (!inp.held || inp.released) {
              p.holding = false; p.cool = RELOAD;
              const a = ang(i), v = 330 + 650 * p.charge, [mx, my] = muzzle(i);
              balls.push({ x: mx, y: my, vx: Math.cos(a) * v * (i ? -1 : 1), vy: -Math.sin(a) * v, o: i, r: 0 });
              sfx('whoosh', { pitch: 0.7 + p.charge * 0.6 }); sfx('boing');
            }
          }
        }
        for (let k = balls.length - 1; k >= 0; k--) {
          const b = balls[k];
          b.vx += wind * dt; b.vy += G * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.r += dt * 6;
          const e = 1 - b.o, cx = CX[e], top = gy(cx) - 150;
          if (!done && Math.abs(b.x - cx) < 62 && b.y > top && b.y < gy(cx) + 5) {
            P[e].hp--; P[e].shake = 1; burst(b.x, b.y, D.COL.green, 16); burst(b.x, b.y, D.COL.grey, 8);
            sfx('explode'); sfx('hit', { pitch: 0.7 }); balls.splice(k, 1);
            if (P[e].hp <= 0) { sfx('win'); finish(b.o); }
            continue;
          }
          if (b.y > gy(b.x) - 8 || b.x < -80 || b.x > w + 80 || b.y > h + 50) {
            if (b.y < h) { burst(b.x, gy(b.x) - 8, D.COL.green, 7); sfx('splash', { vol: 0.6, pitch: 1.3 }); }
            balls.splice(k, 1);
          }
        }
        for (let k = parts.length - 1; k >= 0; k--) { const q = parts[k]; q.life -= dt; q.vy += 800 * dt; q.x += q.vx * dt; q.y += q.vy * dt; if (q.life <= 0) parts.splice(k, 1); }
        if (!done && t > LIMIT) {
          if (P[0].hp !== P[1].hp) finish(P[0].hp > P[1].hp ? 0 : 1); else finish(-1);
          sfx('draw');
        }
      },
      draw(ctx) {
        D.paper(ctx, w, h);
        // hills
        ctx.beginPath(); ctx.moveTo(0, h);
        for (let x = 0; x <= w; x += 16) ctx.lineTo(x, gy(x));
        ctx.lineTo(w, h); ctx.closePath();
        ctx.fillStyle = '#bfe8b0'; ctx.fill(); ctx.strokeStyle = D.COL.ink; ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
        // clouds + wind
        D.circle(ctx, 300 + Math.sin(t * 0.3) * 20, 150, 36, D.COL.white, { lw: 3 });
        D.circle(ctx, 340 + Math.sin(t * 0.3) * 20, 160, 28, D.COL.white, { lw: 3 });
        D.circle(ctx, 980 - Math.sin(t * 0.3) * 20, 170, 34, D.COL.white, { lw: 3 });
        const wl = Math.abs(wind) / 150;
        D.text(ctx, 'Vind', w / 2, 82, { size: 26 });
        if (wl < 0.05) D.text(ctx, 'stille', w / 2, 116, { size: 28 });
        else {
          const dir = Math.sign(wind), L = 30 + wl * 100;
          D.line(ctx, w / 2 - dir * L / 2, 116, w / 2 + dir * L / 2, 116, 8, D.COL.blue);
          D.line(ctx, w / 2 + dir * L / 2, 116, w / 2 + dir * (L / 2 - 16), 104, 8, D.COL.blue);
          D.line(ctx, w / 2 + dir * L / 2, 116, w / 2 + dir * (L / 2 - 16), 128, 8, D.COL.blue);
        }
        // castles
        for (let i = 0; i < 2; i++) {
          const p = P[i], cx = CX[i], by = gy(cx), sh = Math.sin(t * 60) * p.shake * 6, dmg = MAXHP - p.hp;
          const fall = p.hp <= 0 ? Math.min(1, endT) * 50 : 0;
          ctx.save(); ctx.translate(sh, fall);
          D.rect(ctx, cx - 55, by - 110, 110, 120, D.PCOL[i], { r: 6, lw: 5, pat: D.PPAT[i] });
          for (const s of [-1, 0, 1]) D.rect(ctx, cx + s * 36 - 14, by - 134, 28, 26, D.PCOL[i], { r: 4, lw: 4 });
          D.rect(ctx, cx - 18, by - 52, 36, 62, '#6b4a2b', { r: 14, lw: 4 });
          // flag
          D.line(ctx, cx, by - 134, cx, by - 186, 5);
          D.poly(ctx, [[cx, by - 186], [cx + (i ? -44 : 44), by - 170], [cx, by - 154]], D.COL.red, { lw: 4 });
          // cabbage thrower blob
          const [mx, my] = muzzle(i);
          const sq = P[i].holding ? 1 - P[i].charge * 0.18 : 1;
          D.blob(ctx, mx, my - 8, 28, D.COL.white, { look: [i ? 0 : w, by - 300], sy: sq, sx: 2 - sq, lw: 4 });
          for (let k = 0; k < dmg; k++) { D.line(ctx, cx - 40 + k * 30, by - 90, cx - 20 + k * 30, by - 40, 4); D.line(ctx, cx - 20 + k * 30, by - 40, cx - 36 + k * 30, by - 10, 4); }
          ctx.restore();
          // hearts
          for (let k = 0; k < MAXHP; k++) D.circle(ctx, cx - 30 + k * 30, by + 50, 11, k < p.hp ? D.COL.red : D.COL.grey, { lw: 3 });
          // aim + power
          if (!done) {
            const a = ang(i), dx = Math.cos(a) * (i ? -1 : 1), dy = -Math.sin(a);
            ctx.setLineDash([10, 12]);
            D.line(ctx, mx, my, mx + dx * 90, my + dy * 90, 4, 'rgba(43,37,64,.55)');
            ctx.setLineDash([]);
            D.circle(ctx, mx + dx * 90, my + dy * 90, 7, D.COL.ink, { lw: 0 });
          }
          const bx = i ? 960 : 60, bw = 260;
          D.rect(ctx, bx, 668, bw, 26, D.COL.white, { r: 12, lw: 4 });
          if (p.holding || p.charge > 0) D.rect(ctx, bx + 3, 671, Math.max(8, (bw - 6) * p.charge), 20, p.charge > 0.8 ? D.COL.red : D.COL.green, { r: 9, lw: 0 });
          if (p.cool > 0) D.text(ctx, 'Lader…', bx + bw / 2, 650, { size: 22 });
          else if (!done && !p.holding) D.text(ctx, 'Hold for å lade!', bx + bw / 2, 650, { size: 22 });
        }
        for (const b of balls) { D.shadow(ctx, b.x, gy(b.x), 10); D.blob(ctx, b.x, b.y, 17, D.COL.green, { rot: b.r, look: [b.x + b.vx, b.y + b.vy], lw: 3, pat: 'dots', patCol: 'rgba(255,255,255,.5)' }); }
        for (const q of parts) D.circle(ctx, q.x, q.y, 5, q.col, { lw: 2 });
        if (done && winner >= 0 || (done && winner === -1)) D.sticker(ctx, msg || 'Slottet falt!', w / 2, 300, D.COL.yellow, 64);
      },
    };
  },
};
