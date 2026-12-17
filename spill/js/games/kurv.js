import * as D from '../core/doodle.js';

// Kurvkast: press = jump, press again in the air = throw. Throws are best at the apex. Moving hoop. Most baskets in 30 s.
export default {
  create(api) {
    const { w, h, input, sfx, rng } = api;
    const TIME = 30, OT = 15, GROUND = 620, G = 2600, JV = 1000, BG = 1400, FT = 0.8, RIM = 48;
    const ph = [rng.range(0, 6), rng.range(0, 6)], baseY = rng.range(360, 400);
    const hoop = (i, tt) => ({ x: (i ? 760 : 520) + (i ? -1 : 1) * Math.sin(tt * 1.1 + ph[0]) * 30, y: baseY + Math.sin(tt * 1.6 + ph[1]) * 60 });
    const PX = [150, 1130];
    const P = [0, 1].map(() => ({ h: 0, vy: 0, air: false, thrown: false, score: 0, flash: 0 }));
    const balls = [], parts = [];
    let t = 0, done = false, winner = -2, endT = 0, res = -2;

    function finish(wn) { done = true; winner = res = wn; sfx(wn >= 0 ? 'win' : 'draw'); }

    let aiWait = 0.5, aiSent = -9, aiClock = 0, aiPlan = -1, aiWasAir = false;
    const lvl = Math.min(1, (api.level ?? 0.2) / 0.5);
    return {
      ai(dt) {
        if (done) return;
        aiClock += dt;
        const p = P[1], lag = input.cpuLag || 0;
        if (p.air) aiWasAir = true;
        else if (aiWasAir) { aiWasAir = false; aiWait = 0.05 + lvl * lvl * 1.7 + rng.range(0, 0.3); }
        // jump when on the ground; the throw is scheduled for the apex (jump + 0.385 s), with level-scaled timing error
        if (!p.air && aiPlan < 0) {
          aiWait -= dt;
          if (aiWait <= 0 && aiClock - aiSent > lag * 1.25 + 0.1) { aiSent = aiClock; input.pulse(1); aiPlan = aiClock + 0.385 + rng.range(-1, 1) * (0.28 + (1 - lvl) ** 3 * 0.2) - rng() * (1 - lvl) * 0.1; }
        }
        if (aiPlan >= 0 && aiClock >= aiPlan) {
          aiPlan = -1;
          const known = lag * 1.2 < 0.385; // if the jump should already have started but didn't, its pulse was missed
          if (!(known && !p.air) && !p.thrown) input.pulse(1);
        }
      },
      update(dt) {
        t += dt;
        if (done) { endT += dt; if (endT > 1.4 && winner > -2) { const wn = winner; winner = -2; api.roundOver(wn); } }
        for (let i = 0; i < 2 && !done; i++) {
          const p = P[i], inp = input.p[i];
          p.flash = Math.max(0, p.flash - dt * 2);
          if (inp.pressed) {
            if (!p.air) { p.air = true; p.thrown = false; p.vy = JV; sfx('jump'); }
            else if (!p.thrown) {
              p.thrown = true;
              const x0 = PX[i] + (i ? -30 : 30), y0 = GROUND - 90 - p.h;
              const hp = hoop(i, t + FT);
              const err = Math.min(1, Math.abs(p.vy) / JV) * 150 * (rng.chance(0.5) ? 1 : -1) * rng.range(0.6, 1);
              const tx = hp.x + err, ty = hp.y;
              balls.push({ i, x: x0, y: y0, vx: (tx - x0) / FT, vy: (ty - y0 - 0.5 * BG * FT * FT) / FT, r: 0, apex: Math.abs(p.vy) < 180 });
              sfx('whoosh', { pitch: 1.2 });
            }
          }
          if (p.air) {
            p.vy -= G * dt; p.h += p.vy * dt;
            if (p.h <= 0) { p.h = 0; p.vy = 0; p.air = false; sfx('tick', { vol: 0.5 }); }
          }
        }
        for (let k = balls.length - 1; k >= 0; k--) {
          const b = balls[k], oy = b.y;
          b.vy += BG * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.r += dt * 8;
          const hp = hoop(b.i, t);
          if (!done && !b.scored && b.vy > 0 && oy < hp.y && b.y >= hp.y && Math.abs(b.x - hp.x) < RIM) {
            b.scored = true; P[b.i].score++; P[b.i].flash = 1; sfx('coin'); sfx('boing', { pitch: 1.4 });
            for (let q = 0; q < 10; q++) parts.push({ x: hp.x, y: hp.y, vx: rng.range(-200, 200), vy: rng.range(-300, 0), life: 0.7, c: rng.pick([D.COL.yellow, D.COL.pink, D.COL.blue]) });
          }
          if (b.y > GROUND - 18 && b.vy > 0) {
            if (!b.scored) sfx('bonk', { vol: 0.5, pitch: 1.3 });
            balls.splice(k, 1);
          }
        }
        for (let k = parts.length - 1; k >= 0; k--) { const q = parts[k]; q.life -= dt; q.vy += 700 * dt; q.x += q.vx * dt; q.y += q.vy * dt; if (q.life <= 0) parts.splice(k, 1); }
        if (!done) {
          if (t > TIME && P[0].score !== P[1].score) finish(P[0].score > P[1].score ? 0 : 1);
          else if (t > TIME + OT) finish(-1);
        }
      },
      draw(ctx) {
        D.paper(ctx, w, h);
        D.rect(ctx, -20, GROUND, w + 40, 140, '#e9c98f', { r: 0, lw: 5 });
        D.line(ctx, w / 2, 100, w / 2, GROUND, 4, 'rgba(43,37,64,.3)');
        for (let i = 0; i < 2; i++) {
          const hp = hoop(i, t), s = i ? 1 : -1, bx = hp.x - s * 0 + (i ? 100 : -100);
          // pole + backboard
          D.line(ctx, bx + (i ? 30 : -30), GROUND, bx + (i ? 30 : -30), hp.y - 100, 10, D.COL.grey);
          D.rect(ctx, bx + (i ? 10 : -50), hp.y - 120, 40, 120, D.COL.white, { r: 8, lw: 5 });
          D.line(ctx, hp.x + (i ? RIM : -RIM), hp.y, bx + (i ? 10 : -10), hp.y, 6, D.COL.orange);
          // net
          ctx.strokeStyle = D.COL.ink; ctx.lineWidth = 2.5; ctx.beginPath();
          for (let q = 0; q <= 4; q++) { ctx.moveTo(hp.x - RIM + q * RIM / 2, hp.y); ctx.lineTo(hp.x - RIM * 0.55 + q * RIM * 0.275, hp.y + 46); }
          ctx.moveTo(hp.x - RIM * 0.8, hp.y + 22); ctx.lineTo(hp.x + RIM * 0.8, hp.y + 22); ctx.stroke();
          ctx.beginPath(); ctx.ellipse(hp.x, hp.y, RIM, 10, 0, 0, D.TAU); ctx.strokeStyle = D.COL.orange; ctx.lineWidth = 8; ctx.stroke();
          ctx.strokeStyle = D.COL.ink; ctx.lineWidth = 2; ctx.stroke();
          // player
          const p = P[i], x = PX[i], y = GROUND - 45 - p.h;
          D.shadow(ctx, x, GROUND + 14, 48 - Math.min(20, p.h / 8), 12);
          const st = p.air ? 1 + Math.min(0.12, Math.abs(p.vy) / 8000) : 1;
          D.blob(ctx, x, y, 46, D.PCOL[i], { pat: D.PPAT[i], look: [hp.x, hp.y], lw: 5, sy: st, sx: 2 - st });
          if (!p.air) D.text(ctx, 'Trykk!', x, GROUND + 60, { size: 26 });
          else if (!p.thrown) D.text(ctx, Math.abs(p.vy) < 200 ? 'KAST!' : 'Trykk igjen', x, GROUND + 60, { size: 26, color: Math.abs(p.vy) < 200 ? D.COL.red : D.COL.ink });
          // score
          D.text(ctx, String(p.score), i ? 1000 : 280, 300, { size: 110, color: p.flash > 0 ? D.PCOL[i] : 'rgba(43,37,64,.25)', stroke: p.flash > 0 ? D.COL.ink : null });
          if (p.thrown && p.air && false) void 0;
        }
        for (const b of balls) { D.shadow(ctx, b.x, GROUND + 10, 12, 4); D.blob(ctx, b.x, b.y, 17, D.COL.orange, { rot: b.r, noEyes: true, lw: 3 }); D.line(ctx, b.x - 17, b.y, b.x + 17, b.y, 2); }
        for (const q of parts) D.star(ctx, q.x, q.y, 8, q.c, { lw: 2 });
        // timer
        const left = Math.max(0, TIME - t);
        D.sticker(ctx, t > TIME ? 'Ekstratid!' : String(Math.ceil(left)), w / 2, 84, left < 6 || t > TIME ? D.COL.red : D.COL.yellow, 42);
        if (done) D.sticker(ctx, res === -1 ? 'Uavgjort!' : `${api.names[res]} vant!`, w / 2, 250, D.COL.yellow, 60);
      },
    };
  },
};
