import * as D from '../core/doodle.js';

// Reflex duel: wait for the cuckoo clock, then grab the last cake first.
export default {
  create(api) {
    const { w, h, input, sfx, rng } = api;
    let t = 0, chimeAt = 1.6 + rng() * 3.2, chimed = false, done = false, endT = 0, winner = null, early = null;
    const hand = [0, 0]; // 0..1 reach
    const reach = [false, false];
    // Computer: reacts after a human-ish delay; weaker levels sometimes jump the gun.
    const lv = Math.max(0, Math.min(1, api.level / 0.5));
    const cpuAt = api.rng() < 0.1 + (1 - lv) * 0.85 ? api.rng.range(0.02, 0.35) : chimeAt + 0.7 - 0.5 * lv + api.rng() * 0.3;
    return {
      ai() { if (!done && t >= cpuAt) api.input.pulse(1); },
      update(dt) {
        t += dt;
        if (!chimed && t >= chimeAt) { chimed = true; sfx('coin', { pitch: 0.7 }); sfx('go'); }
        if (!done && input.p[0].pressed && input.p[1].pressed) { // same frame = fair draw
          done = true; winner = -1; reach[0] = reach[1] = true; sfx('bonk');
        }
        if (!done && chimed && t > chimeAt + 6) { done = true; winner = -1; }
        for (let i = 0; i < 2; i++) {
          if (!done && input.p[i].pressed) {
            reach[i] = true; sfx('whoosh');
            if (!chimed) { done = true; early = i; winner = 1 - i; sfx('buzz'); }
            else { done = true; winner = i; sfx('bonk'); }
          }
          hand[i] += ((reach[i] ? 1 : 0) - hand[i]) * Math.min(1, dt * 14);
        }
        if (done) { endT += dt; if (endT > 0.9 && winner !== 'x') { const wi = winner; winner = 'x'; api.roundOver(wi); } }
      },
      draw(ctx) {
        D.paper(ctx, w, h);
        // table
        D.rect(ctx, 0, h * 0.62, w, h * 0.38, '#e2b98a', { r: 0, lw: 5 });
        // cuckoo clock on the wall
        const cx = w / 2, cy = 190, shake = chimed && !done ? Math.sin(t * 60) * 3 : 0;
        D.poly(ctx, [[cx - 100, cy - 60], [cx, cy - 150], [cx + 100, cy - 60]], D.COL.brown, { lw: 5 });
        D.rect(ctx, cx - 85, cy - 60, 170, 190, '#d9a066', { lw: 5 });
        D.circle(ctx, cx, cy + 20, 56, D.COL.white, { lw: 5 });
        const a = t * 0.8; D.line(ctx, cx, cy + 20, cx + Math.cos(a) * 38, cy + 20 + Math.sin(a) * 38, 6);
        D.line(ctx, cx, cy + 20, cx + Math.cos(a * 0.1) * 26, cy + 20 + Math.sin(a * 0.1) * 26, 8);
        if (chimed) {
          D.rect(ctx, cx - 26, cy - 52, 52, 40, '#6b4a2b', { lw: 3, r: 6 });
          D.blob(ctx, cx + shake, cy - 38, 22, D.COL.red, { look: [cx, cy + 200] });
          D.poly(ctx, [[cx + 18 + shake, cy - 38], [cx + 46 + shake, cy - 32], [cx + 18 + shake, cy - 26]], D.COL.yellow, { lw: 3 });
          D.text(ctx, 'KOKK!', cx, cy - 130, { size: 52, color: D.COL.red, stroke: D.COL.paper });
        } else {
          D.rect(ctx, cx - 26, cy - 52, 52, 40, '#6b4a2b', { lw: 3, r: 6 });
          D.text(ctx, 'Vent…', cx, cy - 130, { size: 44, color: D.COL.ink });
        }
        // the last cake
        const ky = h * 0.7;
        D.shadow(ctx, cx, ky + 40, 70);
        D.rect(ctx, cx - 55, ky - 20, 110, 56, D.COL.pink, { lw: 5, r: 18 });
        D.rect(ctx, cx - 55, ky - 20, 110, 20, D.COL.white, { lw: 4, r: 10 });
        D.circle(ctx, cx, ky - 34, 12, D.COL.red, { lw: 4 });
        // players + reaching hands
        for (let i = 0; i < 2; i++) {
          const px = i ? w - 190 : 190, py = h * 0.66;
          D.blob(ctx, px, py, 78, D.PCOL[i], { pat: D.PPAT[i], look: [cx, chimed ? ky : cy], sy: 1 + Math.sin(t * 2 + i) * 0.02 });
          const hx = D.lerp(px + (i ? -78 : 78), cx + (i ? 62 : -62), hand[i]), hy = D.lerp(py + 20, ky, hand[i]);
          D.line(ctx, px + (i ? -60 : 60), py + 20, hx, hy, 14, D.PCOL[i]);
          D.circle(ctx, hx, hy, 20, D.PCOL[i], { lw: 4 });
        }
        if (early !== null) D.sticker(ctx, 'For tidlig!', early ? w - 250 : 250, 330, D.COL.red, 44);
        else if (done && winner !== null) D.sticker(ctx, 'Min!', winner === 'x' ? cx : cx, 360, D.COL.yellow, 56);
      },
    };
  },
};
