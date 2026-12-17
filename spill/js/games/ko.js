import * as D from '../core/doodle.js';

// Kø-kaos: each press sends the chicken one lane forward across a busy road. Time the gaps between the cars!
export default {
  create(api) {
    const { w, h, input, sfx, rng } = api;
    const T = 30, HW = w / 2, LW = 1100, NL = 4;
    const laneY = [470, 390, 310, 230], PY = [600, 470, 390, 310, 230, 120];
    const COLS = [D.COL.red, D.COL.blue, D.COL.green, D.COL.pink, D.COL.orange, D.COL.teal, D.COL.yellow];
    const lanes = [];
    for (let l = 0; l < NL; l++) {
      const L = { dir: l % 2 ? -1 : 1, v: rng.range(130, 250), items: [] };
      let p = rng.range(0, 300);
      for (;;) {
        const truck = rng.chance(0.3), wv = truck ? 200 : 110;
        if (p + wv > LW - 200) break;
        L.items.push({ p, w: wv, truck, col: rng.pick(COLS) });
        p += wv + rng.range(170, 330);
      }
      lanes.push(L);
    }
    const pl = [0, 1].map((i) => ({ cx: i * HW + HW / 2, pos: 0, y: PY[0], squash: 0, score: 0, cd: 0, feathers: [], pops: [], hop: 0 }));
    let t = 0, over = false, endT = 0;
    const carX = (L, it, x0, tt = t) => ((((it.p + L.dir * L.v * tt) % LW) + LW) % LW) - 200 + x0;

    function step(i, dt) {
      const P = pl[i], inp = input.p[i];
      P.cd = Math.max(0, P.cd - dt); P.hop = Math.max(0, P.hop - dt);
      if (P.squash > 0) { P.squash -= dt; if (P.squash <= 0) { P.pos = 0; P.y = PY[0]; sfx('blip', { pitch: 1.5, vol: 0.5 }); } }
      else {
        if (inp.pressed && P.cd <= 0) {
          P.pos++; P.cd = 0.1; P.hop = 0.18; sfx('jump', { pitch: 0.9 + P.pos * 0.08, vol: 0.6 });
          if (P.pos >= 5) { P.score++; P.pops.push({ t: 0, txt: '+1' }); sfx('coin'); P.cd = 0.3; P.pos = 0; P.y = PY[5]; }
        }
        if (P.pos >= 1 && P.pos <= NL) {
          const L = lanes[P.pos - 1], x0 = i * HW;
          for (const it of L.items) {
            const x = carX(L, it, x0);
            if (P.cx > x - 12 && P.cx < x + it.w + 12) {
              P.squash = 1.0; sfx('bonk'); sfx('boing', { pitch: 1.5, vol: 0.6 });
              for (let k = 0; k < 14; k++) P.feathers.push({ x: P.cx, y: P.y, a: k * 0.45, t: 0, s: 80 + (k % 4) * 40 });
              break;
            }
          }
        }
      }
      P.y += (PY[Math.min(5, P.pos)] - P.y) * Math.min(1, dt * 18);
      if (P.pos === 0 && P.y < PY[0] - 1 && P.squash <= 0) P.y += (PY[0] - P.y) * Math.min(1, dt * 6);
      for (const f of P.feathers) f.t += dt;
      P.feathers = P.feathers.filter((f) => f.t < 0.8);
      for (const p of P.pops) p.t += dt;
      P.pops = P.pops.filter((p) => p.t < 0.9);
    }

    function vehicle(ctx, L, it, x) {
      const y = laneY[lanes.indexOf(L)];
      ctx.save(); ctx.translate(x + it.w / 2, y);
      if (L.dir < 0) ctx.scale(-1, 1);
      const hw = it.w / 2;
      D.shadow(ctx, 0, 30, hw, 8);
      if (it.truck) {
        D.rect(ctx, -hw, -30, 130, 56, D.COL.white, { lw: 5, r: 8 });
        D.rect(ctx, hw - 66, -22, 66, 48, it.col, { lw: 5, r: 14 });
        D.rect(ctx, hw - 32, -14, 24, 18, '#dff2ff', { lw: 3, r: 5 });
        D.blob(ctx, hw - 44, -8, 11, D.COL.white, { look: [hw + 100, -8], lw: 3 });
        D.circle(ctx, -hw + 28, 26, 14, D.COL.ink, { lw: 0 }); D.circle(ctx, hw - 40, 26, 14, D.COL.ink, { lw: 0 });
        D.text(ctx, '!', -hw + 65, -2, { size: 34, color: it.col });
      } else {
        D.rect(ctx, -hw, -18, it.w, 40, it.col, { lw: 5, r: 16 });
        D.rect(ctx, -hw + 22, -36, 58, 24, it.col, { lw: 5, r: 12 });
        D.blob(ctx, -hw + 56, -24, 12, D.COL.white, { look: [hw + 100, -24], lw: 3 });
        D.circle(ctx, -hw + 24, 22, 12, D.COL.ink, { lw: 0 }); D.circle(ctx, hw - 24, 22, 12, D.COL.ink, { lw: 0 });
        D.circle(ctx, hw - 6, -2, 6, D.COL.yellow, { lw: 2 });
      }
      ctx.restore();
    }
    function chicken(ctx, P) {
      const hop = P.hop > 0 ? Math.sin((1 - P.hop / 0.18) * Math.PI) * 22 : 0;
      const x = P.cx, y = P.y - hop;
      if (P.squash > 0) {
        D.circle(ctx, x, P.y + 14, 14, D.COL.white, { lw: 4, rx: 38, ry: 8 });
        D.text(ctx, '✕ ✕', x, P.y + 12, { size: 12, color: D.COL.ink });
        return;
      }
      D.shadow(ctx, x, P.y + 24, 20);
      D.line(ctx, x - 8, y + 18, x - 8, y + 30, 4, D.COL.orange); D.line(ctx, x + 8, y + 18, x + 8, y + 30, 4, D.COL.orange);
      D.blob(ctx, x, y, 24, D.COL.white, { look: [x, y - 100], lw: 4 });
      D.poly(ctx, [[x - 6, y - 24], [x, y - 38], [x + 6, y - 24]], D.COL.red, { lw: 3 });
      D.poly(ctx, [[x - 5, y + 4], [x, y + 12], [x + 5, y + 4]], D.COL.yellow, { lw: 3 });
    }
    function drawHalf(ctx, i) {
      const P = pl[i], x0 = i * HW;
      ctx.save(); ctx.beginPath(); ctx.rect(x0, 0, HW, h); ctx.clip();
      ctx.fillStyle = '#c9eec8'; ctx.fillRect(x0, 0, HW, h);
      ctx.fillStyle = '#75798c'; ctx.fillRect(x0, 190, HW, 320);
      ctx.strokeStyle = D.COL.ink; ctx.lineWidth = 5; ctx.strokeRect(x0 - 5, 190, HW + 10, 320);
      ctx.setLineDash([30, 24]); ctx.strokeStyle = D.COL.white; ctx.lineWidth = 4; ctx.beginPath();
      for (const y of [270, 350, 430]) { ctx.moveTo(x0, y); ctx.lineTo(x0 + HW, y); }
      ctx.stroke(); ctx.setLineDash([]);
      D.rect(ctx, x0 + 40, 80, 120, 22, '#e2b98a', { lw: 3, r: 8 });
      D.text(ctx, 'Over veien!', x0 + HW / 2, 72, { size: 26 });
      D.text(ctx, 'Hjem', x0 + HW - 90, 620, { size: 22, color: D.COL.grey });
      for (const L of lanes) for (const it of L.items) vehicle(ctx, L, it, carX(L, it, x0));
      chicken(ctx, P);
      for (const f of P.feathers) {
        ctx.globalAlpha = 1 - f.t / 0.8;
        D.poly(ctx, [[f.x + Math.cos(f.a) * f.s * f.t, f.y + Math.sin(f.a) * f.s * f.t - 8], [f.x + Math.cos(f.a) * f.s * f.t + 8, f.y + Math.sin(f.a) * f.s * f.t], [f.x + Math.cos(f.a) * f.s * f.t, f.y + Math.sin(f.a) * f.s * f.t + 8]], D.COL.white, { lw: 2 });
      }
      ctx.globalAlpha = 1;
      if (P.squash > 0.4) D.sticker(ctx, 'POFF!', P.cx, P.y - 70, D.COL.yellow, 34);
      for (const p of P.pops) D.text(ctx, p.txt, P.cx + 50, 150 - p.t * 40, { size: 40, color: D.COL.green, stroke: D.COL.white });
      D.sticker(ctx, 'Over ' + P.score, P.cx - 160, h - 30, D.COL.white, 28, 0);
      ctx.restore();
    }

    // Computer opponent (player index 1): hops when the next lane stays clear for a short horizon.
    const lv = Math.min(1, (api.level ?? 0.2) / 0.5);
    let thinkT = 0;
    const COMP = 1, HES = 0.45;
    const cpuAi = (dt) => {
      const P = pl[1];
      if (P.squash > 0 || P.cd > 0) return;
      thinkT += dt;
      if (thinkT < 0.04 + (1 - lv) * 0.1) return;
      thinkT = 0;
      if (P.pos >= NL) { input.pulse(1); return; }
      const L = lanes[P.pos], margin = 28 + (1 - lv) * 8, hor = 0.35 + 0.1 * lv;
      let clear = true;
      for (const it of L.items) for (let k = 0; k <= 3; k++) {
        const x = carX(L, it, HW, t + (input.cpuLag || 0) * COMP * (0.8 + 0.2 * lv) + hor * k / 3);
        if (P.cx > x - margin && P.cx < x + it.w + margin) clear = false;
      }
      if ((clear && rng.chance(1 - HES)) || rng.chance((1 - lv) * 0.08)) input.pulse(1);
    };
    return {
      ai: cpuAi,
      update(dt) {
        t += dt;
        if (over) { endT += dt; if (endT > 1 && over !== 'done') { over = 'done'; const a = pl[0].score, b = pl[1].score; api.roundOver(a === b ? -1 : a > b ? 0 : 1); } return; }
        step(0, dt); step(1, dt);
        if (t >= T) { over = true; sfx('go'); }
      },
      draw(ctx) {
        D.paper(ctx, w, h);
        drawHalf(ctx, 0); drawHalf(ctx, 1);
        D.line(ctx, HW, 0, HW, h, 6);
        D.text(ctx, Math.max(0, Math.ceil(T - t)) + ' s', HW, 40, { size: 34, stroke: D.COL.white });
        if (t < 4) D.text(ctx, 'Trykk for å hoppe ett felt – vent på luka!', HW, h - 80, { size: 24, stroke: D.COL.white });
        if (over) D.sticker(ctx, 'Tid!', HW, h / 2, D.COL.yellow, 64);
      },
    };
  },
};
