import * as D from '../core/doodle.js';

// Knivkast: take turns throwing into a rotating log. Hit a knife already stuck in it and you lose.
export default {
  create(api) {
    const { w, h, input, sfx, rng } = api;
    const LX = 640, LY = 330, LR = 130, GAP = 0.2, TURN = 2.6;
    const TAU = Math.PI * 2;
    const ph = rng.range(0, 6), f = rng.range(0.7, 1.3), dir0 = rng.sign(), base = rng.range(1.6, 2.2);
    const wrap = (a) => { a %= TAU; if (a < 0) a += TAU; return a; };
    const diff = (a, b) => { const d = Math.abs(wrap(a) - wrap(b)); return Math.min(d, TAU - d); };
    const knives = []; // {a (log-local angle), o (-1 = pre-stuck)}
    let rot = 0, t = 0, turn = api.firstPlayer, turnT = 0, fly = null, wait = 0, done = false, endT = 0, loser = -1, falling = null, pop = 0, thrown = [0, 0];
    for (let k = 0; k < 3; k++) { let a; do { a = rng.range(0, TAU); } while (knives.some((q) => diff(q.a, a) < 0.7)); knives.push({ a, o: -1 }); }
    const speed = () => dir0 * (base + 1.2 * Math.sin(t * f + ph) + knives.length * 0.04);

    function throwKnife() {
      fly = { y: 650 }; turnT = 0; sfx('whoosh', { pitch: 1.1 });
    }
    function land() {
      const la = Math.PI / 2 - rot; // log-local angle of the bottom point
      fly = null;
      if (knives.some((q) => diff(q.a, la) < GAP)) {
        done = true; loser = turn; falling = { x: LX, y: LY + LR, vx: rng.range(-200, 200), vy: -300, r: 0 };
        sfx('bonk'); sfx('buzz'); return;
      }
      knives.push({ a: la, o: turn }); thrown[turn]++; pop = 1;
      sfx('hit', { pitch: 1 + knives.length * 0.03 }); sfx('blip');
      wait = 0.45;
    }

    let aiT = 0, aiKey = -1, aiMode = 0, aiNoise = 0, aiSent = -9, aiTime = 0;
    const lvl = Math.min(1, (api.level ?? 0.2) / 0.5);
    return {
      ai(dt) {
        aiTime += dt;
        if (done || turn !== 1 || fly || wait > 0) { aiT = 0; return; }
        if (aiKey !== knives.length) {
          aiKey = knives.length;
          const r = rng();
          aiMode = r < (1 - lvl) ** 2.6 * 0.9 ? 2 : r < (1 - lvl) ** 2.6 * 0.9 + 0.12 + (1 - lvl) * 0.15 ? 1 : 0; // 2 = blunder, 1 = blind throw, 0 = careful
          aiNoise = rng.range(-1, 1) * (0.03 + (1 - lvl) * 0.3);
        }
        aiT += dt;
        if (aiT < (aiMode === 2 ? 0.4 : 0.5 + (1 - lvl) * 1.0) || aiTime - aiSent < 0.9) return;
        const lag = (input.cpuLag || 0) * (aiMode === 2 ? 1 : 0.4 + 0.6 * lvl) + 0.11;
        const la = Math.PI / 2 - (rot + speed() * lag) + (aiMode === 2 ? 0 : aiNoise);
        let m = Math.PI; for (const q of knives) m = Math.min(m, diff(q.a, la));
        if (aiMode === 1 || (aiMode !== 2 && turnT > TURN - 0.5) || (aiMode === 0 && m > GAP + 0.12) || (aiMode === 2 && m < GAP - 0.04)) { aiSent = aiTime; input.pulse(1); }
      },
      update(dt) {
        t += dt; pop = Math.max(0, pop - dt * 4);
        if (!done) rot += speed() * dt;
        if (done) {
          endT += dt;
          if (falling) { falling.vy += 1600 * dt; falling.x += falling.vx * dt; falling.y += falling.vy * dt; falling.r += dt * 8; }
          if (endT > 1.4 && loser >= -1) { const l = loser; loser = -9; api.roundOver(1 - l); }
          return;
        }
        if (fly) { fly.y -= 1800 * dt; if (fly.y <= LY + LR) land(); return; }
        if (wait > 0) { wait -= dt; if (wait <= 0) { turn = 1 - turn; turnT = 0; sfx('tick', { pitch: 1.4 }); } return; }
        turnT += dt;
        if (input.p[turn].pressed || turnT > TURN) throwKnife();
      },
      draw(ctx) {
        D.paper(ctx, w, h);
        // table
        D.rect(ctx, -20, 600, w + 40, 140, '#e2b98a', { r: 0, lw: 5 });
        // stand
        D.poly(ctx, [[LX - 60, 640], [LX, LY + 20], [LX + 60, 640]], '#c9a27a', { lw: 5 });
        // log
        ctx.save(); ctx.translate(LX, LY); ctx.rotate(rot);
        const sc = 1 + pop * 0.04;
        ctx.scale(sc, sc);
        D.circle(ctx, 0, 0, LR, '#d9a066', { lw: 6 });
        D.circle(ctx, 0, 0, LR * 0.7, null, { lw: 3, stroke: '#a8733f' });
        D.circle(ctx, 0, 0, LR * 0.4, null, { lw: 3, stroke: '#a8733f' });
        D.circle(ctx, 0, 0, LR * 0.12, '#a8733f', { lw: 3 });
        ctx.restore();
        // eyes on the log (static, looking at active player)
        const knifeAt = (a, col, extra = 0) => {
          ctx.save(); ctx.translate(LX, LY); ctx.rotate(rot + a);
          D.rect(ctx, LR - 14 + extra, -5, 70, 10, D.COL.grey, { r: 4, lw: 3 });
          D.rect(ctx, LR + 54 + extra, -9, 40, 18, col, { r: 8, lw: 4 });
          ctx.restore();
        };
        for (const q of knives) knifeAt(q.a, q.o < 0 ? D.COL.grey : D.PCOL[q.o]);
        // flying / held knife
        const ky = fly ? fly.y : 650;
        if (!falling) {
          ctx.save(); ctx.translate(LX, ky); ctx.rotate(-Math.PI / 2);
          D.rect(ctx, 0, -5, 70, 10, D.COL.grey, { r: 4, lw: 3 });
          D.rect(ctx, 66, -9, 40, 18, D.PCOL[turn], { r: 8, lw: 4 });
          ctx.restore();
        } else {
          ctx.save(); ctx.translate(falling.x, falling.y); ctx.rotate(falling.r);
          D.rect(ctx, -35, -5, 70, 10, D.COL.grey, { r: 4, lw: 3 });
          D.rect(ctx, 30, -9, 40, 18, D.PCOL[turn], { r: 8, lw: 4 });
          ctx.restore();
          D.sticker(ctx, 'AUTSJ!', LX, LY + 10, D.COL.red, 80, 0.06);
        }
        // contestants
        for (let i = 0; i < 2; i++) {
          const x = i ? 1040 : 240, act = turn === i && !done, bob = act ? Math.abs(Math.sin(t * 6)) * 14 : 0;
          D.shadow(ctx, x, 640, 60);
          D.blob(ctx, x, 570 - bob, 62, D.PCOL[i], { pat: D.PPAT[i], look: [LX, LY], lw: 5, sy: act ? 1.05 : 1 });
          D.text(ctx, `${thrown[i]} kast`, x, 665, { size: 26 });
        }
        // turn indicator
        if (!done) {
          const x = turn ? 1040 : 240;
          D.sticker(ctx, `Din tur, ${api.names[turn]}!`, x, 440, D.PCOL[turn], 34, turn ? 0.05 : -0.05);
          const frac = Math.max(0, 1 - turnT / TURN);
          D.rect(ctx, x - 90, 480, 180, 16, D.COL.white, { r: 8, lw: 3 });
          D.rect(ctx, x - 88, 482, Math.max(6, 176 * frac), 12, frac < 0.3 ? D.COL.red : D.COL.green, { r: 6, lw: 0 });
        }
        D.text(ctx, 'Ikke treff en kniv!', LX, 100, { size: 30 });
      },
    };
  },
};
