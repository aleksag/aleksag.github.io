import * as D from '../core/doodle.js';

// Fyrverkeri: hot potato. Throw the lit rocket before the fuse is out. Pressing without it = stunned.
export default {
  create(api) {
    const { w, h, input, sfx, rng } = api;
    const P = [{ x: 260, y: 500 }, { x: w - 260, y: 500 }];
    const total = rng.range(3, 7);
    let fuse = total, holder = api.firstPlayer, flight = null, lock = 0.4, t = 0, tickT = 0;
    const stun = [0, 0];
    let boom = -1, loser = -1, parts = [], over = false, shake = 0, flashT = 0;

    const pos = () => {
      if (flight) {
        const a = P[flight.from], b = P[flight.to], k = flight.t;
        return { x: D.lerp(a.x, b.x, k), y: D.lerp(a.y, b.y, k) - 80 - Math.sin(k * Math.PI) * 190, rot: k * 9 * (flight.from ? -1 : 1) };
      }
      const p = P[holder];
      return { x: p.x + (holder ? -34 : 34), y: p.y - 96 + Math.sin(t * 9) * 3, rot: (holder ? -1 : 1) * 0.35 };
    };
    function explode(who) {
      boom = 0; loser = who; sfx('explode'); sfx('explode', { pitch: 0.6 }); shake = 0.6;
      const p = pos();
      for (let n = 0; n < 40; n++) {
        const a = rng.range(0, 6.28), s = rng.range(150, 650);
        parts.push({ x: p.x, y: p.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: rng.range(0.7, 1.4), c: rng.pick([D.COL.yellow, D.COL.pink, D.COL.red, D.COL.teal, D.COL.orange]) });
      }
    }

    let aiT = -1;
    return {
      // Computer opponent (player 2): throw after a human-like delay; never presses when not holding.
      ai(dt) {
        if (boom >= 0) return;
        if (holder !== 1 || flight || stun[1] > 0) { aiT = -1; return; }
        if (aiT < 0) aiT = 0 + Math.pow(1 - D.clamp(api.level / 0.5, 0, 1), 2) * 1.5 + rng.range(0, 0.05);
        aiT -= dt;
        if (aiT <= 0 && lock <= 0) { input.pulse(1); aiT = -1; }
      },
      update(dt) {
        t += dt; shake = Math.max(0, shake - dt); flashT = Math.max(0, flashT - dt);
        parts = parts.filter((q) => { q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 500 * dt; q.vx *= 0.99; q.l -= dt; return q.l > 0; });
        if (boom >= 0) { boom += dt; if (boom > 1.4 && !over) { over = true; api.roundOver(1 - loser); } return; }
        lock = Math.max(0, lock - dt);
        for (let i = 0; i < 2; i++) {
          stun[i] = Math.max(0, stun[i] - dt);
          if (input.p[i].pressed) {
            if (holder === i && !flight) {
              if (lock <= 0 && stun[i] <= 0) { flight = { from: i, to: 1 - i, t: 0 }; holder = -1; sfx('whoosh', { pitch: i ? 1.2 : 1 }); }
            } else if (stun[i] <= 0) { stun[i] = 0.5; sfx('buzz'); flashT = 0.3; }
          }
        }
        fuse -= dt;
        if (flight) {
          flight.t += dt / 0.5;
          if (flight.t >= 1) { holder = flight.to; flight = null; lock = 0.18; sfx('bonk', { pitch: 1.4 }); }
        }
        if (fuse <= 0 && !flight) { explode(holder); return; }
        // ticking speeds up
        tickT -= dt;
        if (tickT <= 0) { tickT = D.lerp(0.12, 0.5, Math.max(0, fuse) / total); sfx('tick', { pitch: 1 + (1 - Math.max(0, fuse) / total), vol: 0.5 }); }
      },
      draw(ctx) {
        ctx.save();
        if (shake > 0) ctx.translate(Math.sin(t * 90) * shake * 20, Math.cos(t * 70) * shake * 20);
        D.paper(ctx, w, h);
        D.rect(ctx, -20, 560, w + 40, 200, '#d9f0d0', { r: 6, lw: 6 });
        for (let k = 0; k < 9; k++) D.star(ctx, 120 + k * 130, 130 + (k % 3) * 40, 10, 'rgba(255,224,102,.6)', { lw: 2 });
        // players
        P.forEach((p, i) => {
          const st = stun[i] > 0, bob = st ? Math.sin(t * 30) * 4 : 0, lost = boom >= 0 && loser === i;
          D.shadow(ctx, p.x, p.y + 62, 70, 20);
          if (!(lost && boom > 0.05)) {
            D.blob(ctx, p.x + bob, p.y, 66, D.PCOL[i], { pat: D.PPAT[i], look: [w / 2, p.y - 120], sy: st ? 0.88 : 1 });
            // hands
            D.circle(ctx, p.x + (i ? -60 : 60), p.y - 34 + (holder === i ? -30 : 0), 14, D.PCOL[i], { lw: 4 });
          }
          if (st) for (let k = 0; k < 3; k++) { const a = t * 6 + k * 2.09; D.star(ctx, p.x + Math.cos(a) * 52, p.y - 86 + Math.sin(a) * 12, 10, D.COL.yellow, { lw: 2 }); }
          if (lost && boom > 0.05) D.text(ctx, 'x_x', p.x, p.y - 20, { size: 40 });
        });
        if (boom < 0) {
          const q = pos(), frac = Math.max(0, fuse) / total;
          ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(q.rot);
          D.rect(ctx, -14, -10, 28, 70, D.COL.red, { r: 6, lw: 4 });
          D.rect(ctx, -14, 10, 28, 14, D.COL.white, { r: 2, lw: 0 });
          D.poly(ctx, [[-14, -10], [0, -42], [14, -10]], D.COL.yellow, { lw: 4 });
          D.rect(ctx, -24, 48, 14, 24, D.COL.blue, { r: 3, lw: 3 }); D.rect(ctx, 10, 48, 14, 24, D.COL.blue, { r: 3, lw: 3 });
          const fl = 46 * frac + 4;
          ctx.beginPath(); ctx.moveTo(0, -42); ctx.quadraticCurveTo(10, -42 - fl * 0.5, 0, -42 - fl); ctx.strokeStyle = D.COL.ink; ctx.lineWidth = 4; ctx.stroke();
          const sy = -42 - fl, k = 0.6 + Math.sin(t * 50) * 0.3;
          D.star(ctx, 0, sy, 14 * k + 6, D.COL.yellow, { lw: 3 });
          D.circle(ctx, 0, sy, 5, D.COL.orange, { lw: 0 });
          ctx.restore();
        }
        for (const q of parts) { ctx.globalAlpha = Math.min(1, q.l * 2); D.star(ctx, q.x, q.y, 12, q.c, { lw: 2 }); ctx.globalAlpha = 1; }
        if (boom >= 0 && boom < 0.4) { ctx.globalAlpha = 0.5 * (1 - boom / 0.4); ctx.fillStyle = D.COL.yellow; ctx.fillRect(0, 0, w, h); ctx.globalAlpha = 1; }
        ctx.restore();
        if (boom >= 0) D.sticker(ctx, 'BANG!', w / 2, 250, D.COL.yellow, 100, -0.07);
        else if (holder >= 0 && t < 3) D.text(ctx, holder ? 'Spiller 2 har den!' : 'Spiller 1 har den!', w / 2, 200, { size: 40 });
        if (flashT > 0 && boom < 0) D.text(ctx, 'Ikke trykk uten fyrverkeri!', w / 2, 300, { size: 30, color: D.COL.red });
      },
    };
  },
};
