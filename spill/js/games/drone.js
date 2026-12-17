import * as D from '../core/doodle.js';

// Dronekamp: drones always spin, hold = thrust forward, they shoot automatically.
export default {
  create(api) {
    const { w, h, input, sfx, rng } = api;
    const X0 = 40, X1 = w - 40, Y0 = 84, Y1 = h - 28, R = 24, BRAD = 7;
    const mk = (i) => ({
      x: i ? X1 - 220 : X0 + 220, y: (Y0 + Y1) / 2, vx: 0, vy: 0, a: i ? Math.PI : 0,
      spin: i ? -2.5 : 2.5, hp: 3, inv: 0, fire: 0.5, thrust: false, dmg: 0, flash: 0,
    });
    const d = [mk(0), mk(1)];
    let bullets = [], sparks = [], t = 0, fin = null, finT = 0, over = false, shake = 0;

    function hit(i, bx, by, bvx, bvy) {
      const k = d[i];
      if (k.inv > 0) return;
      k.hp--; k.inv = 0.8; k.flash = 0.4; shake = 0.25;
      const sp = Math.hypot(bvx, bvy) || 1;
      k.vx += (bvx / sp) * 260; k.vy += (bvy / sp) * 260;
      sfx('hit'); sfx('bonk', { pitch: 0.8 });
      for (let n = 0; n < 8; n++) sparks.push({ x: k.x, y: k.y, vx: Math.cos(n) * 200, vy: Math.sin(n) * 200, l: 0.4 });
      void bx; void by;
    }

    let aiT = 0;
    return {
      // Computer opponent (player 2): picks the thrust plan whose predicted shots hit most and get hit least.
      ai(dt) {
        if (fin !== null) return;
        aiT -= dt;
        if (aiT > 0) return;
        const lvl = D.clamp(api.level / 0.5, 0, 1);
        aiT = 0.05 + (1 - lvl) * 0.5;
        const lag = input.cpuLag || 0, me = d[1], o = d[0], H = 0.4 + 0.8 * lvl, SD = 1 / 30, f = Math.exp(-1.1 * SD);
        const m = D.clamp((t - 30) * 8, 0, 200);
        let bestPlan = 0, bestScore = -1e9, worstPlan = 0, worstScore = 1e9;
        for (const tau of [0, 0.15, 0.3, 0.5, 0.8, 1.2]) {
          let x = me.x, y = me.y, vx = me.vx, vy = me.vy, a = me.a, ox = o.x, oy = o.y, ovx = o.vx, ovy = o.vy, oa = o.a;
          let mf = me.fire, of = o.fire, sc = 0;
          for (let tt = 0; tt < H; tt += SD) {
            a += me.spin * SD; oa += o.spin * SD;
            if (tt >= lag && tt < lag + tau) { vx += Math.cos(a) * 720 * SD; vy += Math.sin(a) * 720 * SD; }
            vx *= f; vy *= f; ovx *= f; ovy *= f;
            x = D.clamp(x + vx * SD, X0 + R, X1 - R); y = D.clamp(y + vy * SD, Y0 + R, Y1 - R);
            ox = D.clamp(ox + ovx * SD, X0 + R, X1 - R); oy = D.clamp(oy + ovy * SD, Y0 + R, Y1 - R);
            mf -= SD; of -= SD;
            if (mf <= 0) {
              mf += 0.6;
              const dist = Math.hypot(ox - x, oy - y) + 1, lead = dist / 620;
              const err = Math.abs(Math.atan2(Math.sin(a - Math.atan2(oy - y, ox - x)), Math.cos(a - Math.atan2(oy - y, ox - x))));
              if (err < Math.atan2(R + BRAD - 4, dist)) sc += 1 - tt * 0.3; void lead;
            }
            if (of <= 0) {
              of += 0.6;
              const dist = Math.hypot(ox - x, oy - y) + 1;
              const ang = Math.atan2(y - oy, x - ox);
              const err = Math.abs(Math.atan2(Math.sin(oa - ang), Math.cos(oa - ang)));
              if (err < Math.atan2(R + BRAD + 8, dist)) sc -= 1.3 - tt * 0.3;
            }
          }
          // stay away from walls / the storm
          const mm = m + 40;
          if (x < X0 + mm || x > X1 - mm || y < Y0 + mm * 0.6 || y > Y1 - mm * 0.6) sc -= 0.6 + (m > 0 ? 1 : 0);
          sc -= Math.hypot(x - o.x, y - o.y) < 2 * R + 6 ? 0.3 : 0;
          sc += tau === 0 ? 0.02 : 0;
          if (sc > bestScore) { bestScore = sc; bestPlan = tau; }
          if (sc < worstScore) { worstScore = sc; worstPlan = tau; }
        }
        // imperfect play on lower levels
        if (rng.chance((1 - lvl) * 0.9 + 0.05)) bestPlan = rng.pick([0, 0.3, 0.8, 1.2]);
        if (rng.chance((1 - lvl) * (1 - lvl) * 0.7)) bestPlan = worstPlan;
        input.drive(1, { held: bestPlan > 0 });
      },
      update(dt) {
        t += dt; shake = Math.max(0, shake - dt);
        sparks = sparks.filter((s) => { s.x += s.vx * dt; s.y += s.vy * dt; s.l -= dt; return s.l > 0; });
        if (fin !== null) { finT += dt; if (finT > 1 && !over) { over = true; api.roundOver(fin); } return; }
        const m = D.clamp((t - 30) * 8, 0, 200);
        d.forEach((k, i) => {
          k.a += k.spin * dt; k.inv = Math.max(0, k.inv - dt); k.flash = Math.max(0, k.flash - dt);
          k.thrust = input.p[i].held;
          if (k.thrust) { k.vx += Math.cos(k.a) * 720 * dt; k.vy += Math.sin(k.a) * 720 * dt; if (Math.floor(t * 8) % 2 === 0 && Math.floor((t - dt) * 8) % 2 !== 0) sfx('buzz', { pitch: 1.4, vol: 0.25 }); }
          const f = Math.exp(-1.1 * dt); k.vx *= f; k.vy *= f;
          const sp = Math.hypot(k.vx, k.vy); if (sp > 430) { k.vx *= 430 / sp; k.vy *= 430 / sp; }
          k.x += k.vx * dt; k.y += k.vy * dt;
          if (k.x < X0 + R) { k.x = X0 + R; k.vx = Math.abs(k.vx) * 0.8; sfx('tick'); }
          if (k.x > X1 - R) { k.x = X1 - R; k.vx = -Math.abs(k.vx) * 0.8; sfx('tick'); }
          if (k.y < Y0 + R) { k.y = Y0 + R; k.vy = Math.abs(k.vy) * 0.8; sfx('tick'); }
          if (k.y > Y1 - R) { k.y = Y1 - R; k.vy = -Math.abs(k.vy) * 0.8; sfx('tick'); }
          // storm
          const out = m > 0 && (k.x < X0 + m || k.x > X1 - m || k.y < Y0 + m * 0.6 || k.y > Y1 - m * 0.6);
          if (out) { k.dmg += dt; if (k.dmg >= 1) { k.dmg = 0; hit(i, k.x, k.y, 0, 1); k.inv = 0.5; } } else k.dmg = 0;
          // fire
          k.fire -= dt;
          if (k.fire <= 0) {
            k.fire += 0.6;
            bullets.push({ x: k.x + Math.cos(k.a) * (R + 8), y: k.y + Math.sin(k.a) * (R + 8), vx: Math.cos(k.a) * 620, vy: Math.sin(k.a) * 620, o: i, life: 1.6, b: 1 });
            sfx('blip', { pitch: i ? 1.3 : 1.1, vol: 0.4 });
          }
        });
        // drone-drone bounce
        const dx = d[1].x - d[0].x, dy = d[1].y - d[0].y, dist = Math.hypot(dx, dy) || 1;
        if (dist < R * 2) {
          const nx = dx / dist, ny = dy / dist, ov = R * 2 - dist;
          d[0].x -= nx * ov / 2; d[0].y -= ny * ov / 2; d[1].x += nx * ov / 2; d[1].y += ny * ov / 2;
          const rv = (d[1].vx - d[0].vx) * nx + (d[1].vy - d[0].vy) * ny;
          if (rv < 0) { d[0].vx += nx * rv; d[0].vy += ny * rv; d[1].vx -= nx * rv; d[1].vy -= ny * rv; sfx('bonk', { pitch: 1.3 }); }
        }
        // bullets
        bullets = bullets.filter((b) => {
          b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
          if (b.x < X0 || b.x > X1) { if (b.b-- > 0) { b.vx = -b.vx; b.x = D.clamp(b.x, X0, X1); } else return false; }
          if (b.y < Y0 || b.y > Y1) { if (b.b-- > 0) { b.vy = -b.vy; b.y = D.clamp(b.y, Y0, Y1); } else return false; }
          const e = 1 - b.o;
          if (D.dist(b.x, b.y, d[e].x, d[e].y) < R + BRAD) { hit(e, b.x, b.y, b.vx, b.vy); return false; }
          return b.life > 0;
        });
        if (d[0].hp <= 0 || d[1].hp <= 0 || t > 100) {
          fin = d[0].hp === d[1].hp ? -1 : d[0].hp > d[1].hp ? 0 : 1;
          sfx('explode');
        }
      },
      draw(ctx) {
        ctx.save();
        if (shake > 0) ctx.translate(Math.sin(t * 90) * shake * 14, Math.cos(t * 70) * shake * 14);
        D.paper(ctx, w, h);
        const m = D.clamp((t - 30) * 8, 0, 200);
        D.rect(ctx, X0 - 8, Y0 - 8, X1 - X0 + 16, Y1 - Y0 + 16, 'rgba(207,232,255,.55)', { r: 30, lw: 6 });
        if (m > 0) {
          ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = D.COL.red;
          ctx.fillRect(X0, Y0, X1 - X0, m * 0.6); ctx.fillRect(X0, Y1 - m * 0.6, X1 - X0, m * 0.6);
          ctx.fillRect(X0, Y0, m, Y1 - Y0); ctx.fillRect(X1 - m, Y0, m, Y1 - Y0);
          ctx.restore();
          D.text(ctx, 'STORM!', w / 2, Y0 + 28, { size: 30, color: D.COL.red });
        }
        // hearts at bottom
        for (let i = 0; i < 2; i++) for (let k = 0; k < 3; k++) {
          D.circle(ctx, i ? X1 - 50 - k * 40 : X0 + 50 + k * 40, Y1 - 34, 14, k < d[i].hp ? D.COL.red : 'rgba(43,37,64,.1)', { lw: 3 });
        }
        for (const b of bullets) D.circle(ctx, b.x, b.y, BRAD, b.o ? D.COL.p2 : D.COL.yellow, { lw: 3 });
        d.forEach((k, i) => {
          if (k.inv > 0 && Math.floor(t * 20) % 2) ctx.globalAlpha = 0.45;
          D.shadow(ctx, k.x + 6, k.y + 30, R, R * 0.35);
          // flame
          if (k.thrust) D.poly(ctx, [[k.x - Math.cos(k.a) * 22 + Math.cos(k.a + 1.57) * 8, k.y - Math.sin(k.a) * 22 + Math.sin(k.a + 1.57) * 8], [k.x - Math.cos(k.a) * (46 + Math.sin(t * 60) * 6), k.y - Math.sin(k.a) * (46 + Math.sin(t * 60) * 6)], [k.x - Math.cos(k.a) * 22 - Math.cos(k.a + 1.57) * 8, k.y - Math.sin(k.a) * 22 - Math.sin(k.a + 1.57) * 8]], D.COL.orange, { lw: 3 });
          // rotors
          for (const [ax, ay] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
            const rx = k.x + ax * 30, ry = k.y + ay * 30;
            D.line(ctx, k.x, k.y, rx, ry, 5);
            ctx.save(); ctx.translate(rx, ry); ctx.rotate(t * 30 + ax);
            D.line(ctx, -15, 0, 15, 0, 5, D.COL.grey); ctx.restore();
          }
          D.blob(ctx, k.x, k.y, R, k.flash > 0 ? D.COL.red : D.PCOL[i], { pat: D.PPAT[i], look: [k.x + Math.cos(k.a) * 60, k.y + Math.sin(k.a) * 60] });
          // nose / gun
          D.poly(ctx, [[k.x + Math.cos(k.a) * (R + 14), k.y + Math.sin(k.a) * (R + 14)], [k.x + Math.cos(k.a + 2.6) * (R - 4), k.y + Math.sin(k.a + 2.6) * (R - 4)], [k.x + Math.cos(k.a - 2.6) * (R - 4), k.y + Math.sin(k.a - 2.6) * (R - 4)]], D.COL.white, { lw: 3 });
          ctx.globalAlpha = 1;
        });
        for (const s of sparks) D.star(ctx, s.x, s.y, 7, D.COL.yellow, { lw: 2 });
        ctx.restore();
        if (fin !== null) D.sticker(ctx, 'BOOM!', w / 2, h / 2, D.COL.yellow, 90, -0.07);
      },
    };
  },
};
