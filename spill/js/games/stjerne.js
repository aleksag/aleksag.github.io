import * as D from '../core/doodle.js';

// Stjernekast: each player has an own column of moving bamboo. A thrower sweeps left/right; press to throw a ninja star upward.
export default {
  create(api) {
    const { w, h, input, sfx, rng } = api;
    const TIME = 30, OT = 10, GROUND = 640, SW = 22, SH = 46, COOL = 0.4, RESP = 1.1;
    // identical seeded pattern for both sides: lanes of stalks following ping-pong paths over [0,1]
    const lanes = [];
    const rows = [190, 290, 390, 490];
    rows.forEach((y, li) => {
      const n = li % 2 ? 2 : 3, sp = rng.range(0.1, 0.22) * (li % 2 ? -1 : 1);
      for (let q = 0; q < n; q++) lanes.push({ y, sp, ph: (q + rng.range(-0.15, 0.15)) / n, gold: false, hide: [-9, -9] });
    });
    lanes[rng.int(0, lanes.length - 1)].gold = true;
    const swp = rng.range(0, 1);
    const pp = (u) => { const m = ((u % 2) + 2) % 2; return m < 1 ? m : 2 - m; };
    const X0 = [70, 710], WID = 500;
    const sx = (i, l, tt) => X0[i] + 40 + pp(l.ph + l.sp * tt) * (WID - 80);
    const P = [0, 1].map(() => ({ score: 0, cool: 0.2, flash: 0 }));
    const stars = [], bits = [], pop = [];
    let t = 0, done = false, winner = -2, endT = 0, res = -2;
    const thrower = (i, tt) => X0[i] + 50 + pp(swp + tt * 0.38) * (WID - 100);
    function finish(wn) { done = true; winner = res = wn; sfx(wn >= 0 ? 'win' : 'draw'); }

    let aiGap = 0.5;
    const lvl = Math.min(1, (api.level ?? 0.2) / 0.5);
    return {
      ai(dt) {
        if (done) return;
        aiGap -= dt;
        const p = P[1];
        if (p.cool > 0 || aiGap > 0) return;
        const lag = (input.cpuLag || 0) * (0.2 + 0.8 * lvl), tx = thrower(1, t + lag), tol = 14 + (1 - lvl) * 45;
        const gap = () => 0.55 + lvl ** 3 * 0.42 + rng.range(0, 0.5);
        if (rng.chance((1 - lvl) * 0.04)) { input.pulse(1); aiGap = gap(); return; } // wild throw
        for (const l of lanes) {
          const at = t + lag + (GROUND - 80 - l.y) / 900;
          if (l.hide[1] > at - RESP) continue;
          if (Math.abs(sx(1, l, at) - tx) < tol) { input.pulse(1); aiGap = gap(); return; }
        }
      },
      update(dt) {
        t += dt;
        if (done) { endT += dt; if (endT > 1.4 && winner > -2) { const wn = winner; winner = -2; api.roundOver(wn); } }
        for (let i = 0; i < 2 && !done; i++) {
          const p = P[i]; p.cool -= dt; p.flash = Math.max(0, p.flash - dt * 2);
          if (input.p[i].pressed && p.cool <= 0) {
            p.cool = COOL; stars.push({ i, x: thrower(i, t), y: GROUND - 80, r: 0 }); sfx('whoosh', { pitch: 1.3 });
          }
        }
        for (let k = stars.length - 1; k >= 0; k--) {
          const s = stars[k]; s.y -= 900 * dt; s.r += dt * 20;
          if (!done) lanes.forEach((l, li) => {
            if (l.hide[s.i] > t - RESP) return;
            const x = sx(s.i, l, t);
            if (Math.abs(s.x - x) < SW / 2 + 14 && Math.abs(s.y - l.y) < SH + 12) {
              l.hide[s.i] = t; const v = l.gold ? 3 : 1; P[s.i].score += v; P[s.i].flash = 1;
              sfx('hit', { pitch: l.gold ? 1.6 : 1 + (li % 4) * 0.1 }); if (l.gold) sfx('coin');
              bits.push({ x, y: l.y, d: -1, life: 0.8, g: l.gold, vy: 0, vx: -120 }, { x, y: l.y, d: 1, life: 0.8, g: l.gold, vy: 0, vx: 120 });
              pop.push({ x, y: l.y - 50, life: 0.7, v });
            }
          });
          if (s.y < 90) stars.splice(k, 1);
        }
        for (let k = bits.length - 1; k >= 0; k--) { const b = bits[k]; b.life -= dt; b.vy += 1400 * dt; b.y += b.vy * dt; b.x += b.vx * dt; if (b.life <= 0) bits.splice(k, 1); }
        for (let k = pop.length - 1; k >= 0; k--) { pop[k].life -= dt; pop[k].y -= 40 * dt; if (pop[k].life <= 0) pop.splice(k, 1); }
        if (!done) {
          if (t > TIME && P[0].score !== P[1].score) finish(P[0].score > P[1].score ? 0 : 1);
          else if (t > TIME + OT) finish(-1);
        }
      },
      draw(ctx) {
        D.paper(ctx, w, h);
        for (let i = 0; i < 2; i++) {
          const x0 = X0[i];
          D.rect(ctx, x0 - 10, 130, WID + 20, 540, i ? 'rgba(142,108,255,.12)' : 'rgba(255,178,56,.14)', { r: 24, lw: 4 });
          D.rect(ctx, x0 - 10, GROUND - 6, WID + 20, 46, '#e9c98f', { r: 14, lw: 4 });
          for (const l of lanes) {
            if (l.hide[i] > t - RESP) continue;
            const x = sx(i, l, t), y = l.y, col = l.gold ? D.COL.yellow : D.COL.green;
            D.rect(ctx, x - SW / 2, y - SH, SW, SH * 2, col, { r: 8, lw: 4 });
            for (const o of [-SH * 0.45, SH * 0.1, SH * 0.65]) D.line(ctx, x - SW / 2, y + o, x + SW / 2, y + o, 4);
            D.line(ctx, x, y - SH, x + 18, y - SH - 10, 4, col); D.circle(ctx, x + 22, y - SH - 12, 7, col, { lw: 3 });
          }
          const tx = thrower(i, t), p = P[i];
          D.shadow(ctx, tx, GROUND + 10, 44);
          D.blob(ctx, tx, GROUND - 40, 42, D.PCOL[i], { pat: D.PPAT[i], look: [tx, 150], lw: 5, sy: p.cool > COOL - 0.1 ? 0.88 : 1 });
          D.line(ctx, tx - 40, GROUND - 62, tx + 40, GROUND - 62, 8, D.COL.red);
          D.text(ctx, String(p.score), x0 + WID / 2, 105, { size: 52, color: D.PCOL[i], stroke: D.COL.ink });
        }
        for (const l of lanes) void l;
        for (const b of bits) { ctx.save(); ctx.globalAlpha = Math.max(0, b.life * 1.4); D.rect(ctx, b.x + (b.d < 0 ? -11 : 0) + b.d * (0.8 - b.life) * 60, b.y - 20, 11, 40, b.g ? D.COL.yellow : D.COL.green, { r: 4, lw: 3 }); ctx.restore(); }
        for (const s of stars) D.star(ctx, s.x, s.y, 18, D.COL.blue, { lw: 3 });
        for (const q of pop) D.text(ctx, '+' + q.v, q.x, q.y, { size: 36, color: D.COL.white, stroke: D.COL.ink });
        const left = Math.max(0, TIME - t);
        D.sticker(ctx, t > TIME ? 'Ekstratid!' : String(Math.ceil(left)), w / 2, 84, left < 6 || t > TIME ? D.COL.red : D.COL.yellow, 42);
        if (t < 3) D.text(ctx, 'Trykk for å kaste!', w / 2, 400, { size: 30 });
        if (done) D.sticker(ctx, res === -1 ? 'Uavgjort!' : `${api.names[res]} vant!`, w / 2, 300, D.COL.yellow, 60);
      },
    };
  },
};
