import * as D from '../core/doodle.js';

// Rhythm duel at 120 BPM. Same seeded notes on both stages; each player has a left and a right lane.
export default {
  create(api) {
    const { w, h, input, sfx, rng } = api;
    const SPB = 0.5, LEAD = 2.5, NB = 80, FALL = 1.5, HIT_Y = 540, TOP_Y = 120, WIN = 0.17, PERF = 0.07;
    const END = LEAD + NB * SPB + 1.2, HW = w / 2;
    const notes = [];
    for (let b = 0; b < NB; b++) {
      const r = rng();
      if (b % 4 === 0 || r < 0.55) notes.push({ t: LEAD + b * SPB, lane: rng.int(0, 1) });
      if (b > 8 && rng() < 0.18) notes.push({ t: LEAD + (b + 0.5) * SPB, lane: rng.int(0, 1) });
    }
    notes.sort((a, c) => a.t - c.t);
    const pl = [0, 1].map(() => ({ score: 0, combo: 0, best: 0, st: notes.map(() => 0), pops: [], bounce: 0, lastMiss: -9, hurt: 0 }));
    let t = 0, lastBeat = -1, over = false, endT = 0, closed = false;
    const laneX = (i, l) => i * HW + HW / 2 + (l ? 105 : -105);
    const ny = (n) => HIT_Y - (n.t - t) / FALL * (HIT_Y - TOP_Y);

    function press(i, lane) {
      const p = pl[i]; let best = -1, bd = 9;
      for (let k = 0; k < notes.length; k++) {
        const n = notes[k]; if (n.lane !== lane || p.st[k]) continue;
        const d = Math.abs(n.t - t); if (d < bd) { bd = d; best = k; }
        if (n.t > t + 0.3) break;
      }
      if (best >= 0 && bd <= WIN) {
        p.st[best] = 1; p.combo++; p.best = Math.max(p.best, p.combo);
        const perfect = bd <= PERF;
        p.score += (perfect ? 100 : 60) + Math.min(p.combo, 10) * 5;
        p.pops.push({ x: laneX(i, lane), t: 0, s: perfect ? 'Perfekt!' : 'Bra!', c: perfect ? D.COL.yellow : D.COL.teal });
        sfx('blip', { pitch: lane ? 1.5 : 1.12 + (perfect ? 0.1 : 0) });
        if (perfect && p.combo % 8 === 0) sfx('coin');
      } else {
        p.score = Math.max(0, p.score - 20); p.combo = 0; p.hurt = 0.3;
        p.pops.push({ x: laneX(i, lane), t: 0, s: 'Bom!', c: D.COL.red });
        sfx('buzz', { vol: 0.3, pitch: 1.2 });
      }
    }

    const plan = new Map();
    let sentThisFrame = 0;
    return {
      // Computer (player 2): presses each note at its time plus a level-scaled timing error; sometimes misses on purpose.
      ai() {
        if (over) return;
        const lvl = api.level / 0.5, lag = input.cpuLag || 0;
        for (let k = 0; k < notes.length; k++) {
          const n = notes[k]; if (n.t > t + 0.3 + lag) break;
          if (!plan.has(k)) plan.set(k, { at: n.t - lag + (api.rng() - 0.5) * 2 * (0.03 + (1 - lvl) * 0.1), skip: api.rng() < 0.935 - 0.055 * lvl, done: false });
          const pl2 = plan.get(k);
          if (pl2.done || t < pl2.at) continue;
          pl2.done = true;
          if (!pl2.skip) { input.pulse(1, n.lane ? 'right' : 'left'); break; }
        }
      },
      update(dt) {
        t += dt;
        if (over) { endT += dt; if (endT > 1 && !closed) { closed = true; api.roundOver(pl[0].score === pl[1].score ? -1 : pl[0].score > pl[1].score ? 0 : 1); } return; }
        const beat = Math.floor(t / SPB);
        if (beat !== lastBeat && t < END - 1) {
          lastBeat = beat;
          sfx('tick', { pitch: beat % 4 === 0 ? 1.6 : 1.1, vol: 0.4 });
          if (beat % 2 === 0) sfx('bonk', { pitch: 0.35, vol: 0.35 });
          pl.forEach((p) => { p.bounce = 1; });
        }
        pl.forEach((p, i) => {
          const q = input.p[i];
          p.bounce = Math.max(0, p.bounce - dt * 4); p.hurt = Math.max(0, p.hurt - dt);
          if (q.leftPressed) press(i, 0);
          if (q.rightPressed) press(i, 1);
          for (let k = 0; k < notes.length; k++) {
            if (notes[k].t > t) break;
            if (!p.st[k] && t > notes[k].t + WIN) {
              p.st[k] = 2; p.combo = 0;
              if (t - p.lastMiss > 0.6) sfx('bonk', { pitch: 0.6, vol: 0.25 });
              p.lastMiss = t;
              p.pops.push({ x: laneX(i, notes[k].lane), t: 0, s: 'Bom', c: D.COL.grey });
            }
          }
          p.pops.forEach((o) => { o.t += dt; }); p.pops = p.pops.filter((o) => o.t < 0.7);
        });
        if (t >= END) { over = true; sfx('go'); }
      },
      draw(ctx) {
        D.paper(ctx, w, h);
        const beatT = (t / SPB) % 1, pulse = Math.pow(1 - beatT, 3);
        const cols = [D.COL.pink, D.COL.yellow, D.COL.teal, '#c9b8ff'];
        for (let i = 0; i < 2; i++) {
          const p = pl[i], x0 = i * HW;
          D.rect(ctx, x0 + 24, 100, HW - 48, 600, '#fff7fb', { r: 26, lw: 5 });
          // floor tiles
          ctx.save(); ctx.beginPath(); ctx.rect(x0 + 28, TOP_Y - 6, HW - 56, 580); ctx.clip();
          for (let r = 0; r < 12; r++) for (let c = 0; c < 6; c++) {
            ctx.globalAlpha = 0.16 + 0.2 * pulse * ((r + c) % 2);
            ctx.fillStyle = cols[(r + c + Math.floor(t / SPB)) % 4];
            ctx.fillRect(x0 + 28 + c * ((HW - 56) / 6), TOP_Y - 6 + r * 48, (HW - 56) / 6 - 2, 46);
          }
          ctx.restore(); ctx.globalAlpha = 1;
          // targets
          for (let l = 0; l < 2; l++) {
            const x = laneX(i, l);
            D.line(ctx, x, TOP_Y, x, HIT_Y, 3, 'rgba(43,37,64,.18)');
            D.circle(ctx, x, HIT_Y, 38 + pulse * 4, 'rgba(255,255,255,.7)', { lw: 5, stroke: D.PCOL[i] });
            arrow(ctx, x, HIT_Y, l, 'rgba(43,37,64,.25)', 0);
          }
          // notes
          notes.forEach((n, k) => {
            if (p.st[k] === 1) return;
            const y = ny(n); if (y < TOP_Y - 30 || y > HIT_Y + 90) return;
            ctx.globalAlpha = p.st[k] === 2 ? 0.35 : 1;
            arrow(ctx, laneX(i, n.lane), y, n.lane, D.PCOL[i], 1);
            ctx.globalAlpha = 1;
          });
          // pops
          p.pops.forEach((o) => D.text(ctx, o.s, o.x, HIT_Y - 60 - o.t * 70, { size: 30, color: o.c, stroke: D.COL.ink, sw: 6 }));
          // dancer
          const bx = x0 + HW / 2, sq = 1 + p.bounce * 0.12;
          D.shadow(ctx, bx, 676, 40);
          D.blob(ctx, bx, 636 - p.bounce * 10, 36, D.PCOL[i], { pat: D.PPAT[i], sx: 1 / sq, sy: sq, look: [bx + Math.sin(t * 3) * 60, 560], seed: i, rot: Math.sin(t * Math.PI) * 0.15 });
          D.text(ctx, String(p.score), x0 + HW / 2, 82, { size: 56, color: D.PCOL[i], stroke: D.COL.ink, sw: 9 });
          if (p.combo > 2) D.text(ctx, `${p.combo} på rad!`, x0 + HW / 2, 590, { size: 28, color: D.COL.ink, stroke: D.COL.paper });
        }
        // disco ball
        D.line(ctx, w / 2, 0, w / 2, 38, 3);
        D.circle(ctx, w / 2, 62, 28 + pulse * 3, D.COL.grey, { lw: 4 });
        for (let k = 0; k < 4; k++) D.line(ctx, w / 2 - 20, 48 + k * 9, w / 2 + 20, 48 + k * 9, 2, D.COL.white);
        D.line(ctx, w / 2, 36, w / 2, 90, 2, D.COL.white);
        if (t < LEAD) D.text(ctx, 'Gjør deg klar…', w / 2, h / 2 - 60, { size: 36, stroke: D.COL.paper });
        if (over) D.sticker(ctx, 'Siste tone!', w / 2, h / 2, D.COL.yellow, 52);
      },
    };
    function arrow(ctx, x, y, l, fill, ink) {
      const s = l ? 1 : -1;
      D.poly(ctx, [[x + s * 26, y], [x - s * 4, y - 26], [x - s * 4, y - 11], [x - s * 24, y - 11], [x - s * 24, y + 11], [x - s * 4, y + 11], [x - s * 4, y + 26]], fill, { lw: ink ? 4 : 0, seed: l });
    }
  },
};
