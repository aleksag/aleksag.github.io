import * as D from '../core/doodle.js';

// Robotring: round robots circle each other, saw arms spin constantly, press = dash where the saw points.
export default {
  create(api) {
    const { w, h, input, sfx, rng } = api;
    const X0 = 70, X1 = w - 70, Y0 = 100, Y1 = h - 30, R = 38, ARM = 66, SAW = 21;
    const mk = (i) => ({
      x: i ? X1 - 260 : X0 + 260, y: (Y0 + Y1) / 2, vx: 0, vy: 0, a: i ? Math.PI : 0, spin: i ? -5.2 : 5.2,
      hp: 3, inv: 0, cd: 0, dash: 0, flash: 0, tilt: 0,
    });
    const r = [mk(0), mk(1)];
    let t = 0, fin = null, finT = 0, over = false, shake = 0, clang = 0, sparks = [], ghosts = [];

    const tip = (k) => ({ x: k.x + Math.cos(k.a) * ARM, y: k.y + Math.sin(k.a) * ARM });

    function damage(att, vic) {
      const k = r[vic], A = r[att];
      if (k.inv > 0) return;
      k.hp--; k.inv = 0.9; k.flash = 0.5; shake = 0.3;
      const dx = k.x - A.x, dy = k.y - A.y, d = Math.hypot(dx, dy) || 1, f = A.dash > 0 ? 850 : 520;
      k.vx += (dx / d) * f; k.vy += (dy / d) * f;
      sfx('hit'); sfx('bonk', { pitch: 0.7 });
      const tp = tip(A);
      for (let n = 0; n < 10; n++) sparks.push({ x: tp.x, y: tp.y, vx: Math.cos(n * 0.63) * 260, vy: Math.sin(n * 0.63) * 260, l: 0.45 });
    }

    let aiT = 0;
    return {
      // Computer opponent (player 2): dash when the saw points at the enemy and it is close.
      ai(dt) {
        if (fin !== null) return;
        const me = r[1], o = r[0], lvl = D.clamp(api.level / 0.5, 0, 1);
        aiT -= dt;
        const want = Math.atan2(o.y - me.y, o.x - me.x);
        const aPred = me.a + me.spin * (input.cpuLag || 0); // the press lands a moment later
        const df = Math.abs(Math.atan2(Math.sin(aPred - want), Math.cos(aPred - want)));
        const dist = Math.hypot(o.x - me.x, o.y - me.y);
        const nearWall = me.x < X0 + 120 || me.x > X1 - 120 || me.y < Y0 + 100 || me.y > Y1 - 100;
        // low levels waste dashes at random moments
        if (me.cd <= 0 && aiT <= 0 && rng.chance((1 - lvl) * (1 - lvl) * 0.012)) { input.pulse(1); aiT = 0.5; return; }
        if (df < 0.5 + 0.5 * (1 - lvl) && dist < 300 + 200 * (1 - lvl) && dist > 90 && me.cd <= 0 && aiT <= 0 && !(nearWall && lvl > 0.5 && dist > 220)) {
          input.pulse(1); aiT = 0.05 + (1 - lvl) * 1.0 + rng.range(0, 0.15);
        }
      },
      update(dt) {
        t += dt; shake = Math.max(0, shake - dt); clang = Math.max(0, clang - dt);
        sparks = sparks.filter((s) => { s.x += s.vx * dt; s.y += s.vy * dt; s.l -= dt; return s.l > 0; });
        ghosts = ghosts.filter((g) => (g.l -= dt) > 0);
        if (fin !== null) { finT += dt; if (finT > 1 && !over) { over = true; api.roundOver(fin); } return; }
        r.forEach((k, i) => {
          const o = r[1 - i];
          k.a += k.spin * dt; k.inv = Math.max(0, k.inv - dt); k.cd = Math.max(0, k.cd - dt);
          k.dash = Math.max(0, k.dash - dt); k.flash = Math.max(0, k.flash - dt);
          // circle the opponent
          const to = Math.atan2(o.y - k.y, o.x - k.x) + (i ? -0.9 : 0.9);
          k.vx += Math.cos(to) * 300 * dt; k.vy += Math.sin(to) * 300 * dt;
          if (input.p[i].pressed && k.cd <= 0) {
            k.vx = Math.cos(k.a) * 980; k.vy = Math.sin(k.a) * 980; k.dash = 0.28; k.cd = 1.0;
            sfx('whoosh', { pitch: i ? 1.2 : 1 });
          }
          const f = Math.exp((k.dash > 0 ? -0.8 : -1.6) * dt); k.vx *= f; k.vy *= f;
          k.x += k.vx * dt; k.y += k.vy * dt;
          if (k.dash > 0) ghosts.push({ x: k.x, y: k.y, l: 0.18, i });
          if (k.x < X0 + R) { k.x = X0 + R; k.vx = Math.abs(k.vx) * 0.85; sfx('tick'); }
          if (k.x > X1 - R) { k.x = X1 - R; k.vx = -Math.abs(k.vx) * 0.85; sfx('tick'); }
          if (k.y < Y0 + R) { k.y = Y0 + R; k.vy = Math.abs(k.vy) * 0.85; sfx('tick'); }
          if (k.y > Y1 - R) { k.y = Y1 - R; k.vy = -Math.abs(k.vy) * 0.85; sfx('tick'); }
        });
        // body bounce
        const dx = r[1].x - r[0].x, dy = r[1].y - r[0].y, dist = Math.hypot(dx, dy) || 1;
        if (dist < R * 2) {
          const nx = dx / dist, ny = dy / dist, ov = R * 2 - dist;
          r[0].x -= nx * ov / 2; r[0].y -= ny * ov / 2; r[1].x += nx * ov / 2; r[1].y += ny * ov / 2;
          const rv = (r[1].vx - r[0].vx) * nx + (r[1].vy - r[0].vy) * ny;
          if (rv < 0) { r[0].vx += nx * rv * 0.9; r[0].vy += ny * rv * 0.9; r[1].vx -= nx * rv * 0.9; r[1].vy -= ny * rv * 0.9; sfx('bonk', { pitch: 1.3 }); }
        }
        // saws
        const t0 = tip(r[0]), t1 = tip(r[1]);
        for (let i = 0; i < 2; i++) {
          const tp = i ? t1 : t0, v = r[1 - i];
          if (D.dist(tp.x, tp.y, v.x, v.y) < SAW + R) damage(i, 1 - i);
        }
        if (D.dist(t0.x, t0.y, t1.x, t1.y) < SAW * 2 && clang <= 0) {
          clang = 0.25; sfx('tick', { pitch: 2 }); sfx('blip', { pitch: 0.6 });
          sparks.push({ x: (t0.x + t1.x) / 2, y: (t0.y + t1.y) / 2, vx: 0, vy: -60, l: 0.25 });
        }
        if (r[0].hp <= 0 || r[1].hp <= 0 || t > 120) {
          fin = r[0].hp === r[1].hp ? -1 : r[0].hp > r[1].hp ? 0 : 1;
          sfx('explode');
        }
      },
      draw(ctx) {
        ctx.save();
        if (shake > 0) ctx.translate(Math.sin(t * 90) * shake * 14, Math.cos(t * 70) * shake * 14);
        D.paper(ctx, w, h);
        D.rect(ctx, X0 - 20, Y0 - 20, X1 - X0 + 40, Y1 - Y0 + 40, '#e6e4f2', { r: 40, lw: 7 });
        for (let k = 0; k < 12; k++) D.line(ctx, X0 + 40 + k * 95, Y0 - 12, X0 + 70 + k * 95, Y0 - 12, 8, k % 2 ? D.COL.yellow : D.COL.ink);
        D.circle(ctx, w / 2, (Y0 + Y1) / 2, 70, null, { lw: 4, stroke: '#c9c5df' });
        // hp (top centre)
        for (let i = 0; i < 2; i++) for (let k = 0; k < 3; k++)
          D.circle(ctx, w / 2 + (i ? 1 : -1) * (60 + k * 38), 52, 14, k < r[i].hp ? D.PCOL[i] : 'rgba(43,37,64,.1)', { lw: 3 });
        for (const g of ghosts) { ctx.globalAlpha = g.l * 3; D.circle(ctx, g.x, g.y, R * 0.9, D.PCOL[g.i], { lw: 0 }); ctx.globalAlpha = 1; }
        r.forEach((k, i) => {
          const o = r[1 - i];
          if (k.inv > 0 && Math.floor(t * 20) % 2) ctx.globalAlpha = 0.5;
          D.shadow(ctx, k.x + 6, k.y + R, R, R * 0.3);
          // treads
          D.rect(ctx, k.x - R - 6, k.y + R * 0.4, 2 * R + 12, 18, D.COL.grey, { r: 9, lw: 4 });
          // arm + saw
          const tp = tip(k);
          D.line(ctx, k.x, k.y, tp.x, tp.y, 10, D.COL.ink);
          D.line(ctx, k.x, k.y, tp.x, tp.y, 5, D.COL.grey);
          const pts = [];
          for (let n = 0; n < 16; n++) { const rr = n % 2 ? SAW * 0.72 : SAW + 5, a = k.a * 3 + (n * Math.PI) / 8; pts.push([tp.x + Math.cos(a) * rr, tp.y + Math.sin(a) * rr]); }
          D.poly(ctx, pts, '#d8d6e6', { lw: 4 });
          D.circle(ctx, tp.x, tp.y, 5, D.COL.ink, { lw: 0 });
          // antenna
          D.line(ctx, k.x, k.y - R, k.x + Math.sin(t * 6 + i) * 6, k.y - R - 20, 4);
          D.circle(ctx, k.x + Math.sin(t * 6 + i) * 6, k.y - R - 24, 7, D.COL.red, { lw: 3 });
          D.blob(ctx, k.x, k.y, R, k.flash > 0 ? D.COL.red : D.PCOL[i], { pat: D.PPAT[i], look: [o.x, o.y] });
          ctx.globalAlpha = 1;
          if (k.cd <= 0) D.text(ctx, '!', k.x, k.y + R + 32, { size: 24, color: D.COL.green });
        });
        for (const s of sparks) D.star(ctx, s.x, s.y, 8, D.COL.yellow, { lw: 2 });
        ctx.restore();
        if (fin !== null) D.sticker(ctx, 'KRASJ!', w / 2, h / 2, D.COL.yellow, 90, -0.07);
      },
    };
  },
};
