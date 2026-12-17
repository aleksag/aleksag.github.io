import * as D from '../core/doodle.js';

// Coin rain: same falling sequence on both halves. Catch coins, dodge anvils.
export default {
  create(api) {
    const { w, h, input, sfx, rng } = api;
    const DUR = 30, BY = 600, FLOOR = 668, HW = w / 2;
    const items = [];
    for (let tt = 1.0; tt < DUR - 1.2;) {
      const r = rng(), kind = r < 0.27 ? 'anvil' : r < 0.39 ? 'gem' : 'coin';
      items.push({ t: tt, x: rng.range(0.08, 0.92), v: rng.range(340, 520) * (1 + tt / DUR * 0.25), kind });
      tt += rng.range(0.25, 0.55) * (1 - tt / DUR * 0.35);
    }
    const iy = (it, t) => 100 + (t - it.t) * it.v;
    const pl = [0, 1].map((i) => ({ x: i * HW + HW / 2, v: 0, stun: 0, score: 0, streak: 0, done: new Set(), sq: 0, flash: 0 }));
    let t = 0, over = false, endT = 0, closed = false;
    const ix = (it, i) => i * HW + 50 + it.x * (HW - 100);

    const rolls = new Map();
    const roll = (k) => { if (!rolls.has(k)) rolls.set(k, [api.rng(), api.rng()]); return rolls.get(k); };
    return {
      // Computer (player 2): move toward the soonest reachable coin, away from anvils. Awareness/reaction scale with level.
      ai() {
        if (over) return;
        const p = pl[1], lvl = api.level / 0.5, react = (1 - lvl) * 0.5;
        if (p.stun > 0) { input.drive(1, { left: false, right: false }); return; }
        const anv = [], cand = [];
        for (let k = 0; k < items.length; k++) {
          const it = items[k]; if (t < it.t) break; if (p.done.has(k)) continue;
          const y = iy(it, t); if (y > BY + 50 || t - it.t < react) continue;
          const [r1, r2] = roll(k), x = ix(it, 1) + (r1 * 7 % 1 - 0.5) * 2 * (1 - lvl) * 90, ta = Math.max(0, (BY - y) / it.v);
          if (it.kind === 'anvil') { if (r2 < 0.45 * lvl) anv.push([x, ta]); else if (r1 < 1 - 0.6 * lvl) cand.push({ x, ta, gem: false, fool: true }); }
          else if (r1 >= 0.8 - 0.1 * lvl) cand.push({ x: r2 < Math.max(0, 0.95 - 2.2 * lvl) ? D.clamp(2 * p.x - x, HW + 48, w - 48) : x, ta, gem: it.kind === 'gem' });
        }
        const bad = (x, ta) => anv.some(([ax, at]) => Math.abs(ax - x) < 90 && Math.abs(at - ta) < 0.35);
        let want = p.x;
        cand.sort((a, b) => a.ta - b.ta);
        for (const c of cand) if (Math.abs(c.x - p.x) <= 520 * c.ta + 40 && (c.fool || !bad(c.x, c.ta))) { want = c.x; break; }
        const threat = anv.find(([ax, at]) => at < 0.8 && Math.abs(ax - want) < 90);
        if (threat) { const ax = threat[0]; want = ax > 960 ? ax - 130 : ax < 700 ? ax + 130 : (p.x < ax ? ax - 130 : ax + 130); want = D.clamp(want, HW + 48, w - 48); }
        const dx = want - p.x, thr = 14 + Math.abs(p.v) / 13;
        const duty = api.rng() < 0.45 + 0.15 * lvl;
        input.drive(1, { left: duty && dx < -thr, right: duty && dx > thr });
      },
      update(dt) {
        t += dt;
        if (over) { endT += dt; if (endT > 1.1 && !closed) { closed = true; api.roundOver(pl[0].score === pl[1].score ? -1 : pl[0].score > pl[1].score ? 0 : 1); } return; }
        pl.forEach((p, i) => {
          const q = input.p[i];
          p.stun = Math.max(0, p.stun - dt); p.sq = Math.max(0, p.sq - dt * 4); p.flash = Math.max(0, p.flash - dt);
          const dir = (q.right ? 1 : 0) - (q.left ? 1 : 0);
          if (p.stun > 0) p.v *= Math.exp(-10 * dt);
          else if (dir) p.v += dir * 3400 * dt;
          else p.v *= Math.exp(-13 * dt);
          p.v = D.clamp(p.v, -640, 640);
          p.x = D.clamp(p.x + p.v * dt, i * HW + 48, i * HW + HW - 48);
          if (p.x <= i * HW + 48 || p.x >= i * HW + HW - 48) p.v = 0;
          for (let k = 0; k < items.length; k++) {
            const it = items[k]; if (p.done.has(k)) continue;
            if (t < it.t) break;
            const y = iy(it, t);
            if (y > BY - 8 && y < BY + 44 && Math.abs(ix(it, i) - p.x) < 60) {
              p.done.add(k); p.sq = 1;
              if (it.kind === 'anvil') {
                p.score = Math.max(0, p.score - 2); p.stun = 1.0; p.streak = 0; p.flash = 0.5; sfx('bonk'); sfx('buzz', { vol: 0.5 });
              } else {
                const v = it.kind === 'gem' ? 3 : 1; p.score += v; p.streak++;
                sfx('coin', { pitch: Math.min(1.8, 0.9 + p.streak * 0.06) });
              }
            } else if (y > FLOOR) {
              p.done.add(k);
              if (it.kind === 'anvil') sfx('tick', { pitch: 0.5, vol: 0.2 });
            }
          }
        });
        if (t >= DUR) { over = true; sfx('go'); }
      },
      draw(ctx) {
        D.paper(ctx, w, h);
        ctx.fillStyle = 'rgba(255,178,56,.12)'; ctx.fillRect(0, 0, HW, h);
        ctx.fillStyle = 'rgba(142,108,255,.12)'; ctx.fillRect(HW, 0, HW, h);
        ctx.setLineDash([14, 12]); D.line(ctx, HW, 0, HW, h, 4, D.COL.grey); ctx.setLineDash([]);
        for (let i = 0; i < 2; i++) {
          D.rect(ctx, i * HW + 12, FLOOR + 4, HW - 24, 40, '#e2b98a', { r: 12, lw: 4 });
          const p = pl[i];
          // items
          items.forEach((it, k) => {
            if (t < it.t || p.done.has(k)) return;
            const y = iy(it, t), x = ix(it, i);
            if (y > FLOOR + 20) return;
            ctx.globalAlpha = D.clamp((y - 100) / 40 + 0.2, 0, 1);
            if (it.kind === 'anvil') {
              D.shadow(ctx, x, FLOOR + 22, 14 + 22 * D.clamp(y / FLOOR, 0, 1), 6);
              D.poly(ctx, [[x - 30, y - 16], [x + 32, y - 16], [x + 18, y + 2], [x + 14, y + 20], [x + 26, y + 26], [x - 26, y + 26], [x - 14, y + 20], [x - 14, y + 2]], D.COL.grey, { lw: 4 });
              D.line(ctx, x - 20, y - 8, x + 18, y - 8, 4, D.COL.white);
            } else if (it.kind === 'gem') {
              D.star(ctx, x, y, 26, D.COL.teal, { lw: 4, seed: k });
            } else {
              D.circle(ctx, x, y, 20, D.COL.yellow, { lw: 4, seed: k });
              D.circle(ctx, x, y, 11, null, { lw: 3, stroke: D.COL.orange });
            }
            ctx.globalAlpha = 1;
          });
          // player
          const sq = 1 + p.sq * 0.2;
          let near = null;
          for (let k = 0; k < items.length; k++) { const it = items[k]; if (t < it.t) break; if (p.done.has(k)) continue; const y = iy(it, t); if (y > 120 && y < BY && (!near || y > near[1])) near = [ix(it, i), y]; }
          const look = near ? near : [p.x + p.v, BY - 200];
          D.shadow(ctx, p.x, FLOOR + 14, 46);
          D.blob(ctx, p.x, BY - 14, 40, D.PCOL[i], { pat: D.PPAT[i], sx: 1 / sq, sy: sq, look, seed: i, rot: p.v * 0.0003 });
          D.poly(ctx, [[p.x - 56, BY + 6], [p.x + 56, BY + 6], [p.x + 40, BY + 46], [p.x - 40, BY + 46]], '#e9c48f', { lw: 4 });
          D.line(ctx, p.x - 30, BY + 22, p.x + 30, BY + 22, 3, D.COL.brown);
          if (p.stun > 0) for (let s = 0; s < 3; s++) { const a = t * 6 + s * 2.1; D.star(ctx, p.x + Math.cos(a) * 44, BY - 70 + Math.sin(a) * 12, 10, D.COL.yellow, { lw: 2 }); }
          D.text(ctx, String(p.score), i * HW + HW / 2, 120, { size: 64, color: D.PCOL[i], stroke: D.COL.ink, sw: 9 });
          if (p.flash > 0) D.text(ctx, '-2', p.x, BY - 90, { size: 44, color: D.COL.red, stroke: D.COL.paper });
        }
        // timer bar
        const f = D.clamp(1 - t / DUR, 0, 1);
        D.rect(ctx, w / 2 - 110, 28, 220, 24, D.COL.white, { r: 12, lw: 4 });
        if (f > 0.02) D.rect(ctx, w / 2 - 106, 32, 212 * f, 16, f < 0.25 ? D.COL.red : D.COL.green, { r: 8, lw: 0 });
        if (t < 3) D.text(ctx, 'Fang myntene – unngå ambolter!', w / 2, h / 2 - 40, { size: 34, stroke: D.COL.paper });
        if (over) D.sticker(ctx, 'Tiden er ute!', w / 2, h / 2, D.COL.yellow, 52);
      },
    };
  },
};
