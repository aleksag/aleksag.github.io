import * as D from '../core/doodle.js';

// Whack-a-mole duel: identical seeded mole sequence on both lawns. Golden mole = 3 pts.
export default {
  create(api) {
    const { w, h, input, sfx, rng } = api;
    const DUR = 30, HW = w / 2, R = 64;
    const sched = [];
    for (let tt = 1.0, last = -1; tt < DUR - 0.8;) {
      let hole = rng.int(0, 8); if (hole === last) hole = (hole + 4) % 9; last = hole;
      sched.push({ t: tt, hole, life: rng.range(1.0, 1.5) * (1 - tt / DUR * 0.35), gold: rng.chance(0.14) });
      tt += rng.range(0.4, 0.8) * (1 - tt / DUR * 0.3);
    }
    const hx = (i, k) => i * HW + HW / 2 + ((k % 3) - 1) * 175, hy = (k) => 250 + Math.floor(k / 3) * 165;
    const pl = [0, 1].map(() => ({ score: 0, st: sched.map(() => 0), swing: 0, mx: 0, my: 0, pops: [] }));
    let t = 0, over = false, endT = 0, closed = false;
    const pop = (m) => { const a = t - m.t; return D.clamp(Math.min(a / 0.18, (m.life - a) / 0.18), 0, 1); };

    const mplan = new Map();
    return {
      // Computer (player 2): taps each mole after a level-scaled reaction delay, with aim error; may miss entirely on easy.
      ai() {
        if (over) return;
        const lvl = api.level / 0.5, p = pl[1];
        for (let k = 0; k < sched.length; k++) {
          const m = sched[k]; if (m.t > t) break;
          if (p.st[k] || t > m.t + m.life) continue;
          if (!mplan.has(k)) {
            const r = api.rng, big = 20 + (1 - lvl) * 90, a = r() * D.TAU;
            mplan.set(k, { at: m.t + 0.1 + (1 - lvl) * 0.15 + r() * 0.15, dx: Math.cos(a) * big * (0.3 + 0.7 * r()), dy: Math.sin(a) * big * (0.3 + 0.7 * r()), skip: r() < 0.895 + 0.04 * lvl, done: false });
          }
          const pp = mplan.get(k);
          if (pp.done || pp.skip || t < pp.at) continue;
          pp.done = true;
          input.tap(1, D.clamp(hx(1, m.hole) + pp.dx, HW + 10, w - 10), hy(m.hole) - 30 + pp.dy);
          break;
        }
      },
      update(dt) {
        t += dt;
        if (over) { endT += dt; if (endT > 1.1 && !closed) { closed = true; api.roundOver(pl[0].score === pl[1].score ? -1 : pl[0].score > pl[1].score ? 0 : 1); } return; }
        pl.forEach((p, i) => {
          const q = input.p[i].pointer;
          p.mx = D.clamp(q.x, i * HW + 10, i * HW + HW - 10); p.my = D.clamp(q.y, 100, h - 10);
          p.swing = Math.max(0, p.swing - dt * 5);
          p.pops.forEach((o) => { o.t += dt; }); p.pops = p.pops.filter((o) => o.t < 0.8);
          if (q.pressed) {
            p.swing = 1; let got = false;
            for (let k = 0; k < sched.length; k++) {
              const m = sched[k]; if (t < m.t) break;
              if (p.st[k] || t > m.t + m.life) continue;
              if (pop(m) > 0.3 && D.dist(p.mx, p.my, hx(i, m.hole), hy(m.hole) - 30) < R) {
                p.st[k] = 1; const v = m.gold ? 3 : 1; p.score += v; got = true;
                p.pops.push({ x: hx(i, m.hole), y: hy(m.hole) - 80, t: 0, s: '+' + v, c: m.gold ? D.COL.yellow : D.COL.white });
                sfx(m.gold ? 'coin' : 'bonk', m.gold ? { pitch: 1.3 } : { pitch: 1 }); if (m.gold) sfx('win', { vol: 0.35 });
                break;
              }
            }
            if (!got) sfx('whoosh', { vol: 0.4, pitch: 1.3 });
          }
        });
        if (t >= DUR) { over = true; sfx('go'); }
      },
      draw(ctx) {
        D.paper(ctx, w, h);
        for (let i = 0; i < 2; i++) {
          const p = pl[i], x0 = i * HW;
          D.rect(ctx, x0 + 16, 100, HW - 32, h - 116, i ? '#dccdf2' : '#c8ecb0', { r: 30, lw: 5 });
          D.text(ctx, String(p.score), x0 + HW / 2, 70, { size: 60, color: D.PCOL[i], stroke: D.COL.ink, sw: 9 });
          for (let k = 0; k < 9; k++) {
            const x = hx(i, k), y = hy(k);
            D.circle(ctx, x, y, 62, '#7b5a3c', { lw: 5, ry: 30, seed: k });
            D.circle(ctx, x, y + 3, 50, '#4d3524', { lw: 0, ry: 22 });
          }
          // moles (draw back-to-front by row)
          for (let row = 0; row < 3; row++) {
            for (let k = row * 3; k < row * 3 + 3; k++) {
              sched.forEach((m, si) => {
                if (m.hole !== k || t < m.t || t > m.t + m.life + 0.1) return;
                const x = hx(i, k), y = hy(k), hit = p.st[si] === 1, u = hit ? Math.max(0, 1 - (t - m.t - 0) * 0) : pop(m);
                ctx.save(); ctx.beginPath(); ctx.rect(x - 90, y - 160, 180, 160 + 6); ctx.clip();
                const up = hit ? 0.25 : u, my = y + 40 - up * 72;
                const body = m.gold ? D.COL.yellow : '#a98a6a';
                D.blob(ctx, x, my, 44, body, { look: [p.mx, p.my], seed: k, sy: hit ? 0.7 : 1, lw: 4 });
                D.circle(ctx, x, my + 12, 9, m.gold ? D.COL.orange : D.COL.pink, { lw: 3 });
                if (m.gold) D.star(ctx, x, my - 52, 12, D.COL.white, { lw: 3 });
                if (hit) D.text(ctx, '×', x, my - 4, { size: 40, color: D.COL.red });
                ctx.restore();
                D.circle(ctx, x, y + 8, 56, null, { lw: 0 });
              });
              for (let kk = row * 3; kk < row * 3 + 3; kk++) { /* front lip */
                const x = hx(i, kk), y = hy(kk);
                ctx.beginPath(); ctx.ellipse(x, y + 6, 60, 24, 0, 0.05, Math.PI - 0.05); ctx.strokeStyle = D.COL.ink; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.stroke();
              }
            }
          }
          p.pops.forEach((o) => D.text(ctx, o.s, o.x, o.y - o.t * 50, { size: 44, color: o.c, stroke: D.COL.ink, sw: 8 }));
          // mallet
          const sw = p.swing, rot = -0.9 + sw * 0.9;
          if (!over) {
            ctx.save(); ctx.translate(p.mx, p.my); ctx.rotate(rot);
            D.line(ctx, 0, 0, 40, -40, 9, D.COL.brown);
            D.rect(ctx, 20, -82, 52, 34, D.PCOL[i], { r: 10, lw: 4 });
            ctx.restore();
            ctx.beginPath(); ctx.arc(p.mx, p.my, 9, 0, D.TAU); ctx.strokeStyle = D.COL.ink; ctx.lineWidth = 3; ctx.stroke();
          }
        }
        ctx.setLineDash([14, 12]); D.line(ctx, HW, 90, HW, h, 4, D.COL.grey); ctx.setLineDash([]);
        const f = D.clamp(1 - t / DUR, 0, 1);
        D.rect(ctx, w / 2 - 80, 28, 160, 22, D.COL.white, { r: 11, lw: 4 });
        if (f > 0.02) D.rect(ctx, w / 2 - 76, 32, 152 * f, 14, f < 0.25 ? D.COL.red : D.COL.green, { r: 7, lw: 0 });
        if (t < 3) D.text(ctx, 'Tøff muldvarpene! Gull = 3 poeng', w / 2, h - 30, { size: 30, stroke: D.COL.paper });
        if (over) D.sticker(ctx, 'Tiden er ute!', w / 2, h / 2, D.COL.yellow, 52);
      },
    };
  },
};
