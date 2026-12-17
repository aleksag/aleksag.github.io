import * as D from '../core/doodle.js';

// Muserace: mash to run. Quick presses only give tiny hops; a deliberate press after a short pause gives a big hop.
export default {
  create(api) {
    const { w, h, input, sfx, rng } = api;
    const HW = w / 2, GROUND = 540, FINISH = 3800, TMAX = 70, SX = 190, G = 1800;
    const obs = [];
    for (let x = 650; x < FINISH - 300; x += rng.range(380, 620)) {
      const cheese = rng.chance(0.5);
      obs.push({ x, kind: cheese ? 'cheese' : 'trap', hw: cheese ? 26 : 34, hh: cheese ? 34 : 26 });
    }
    const pl = [0, 1].map(() => ({ x: 0, v: 0, z: 0, vz: 0, last: -9, stun: 0, hit: new Set(), done: false, ft: 0, stars: [], pops: [], run: 0 }));
    let t = 0, over = false, endT = 0, winner = -1;

    function step(i, dt) {
      const P = pl[i], inp = input.p[i];
      P.stun = Math.max(0, P.stun - dt);
      if (inp.pressed && !P.done && P.stun <= 0) {
        const gap = t - P.last; P.last = t;
        P.v = Math.min(360, P.v + 35);
        if (P.z <= 0) {
          if (gap > 0.28) { P.vz = 560; sfx('jump'); } else { P.vz = 250; sfx('blip', { pitch: 1 + Math.min(0.6, P.v / 600), vol: 0.4 }); }
        }
      }
      P.v *= Math.exp(-1.0 * dt);
      const base = P.done ? 0 : 15;
      const sp = P.stun > 0 ? Math.min(P.v, 40) : Math.max(P.v, base);
      P.x += sp * dt;
      if (P.z > 0 || P.vz > 0) { P.vz -= G * dt; P.z += P.vz * dt; if (P.z <= 0) { P.z = 0; P.vz = 0; } }
      P.run += sp * dt * 0.05;
      if (!P.done) for (const o of obs) {
        if (P.hit.has(o) || Math.abs(P.x - o.x) > o.hw + 16 || P.z >= o.hh - 4) continue;
        P.hit.add(o); P.v *= 0.2; P.stun = 0.6; P.x -= 25; sfx('hit'); sfx('boing', { pitch: 0.7, vol: 0.5 });
        P.pops.push({ t: 0, txt: o.kind === 'trap' ? 'KLASK!' : 'Au!' });
        for (let k = 0; k < 5; k++) P.stars.push({ a: k * 1.25, t: 0 });
      }
      if (!P.done && P.x >= FINISH) { P.done = true; P.ft = t; sfx('win', { vol: 0.8 }); }
      for (const s of P.stars) s.t += dt;
      P.stars = P.stars.filter((s) => s.t < 0.6);
      for (const p of P.pops) p.t += dt;
      P.pops = P.pops.filter((p) => p.t < 0.9);
    }

    function mouse(ctx, P, i, sx) {
      const y = GROUND - P.z, bounce = P.z > 0 ? 0 : Math.abs(Math.sin(P.run * 3)) * 5 * Math.min(1, P.v / 100);
      D.shadow(ctx, sx, GROUND + 6, 30 - Math.min(14, P.z / 6));
      D.line(ctx, sx - 24, y - 20 - bounce, sx - 60, y - 36 + Math.sin(t * 10) * 6 - bounce, 4, D.COL.ink);
      if (P.z <= 0) { const f = Math.sin(P.run * 3) * 8; D.circle(ctx, sx - 10 + f, GROUND - 2, 7, D.COL.pink, { lw: 3 }); D.circle(ctx, sx + 12 - f, GROUND - 2, 7, D.COL.pink, { lw: 3 }); }
      D.circle(ctx, sx + 6, y - 58 - bounce, 13, D.COL.pink, { lw: 4 });
      D.blob(ctx, sx, y - 24 - bounce, 28, D.PCOL[i], { pat: D.PPAT[i], sx: 1.15, sy: 0.9 + (P.stun > 0 ? -0.1 : 0), look: [sx + 100, y - 30] });
      D.circle(ctx, sx + 34, y - 20 - bounce, 6, D.COL.pink, { lw: 3 });
      for (const s of P.stars) D.star(ctx, sx + Math.cos(s.a + s.t * 6) * 40, y - 64 + Math.sin(s.a + s.t * 6) * 14, 9, D.COL.yellow, { lw: 2 });
    }
    function drawHalf(ctx, i) {
      const P = pl[i], O = pl[1 - i], x0 = i * HW, cam = P.x - SX;
      ctx.save(); ctx.beginPath(); ctx.rect(x0, 0, HW, h); ctx.clip();
      ctx.translate(x0, 0);
      ctx.fillStyle = '#fff2c8'; ctx.fillRect(0, 0, HW, h);
      for (let k = 0; k < 4; k++) { const cxk = ((k * 330 - cam * 0.2) % 1100 + 1100) % 1100 - 200; D.circle(ctx, cxk, 190 + (k % 2) * 40, 40, D.COL.white, { lw: 4, rx: 70, ry: 34 }); }
      ctx.fillStyle = '#e2c08a'; ctx.fillRect(0, GROUND, HW, h - GROUND);
      ctx.strokeStyle = D.COL.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, GROUND); ctx.lineTo(HW, GROUND); ctx.stroke();
      ctx.lineWidth = 3;
      for (let k = 0; k < 14; k++) { const gx = ((k * 90 - cam) % 1260 + 1260) % 1260 - 60; ctx.beginPath(); ctx.moveTo(gx, GROUND + 30 + (k % 3) * 40); ctx.lineTo(gx + 26, GROUND + 30 + (k % 3) * 40); ctx.stroke(); }
      // finish
      const fx = FINISH - cam;
      if (fx > -80 && fx < HW + 80) {
        D.rect(ctx, fx - 8, GROUND - 190, 16, 190, D.COL.brown, { lw: 4, r: 4 });
        D.rect(ctx, fx - 110, GROUND - 200, 120, 44, D.COL.white, { lw: 4, r: 8 });
        D.text(ctx, 'MÅL', fx - 50, GROUND - 178, { size: 32 });
      }
      for (const o of obs) {
        const ox = o.x - cam;
        if (ox < -80 || ox > HW + 80) continue;
        if (o.kind === 'cheese') {
          D.poly(ctx, [[ox - 26, GROUND], [ox + 26, GROUND], [ox + 26, GROUND - 34]], D.COL.yellow, { lw: 4 });
          D.circle(ctx, ox + 12, GROUND - 12, 5, D.COL.orange, { lw: 2 }); D.circle(ctx, ox + 20, GROUND - 24, 3, D.COL.orange, { lw: 2 });
        } else {
          const snap = Math.abs(P.x - o.x) < 120;
          D.rect(ctx, ox - 34, GROUND - 14, 68, 14, D.COL.brown, { lw: 4, r: 4 });
          D.line(ctx, ox - 28, GROUND - 14, ox - 28, GROUND - (snap ? 8 : 26), 4, D.COL.grey);
          D.line(ctx, ox - 28, GROUND - (snap ? 8 : 26), ox + 22, GROUND - (snap ? 8 : 26), 4, D.COL.grey);
          D.circle(ctx, ox + 14, GROUND - 20, 5, D.COL.yellow, { lw: 2 });
        }
      }
      // rival ghost marker + own mouse
      mouse(ctx, P, i, SX);
      for (const p of P.pops) D.text(ctx, p.txt, SX, GROUND - 120 - p.t * 40, { size: 36, color: D.COL.red, stroke: D.COL.white });
      if (P.done) D.sticker(ctx, 'Fram!', HW / 2, 260, D.COL.green, 50);
      // progress bar (both)
      D.rect(ctx, 130, 96, HW - 260, 12, D.COL.white, { lw: 3, r: 6 });
      D.circle(ctx, 130 + D.clamp(O.x / FINISH, 0, 1) * (HW - 260), 102, 9, D.PCOL[1 - i], { lw: 3 });
      D.circle(ctx, 130 + D.clamp(P.x / FINISH, 0, 1) * (HW - 260), 102, 11, D.PCOL[i], { lw: 3 });
      ctx.restore();
    }

    // Computer opponent (player index 1): mashes at a level-scaled rate, pauses to make a big hop before obstacles.
    const lv = Math.min(1, (api.level ?? 0.2) / 0.5);
    let mashT = 0, sf = 0;
    const RATE0 = 1.4, RATE1 = 0.7;
    const plan = new Map();
    const cpuAi = (dt) => {
      const P = pl[1]; mashT -= dt;
      if (!sf) sf = 0.35 + 1.3 * rng();
      const RATE = RATE0 + RATE1 * lv;
      const o = obs.find((q) => q.x + q.hw + 16 > P.x && !P.hit.has(q));
      let pre = false;
      if (o && P.x < o.x + o.hw && !P.done) {
        if (!plan.has(o)) plan.set(o, { skip: rng.chance((1 - lv) * 0.4 + 0.2), off: (rng() - 0.5) * ((1 - lv) * 200 + 40) });
        const pn = plan.get(o), dx = o.x - P.x;
        if (!pn.skip && dx < Math.max(P.v, 60) * 0.7 + 60) {
          pre = true;
          if (P.z <= 0 && t - P.last > 0.3 && dx <= Math.max(P.v, 60) * 0.3 + pn.off) { input.pulse(1); }
        }
      }
      if (!pre && mashT <= 0) { input.pulse(1); mashT = 1 / (RATE * sf) * (0.6 + rng() * 0.8); }
    };
    return {
      ai: cpuAi,
      update(dt) {
        t += dt;
        if (over) { endT += dt; if (endT > 1.2 && over !== 'done') { over = 'done'; api.roundOver(winner); } return; }
        step(0, dt); step(1, dt);
        const a = pl[0], b = pl[1];
        if (a.done || b.done) { winner = a.done && b.done ? (a.ft === b.ft ? -1 : 0) : a.done ? 0 : 1; if (a.done && b.done) winner = a.ft < b.ft ? 0 : a.ft > b.ft ? 1 : (a.v >= b.v ? 0 : 1); over = true; }
        else if (t >= TMAX) { winner = Math.abs(a.x - b.x) < 2 ? -1 : a.x > b.x ? 0 : 1; over = true; sfx('go'); }
      },
      draw(ctx) {
        D.paper(ctx, w, h);
        drawHalf(ctx, 0); drawHalf(ctx, 1);
        D.line(ctx, HW, 0, HW, h, 6);
        if (t < 5) D.text(ctx, 'Hamre for å løpe – vent litt og trykk for å hoppe høyt!', HW, h - 24, { size: 22, stroke: D.COL.white });
      },
    };
  },
};
