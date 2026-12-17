import * as D from '../core/doodle.js';

// Froskeslaget: press = tongue toward the nearest fly. Tongues can steal flies that are being reeled in.
export default {
  create(api) {
    const { w, h, input, sfx, rng } = api;
    const MAXLEN = 640, TIME = 30, EXTRA = 15;
    const pad = [{ x: 190, y: 570 }, { x: w - 190, y: 570 }];
    const mouth = (i) => ({ x: pad[i].x, y: pad[i].y - 34 });
    // identical fly pattern for both players: pure function of time
    const flies = [];
    for (let n = 0; n < 7; n++) flies.push({
      fx: rng.range(300, w - 300), fy: rng.range(240, 340), ax: rng.range(120, 300), ay: rng.range(50, 120),
      w1: rng.range(0.5, 1.1), w2: rng.range(0.8, 1.6), p1: rng.range(0, 6.28), p2: rng.range(0, 6.28),
      back: -1, respawn: 0, carrier: -1,
    });
    const fpos = (f, tt) => ({ x: f.fx + f.ax * Math.sin(f.w1 * tt + f.p1), y: f.fy + f.ay * Math.sin(f.w2 * tt + f.p2) });
    const tg = [0, 1].map(() => ({ state: 'idle', ang: 0, len: 0, fly: -1, cd: 0 }));
    const score = [0, 0];
    let t = 0, fin = null, finT = 0, over = false, pops = [];

    const posOf = (f, idx) => {
      if (f.carrier >= 0) { const m = mouth(f.carrier), g = tg[f.carrier]; return { x: m.x + Math.cos(g.ang) * g.len, y: m.y + Math.sin(g.ang) * g.len }; }
      void idx; return fpos(f, t);
    };
    const alive = (f) => t >= f.respawn;

    function shoot(i) {
      const m = mouth(i); let best = -1, bd = 1e9, bp = null;
      flies.forEach((f, k) => {
        if (!alive(f) || f.carrier === i) return;
        const p0 = posOf(f, k), d0 = D.dist(m.x, m.y, p0.x, p0.y);
        const lead = f.carrier >= 0 ? t : t + d0 / 1500 * 0.9;
        const p = f.carrier >= 0 ? p0 : fpos(f, lead), d = D.dist(m.x, m.y, p.x, p.y);
        if (d < MAXLEN * 0.95 && d < bd) { bd = d; best = k; bp = p; }
      });
      const g = tg[i];
      g.ang = best >= 0 ? Math.atan2(bp.y - m.y, bp.x - m.x) : Math.atan2(300 - m.y, w / 2 - m.x);
      g.state = 'out'; g.len = 0; g.fly = -1;
      sfx('whoosh', { pitch: i ? 1.25 : 1.05 });
    }

    let aiT = 0;
    return {
      // Computer opponent (player 2): shoot the tongue when a fly is in range, after a reaction delay.
      ai(dt) {
        if (fin !== null) return;
        const g = tg[1], m = mouth(1), lvl = D.clamp(api.level / 0.5, 0, 1);
        aiT -= dt;
        if (g.state !== 'idle' || g.cd > 0) return;
        let ok = false;
        flies.forEach((f, k) => {
          if (!alive(f) || f.carrier === 1) return;
          const p = posOf(f, k);
          if (D.dist(m.x, m.y, p.x, p.y) < MAXLEN * (0.7 + 0.1 * lvl)) ok = true;
        });
        if (!ok) { aiT = (1 - lvl) * 0.3 + 0.2; return; }
        if (aiT <= 0) { input.pulse(1); aiT = 0.65 + (1 - lvl) * 0.15 + rng.range(0, 0.3); }
      },
      update(dt) {
        t += dt;
        pops = pops.filter((p) => (p.l -= dt) > 0);
        if (fin !== null) { finT += dt; if (finT > 1 && !over) { over = true; api.roundOver(fin); } return; }
        for (let i = 0; i < 2; i++) {
          const g = tg[i], m = mouth(i);
          g.cd = Math.max(0, g.cd - dt);
          if (input.p[i].pressed && g.state === 'idle' && g.cd <= 0) shoot(i);
          if (g.state === 'out') {
            g.len += 1500 * dt;
            const tx = m.x + Math.cos(g.ang) * g.len, ty = m.y + Math.sin(g.ang) * g.len;
            for (let k = 0; k < flies.length; k++) {
              const f = flies[k];
              if (!alive(f) || f.carrier === i) continue;
              const p = posOf(f, k);
              if (D.dist(tx, ty, p.x, p.y) < 32) {
                if (f.carrier >= 0) { tg[f.carrier].fly = -1; sfx('bonk', { pitch: 1.3 }); pops.push({ x: p.x, y: p.y - 20, s: 'Stjålet!', l: 0.9 }); }
                f.carrier = i; g.fly = k; g.state = 'back'; sfx('blip', { pitch: 1.4 });
                break;
              }
            }
            if (g.state === 'out' && g.len >= MAXLEN) { g.state = 'back'; sfx('tick'); }
          } else if (g.state === 'back') {
            g.len -= 1100 * dt;
            if (g.len <= 0) {
              g.len = 0; g.state = 'idle'; g.cd = 0.12;
              if (g.fly >= 0 && flies[g.fly].carrier === i) {
                const f = flies[g.fly]; f.carrier = -1; f.respawn = t + 1.4;
                score[i]++; sfx('coin', { pitch: i ? 1.1 : 1 }); sfx('splash', { vol: 0.3 });
                pops.push({ x: m.x, y: m.y - 50, s: '+1', l: 0.8 });
              } else if (g.fly < 0) { /* miss */ }
              g.fly = -1;
            }
          }
        }
        if (t >= TIME && (score[0] !== score[1] || t >= TIME + EXTRA)) {
          fin = score[0] === score[1] ? -1 : score[0] > score[1] ? 0 : 1; sfx('win', { vol: 0.5 });
        }
      },
      draw(ctx) {
        D.paper(ctx, w, h);
        D.rect(ctx, 20, 84, w - 40, h - 104, '#bfeaf0', { r: 40, lw: 6 });
        for (let k = 0; k < 10; k++) D.circle(ctx, 120 + k * 120 + Math.sin(t + k) * 10, 520 + (k % 3) * 50, 22 + (k % 2) * 8, null, { lw: 3, stroke: 'rgba(255,255,255,.9)' });
        // reeds
        for (const x of [60, w - 60]) for (let k = 0; k < 3; k++) { D.line(ctx, x + k * 14, 640, x + k * 14 + Math.sin(t + k) * 6, 520 - k * 20, 6, D.COL.green); D.circle(ctx, x + k * 14 + Math.sin(t + k) * 6, 515 - k * 20, 9, D.COL.brown, { lw: 3, ry: 16 }); }
        // pads
        pad.forEach((p, i) => {
          D.circle(ctx, p.x, p.y + 4, 100, D.COL.green, { lw: 5, ry: 42 });
          D.line(ctx, p.x, p.y + 4, p.x + (i ? -100 : 100), p.y - 6, 5);
        });
        // timer + scores
        const left = Math.max(0, Math.ceil(TIME - t));
        D.text(ctx, t >= TIME ? 'GULLFLUE!' : String(left), w / 2, 56, { size: t >= TIME ? 40 : 56, color: left <= 5 ? D.COL.red : D.COL.ink });
        D.text(ctx, String(score[0]), 300, 130, { size: 110, color: 'rgba(255,178,56,.8)', stroke: D.COL.ink, sw: 8 });
        D.text(ctx, String(score[1]), w - 300, 130, { size: 110, color: 'rgba(142,108,255,.8)', stroke: D.COL.ink, sw: 8 });
        // flies
        flies.forEach((f, k) => {
          if (!alive(f)) return;
          const p = posOf(f, k), jx = Math.sin(t * 40 + k) * 3, jy = Math.cos(t * 33 + k * 2) * 3;
          const x = p.x + jx, y = p.y + jy, flap = Math.sin(t * 60 + k) * 4;
          D.circle(ctx, x - 9, y - 10, 9, 'rgba(255,255,255,.9)', { lw: 2, ry: 6 + flap });
          D.circle(ctx, x + 9, y - 10, 9, 'rgba(255,255,255,.9)', { lw: 2, ry: 6 - flap });
          D.circle(ctx, x, y, 10, f.carrier >= 0 ? D.COL.red : D.COL.ink, { lw: 3 });
          D.circle(ctx, x + 4, y - 2, 2.5, D.COL.white, { lw: 0 });
        });
        // tongues + frogs
        for (let i = 0; i < 2; i++) {
          const g = tg[i], m = mouth(i), p = pad[i];
          if (g.len > 0) {
            const tx = m.x + Math.cos(g.ang) * g.len, ty = m.y + Math.sin(g.ang) * g.len;
            D.line(ctx, m.x, m.y, tx, ty, 16, D.COL.ink);
            D.line(ctx, m.x, m.y, tx, ty, 9, D.COL.pink);
            D.circle(ctx, tx, ty, 13, D.COL.pink, { lw: 4 });
          }
          const sq = g.state === 'out' ? 1.15 : 1;
          const look = g.len > 0 ? [m.x + Math.cos(g.ang) * 100, m.y + Math.sin(g.ang) * 100] : [w / 2, 300];
          D.shadow(ctx, p.x, p.y + 18, 54, 16);
          D.blob(ctx, p.x, p.y - 22, 52, D.PCOL[i], { pat: D.PPAT[i], sx: 1.15, sy: 0.9 * sq, look });
          // mouth
          ctx.beginPath(); ctx.arc(p.x, p.y - 6, 22, 0.1, Math.PI - 0.1); ctx.strokeStyle = D.COL.ink; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.stroke();
          for (const s of [-1, 1]) D.circle(ctx, p.x + s * 48, p.y + 6, 14, D.PCOL[i], { lw: 4, ry: 10 });
        }
        for (const q of pops) D.text(ctx, q.s, q.x, q.y - (0.9 - q.l) * 40, { size: 36, color: D.COL.ink, stroke: D.COL.white });
        if (fin !== null) D.sticker(ctx, fin === -1 ? 'LIKT!' : 'FERDIG!', w / 2, h / 2, D.COL.yellow, 90, -0.07);
      },
    };
  },
};
