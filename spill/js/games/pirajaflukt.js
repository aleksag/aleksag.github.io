import * as D from '../core/doodle.js';

// Pirajaflukt: mash to swim across the river. A piranha shadow chases you and speeds up when you stop.
export default {
  create(api) {
    const { w, h, input, sfx, rng } = api;
    const HW = w / 2, START = 600, GOAL = 150, TMAX = 60;
    const lunges = [];
    for (let tt = rng.range(2.5, 4); tt < TMAX; tt += rng.range(3.5, 5)) lunges.push(tt);
    const pads = Array.from({ length: 6 }, () => ({ x: rng.range(60, HW - 60), y: rng.range(200, 560), r: rng.range(16, 26) }));
    const pl = [0, 1].map((i) => ({ x: i * HW + HW / 2, y: START, v: 0, last: -9, gap: 190, rate: 0, presses: [], caught: false, done: false, bubbles: [], near: false, kick: 0 }));
    let t = 0, over = false, endT = 0, winner = -1;
    const lungeAt = (tt) => lunges.some((l) => tt > l && tt < l + 0.7);

    function step(i, dt) {
      const P = pl[i], inp = input.p[i];
      if (inp.pressed) {
        P.v = Math.min(150, P.v + 9); P.last = t; P.kick = 0.15;
        sfx('blip', { pitch: 0.8 + Math.min(1, P.v / 150) * 0.8, vol: 0.4 });
        if (P.bubbles.length < 12) P.bubbles.push({ x: P.x + (i ? 1 : -1) * 4 + ((P.presses.length % 5) - 2) * 6, y: P.y + 20, t: 0 });
        P.presses.push(t);
      }
      P.kick = Math.max(0, P.kick - dt);
      P.presses = P.presses.filter((q) => q > t - 1);
      P.rate = P.presses.length;
      P.v *= Math.exp(-1.0 * dt);
      P.y -= P.v * dt;
      const idle = Math.max(0, Math.min(1, (t - P.last - 0.15) / 0.45));
      const ps = 40 + 160 * idle + (lungeAt(t) ? 130 : 0);
      P.gap += (P.v - ps) * dt;
      if (P.gap > 260) P.gap = 260;
      const near = P.gap < 100;
      if (near && !P.near) sfx('buzz', { vol: 0.5 });
      P.near = near;
      if (near && Math.floor(t * 8) !== Math.floor((t - dt) * 8)) sfx('tick', { pitch: 1.6, vol: 0.4 });
      for (const b of P.bubbles) { b.t += dt; b.y -= 40 * dt; }
      P.bubbles = P.bubbles.filter((b) => b.t < 0.7);
      if (P.y <= GOAL) { P.y = GOAL; P.done = true; }
      if (P.gap <= 28) P.caught = true;
    }

    function drawHalf(ctx, i) {
      const P = pl[i], x0 = i * HW;
      ctx.save(); ctx.beginPath(); ctx.rect(x0, 0, HW, h); ctx.clip();
      ctx.fillStyle = '#d6f5dc'; ctx.fillRect(x0, 0, HW, h);
      ctx.fillStyle = '#7cc8ee'; ctx.fillRect(x0, 120, HW, 500);
      ctx.strokeStyle = D.COL.ink; ctx.lineWidth = 5; ctx.strokeRect(x0 - 5, 120, HW + 10, 500);
      ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 4; ctx.beginPath();
      for (let k = 0; k < 8; k++) {
        const yy = 160 + k * 62;
        for (let x = x0; x < x0 + HW; x += 12) { const y = yy + Math.sin(x * 0.04 + t * 2 + k) * 5; x === x0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
      }
      ctx.stroke();
      for (const p of pads) D.circle(ctx, x0 + p.x, p.y + Math.sin(t + p.x) * 3, p.r, D.COL.green, { lw: 3 });
      // goal bank
      D.text(ctx, 'MÅL', x0 + HW / 2, 60, { size: 44, color: D.COL.green, stroke: D.COL.white });
      D.rect(ctx, x0 + HW / 2 - 90, 108, 180, 16, D.COL.yellow, { lw: 4, r: 6 });
      D.text(ctx, 'Hjem', x0 + HW / 2, 668, { size: 24, color: D.COL.grey });
      // piranha shadow
      const py = P.y + P.gap, shake = P.near ? Math.sin(t * 40) * 3 : 0;
      ctx.globalAlpha = 0.55;
      D.circle(ctx, P.x + shake, py, 30, '#3b4f6b', { lw: 0, rx: 26, ry: 40 });
      D.poly(ctx, [[P.x - 14 + shake, py + 30], [P.x + 14 + shake, py + 30], [P.x + shake, py + 58 + Math.sin(t * 12) * 6]], '#3b4f6b', { lw: 0 });
      D.poly(ctx, [[P.x - 8 + shake, py - 30], [P.x + 8 + shake, py - 30], [P.x + shake, py - 52]], '#3b4f6b', { lw: 0 });
      ctx.globalAlpha = 1;
      for (const s of [-1, 1]) D.circle(ctx, P.x + s * 10 + shake, py - 22, 7, D.COL.white, { lw: 2 });
      if (P.near || P.caught) {
        ctx.fillStyle = D.COL.white; ctx.strokeStyle = D.COL.ink; ctx.lineWidth = 2;
        for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(P.x + k * 7 + shake - 3, py - 40); ctx.lineTo(P.x + k * 7 + shake, py - 30); ctx.lineTo(P.x + k * 7 + shake + 3, py - 40); ctx.fill(); ctx.stroke(); }
      }
      for (const b of P.bubbles) { ctx.globalAlpha = 1 - b.t / 0.7; D.circle(ctx, b.x, b.y, 5, '#ffffff', { lw: 2 }); }
      ctx.globalAlpha = 1;
      // swimmer
      const sw = Math.sin(t * 14) * (P.v > 5 ? 10 : 3);
      D.line(ctx, P.x - 30, P.y + 8 + sw, P.x - 52, P.y - 10 - sw, 10, D.PCOL[i]);
      D.line(ctx, P.x + 30, P.y + 8 - sw, P.x + 52, P.y - 10 + sw, 10, D.PCOL[i]);
      D.blob(ctx, P.x, P.y, 30, D.PCOL[i], { pat: D.PPAT[i], sy: 1 + P.kick * 0.8, sx: 1 - P.kick * 0.5, look: [P.x, P.y + 100] });
      if (P.near && !P.caught && !P.done) D.sticker(ctx, 'Hamre!!', P.x, P.y - 60, D.COL.red, 32);
      if (P.caught) D.sticker(ctx, 'NAM!', P.x, P.y, D.COL.red, 44);
      if (P.done) D.sticker(ctx, 'Over!', P.x, P.y + 60, D.COL.green, 40);
      // progress bar
      const frac = D.clamp((START - P.y) / (START - GOAL), 0, 1);
      D.rect(ctx, x0 + 40, h - 70, HW - 80, 14, D.COL.white, { lw: 3, r: 6 });
      D.circle(ctx, x0 + 40 + frac * (HW - 80), h - 63, 12, D.PCOL[i], { lw: 3 });
      ctx.restore();
    }

    // Computer opponent (player index 1): mashes at a level-scaled, human-feasible rate.
    const lv = Math.min(1, (api.level ?? 0.2) / 0.5);
    let mashT = rng() * (0.2 + 0.55 * lv);
    const PZ = 0.04;
    const cpuAi = (dt) => {
      mashT -= dt;
      if (mashT <= 0) { input.pulse(1); mashT = 1 / (5.2 + 0.8 * lv) * (0.85 + rng() * 0.3) + (rng.chance(PZ) ? 0.6 + rng() * 0.8 : 0); }
    };
    return {
      ai: cpuAi,
      update(dt) {
        t += dt;
        if (over) { endT += dt; if (endT > 1.2 && over !== 'done') { over = 'done'; api.roundOver(winner); } return; }
        step(0, dt); step(1, dt);
        const a = pl[0], b = pl[1];
        if (a.caught || b.caught) {
          winner = a.caught && b.caught ? -1 : a.caught ? 1 : 0; over = true; sfx('explode'); sfx('lose', { vol: 0.5 });
        } else if (a.done || b.done) {
          winner = a.done && b.done ? (a.y === b.y ? -1 : a.y < b.y ? 0 : 1) : a.done ? 0 : 1; over = true; sfx('win');
          if (a.done && b.done) winner = a.gap === b.gap ? -1 : a.gap > b.gap ? 0 : 1;
        } else if (t >= TMAX) {
          winner = Math.abs(a.y - b.y) < 1 ? -1 : a.y < b.y ? 0 : 1; over = true;
        }
      },
      draw(ctx) {
        D.paper(ctx, w, h);
        drawHalf(ctx, 0); drawHalf(ctx, 1);
        D.line(ctx, HW, 0, HW, h, 6);
        if (t < 4) D.text(ctx, 'Hamre på knappen! Stopper du, tar pirajaen deg!', HW, h - 24, { size: 22, stroke: D.COL.white });
      },
    };
  },
};
