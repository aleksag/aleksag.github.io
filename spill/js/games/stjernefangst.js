import * as D from '../core/doodle.js';

// Stjernefangst: a blob swings on a rope. Press to let go, fly in an arc and catch stars. Then it gets a fresh rope.
export default {
  create(api) {
    const { w, h, input, sfx, rng } = api;
    const T = 30, HW = w / 2, L = 200, G = 1500, HY = 110, FLOORY = h - 40, R = 24;
    // seeded star schedule (relative x inside half, y)
    const stars = [];
    const mk = (t0) => stars.push({ t0, x: rng.range(70, HW - 70), y: rng.range(190, 590), gold: rng.chance(0.18), life: 7 });
    for (let k = 0; k < 8; k++) mk(0);
    for (let tt = 0.8; tt < T; tt += rng.range(0.8, 1.5)) mk(tt);
    const pl = [0, 1].map((i) => ({
      hx: i * HW + HW / 2, mode: 'swing', th: 0.95, om: 0, x: 0, y: 0, vx: 0, vy: 0, wait: 0, fl: 0, n: 0, score: 0,
      st: stars.map((s) => ({ ...s, x: s.x + i * HW, alive: true })), parts: [], pops: [], trail: [],
    }));
    let t = 0, over = false, endT = 0;
    for (const P of pl) { P.x = P.hx + L * Math.sin(P.th); P.y = HY + L * Math.cos(P.th); }

    function respawn(P) {
      P.n++; P.mode = 'swing'; P.th = (P.n % 2 ? -1 : 1) * 0.95; P.om = 0; P.trail.length = 0;
      for (let k = 0; k < 8; k++) P.parts.push({ x: P.hx, y: HY + 10, vx: Math.cos(k) * 120, vy: Math.sin(k) * 120, t: 0 });
      sfx('boing', { vol: 0.6 });
    }
    function step(i, dt) {
      const P = pl[i], inp = input.p[i];
      if (P.mode === 'swing') {
        if (inp.pressed) {
          const c = Math.cos(P.th), s = Math.sin(P.th);
          P.vx = L * c * P.om * 1.25; P.vy = -L * s * P.om * 1.25; P.mode = 'fly'; P.fl = 0; sfx('whoosh');
        } else {
          P.om += -(G / L) * Math.sin(P.th) * dt; P.th += P.om * dt;
          P.x = P.hx + L * Math.sin(P.th); P.y = HY + L * Math.cos(P.th);
        }
      } else if (P.mode === 'fly') {
        P.fl += dt; P.vy += G * dt; P.x += P.vx * dt; P.y += P.vy * dt;
        const lo = i * HW + 20, hi = i * HW + HW - 20;
        if (P.x < lo) { P.x = lo; P.vx = Math.abs(P.vx) * 0.6; sfx('blip', { vol: 0.5 }); }
        if (P.x > hi) { P.x = hi; P.vx = -Math.abs(P.vx) * 0.6; sfx('blip', { vol: 0.5 }); }
        if (P.y > FLOORY) { P.y = FLOORY; P.mode = 'wait'; P.wait = 0.5; sfx('bonk', { vol: 0.7 }); }
        else if (P.fl > 3.5) { P.mode = 'wait'; P.wait = 0.1; }
        if (P.y < -80) P.y = -80;
        if (P.mode === 'fly') { P.trail.push([P.x, P.y]); if (P.trail.length > 14) P.trail.shift(); }
      } else { P.wait -= dt; if (P.wait <= 0) respawn(P); }
      if (P.mode !== 'wait') for (const s of P.st) {
        if (!s.alive || t < s.t0 || t > s.t0 + s.life) continue;
        if (Math.hypot(s.x - P.x, s.y - P.y) < R + 22) {
          s.alive = false; const v = s.gold ? 3 : 1; P.score += v; sfx('coin', { pitch: s.gold ? 1.5 : 1 });
          P.pops.push({ x: s.x, y: s.y, t: 0, txt: '+' + v });
          for (let k = 0; k < 8; k++) P.parts.push({ x: s.x, y: s.y, vx: Math.cos(k * 0.8) * 160, vy: Math.sin(k * 0.8) * 160, t: 0 });
        }
      }
      for (const p of P.parts) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; }
      P.parts = P.parts.filter((p) => p.t < 0.5);
      for (const p of P.pops) p.t += dt;
      P.pops = P.pops.filter((p) => p.t < 0.9);
    }

    function drawHalf(ctx, i) {
      const P = pl[i], x0 = i * HW;
      ctx.save(); ctx.beginPath(); ctx.rect(x0, 0, HW, h); ctx.clip();
      ctx.fillStyle = i ? '#e6defa' : '#ece3ff'; ctx.fillRect(x0, 0, HW, h);
      ctx.fillStyle = '#d9cdf5'; ctx.fillRect(x0, FLOORY + 24, HW, h);
      // hook beam
      D.rect(ctx, P.hx - 70, HY - 40, 140, 22, D.COL.brown, { lw: 4, r: 8 });
      D.circle(ctx, P.hx, HY - 8, 9, D.COL.grey, { lw: 4 });
      for (const s of P.st) {
        if (!s.alive || t < s.t0 || t > s.t0 + s.life) continue;
        const left = s.t0 + s.life - t, sc = Math.min(1, (t - s.t0) * 4 + 0.2) * (left < 1.2 ? (Math.sin(t * 30) > 0 ? 1 : 0.5) : 1);
        const bob = Math.sin(t * 3 + s.x) * 5;
        D.star(ctx, s.x, s.y + bob, (s.gold ? 30 : 22) * sc, s.gold ? D.COL.orange : D.COL.yellow, { lw: 4 });
      }
      if (P.mode === 'swing') D.line(ctx, P.hx, HY - 8, P.x, P.y, 5, D.COL.ink);
      P.trail.forEach(([tx, ty], k) => { ctx.globalAlpha = k / 28; D.circle(ctx, tx, ty, 10, D.PCOL[i], { lw: 0 }); });
      ctx.globalAlpha = 1;
      if (P.mode !== 'wait') {
        const sq = P.mode === 'fly' ? 1 + Math.min(0.2, Math.hypot(P.vx, P.vy) / 4000) : 1;
        D.blob(ctx, P.x, P.y, R, D.PCOL[i], { pat: D.PPAT[i], rot: P.mode === 'fly' ? Math.atan2(P.vy, P.vx) * 0.3 : 0, sx: sq, sy: 2 - sq, look: [P.x + P.vx, P.y + P.vy + 40] });
      }
      for (const p of P.parts) { ctx.globalAlpha = 1 - p.t * 2; D.star(ctx, p.x, p.y, 7, D.COL.white, { lw: 2 }); }
      ctx.globalAlpha = 1;
      for (const p of P.pops) D.text(ctx, p.txt, p.x, p.y - p.t * 40, { size: 34, color: D.COL.orange, stroke: D.COL.white });
      D.sticker(ctx, '★ ' + P.score, P.hx, h - 30, D.COL.white, 28, 0);
      ctx.restore();
    }

    // Computer opponent (player index 1): simulates the flight and releases when it would hit a star.
    const lv = Math.min(1, (api.level ?? 0.2) / 0.5);
    let seen = 0;
    const LAGC = 0.8, RAD0 = 31, RAD1 = -9;
    const cpuAi = (dt) => {
      const P = pl[1];
      if (P.mode !== 'swing') { seen = 0; return; }
      let th = P.th, om = P.om;
      for (let d = (input.cpuLag || 0) * 0.9; d > 0; d -= 0.01) { om += -(G / L) * Math.sin(th) * 0.01; th += om * 0.01; }
      let x = P.hx + L * Math.sin(th), y = HY + L * Math.cos(th), vx = 1.25 * L * Math.cos(th) * om, vy = -1.25 * L * Math.sin(th) * om, hit = 0;
      const rad = RAD0 + RAD1 * lv;
      for (let k = 1; k < 90 && !hit; k++) {
        vy += G * 0.03; x += vx * 0.03; y += vy * 0.03;
        if (x < HW + 20) { x = HW + 20; vx = Math.abs(vx) * 0.6; } if (x > 2 * HW - 20) { x = 2 * HW - 20; vx = -Math.abs(vx) * 0.6; }
        if (y > FLOORY) break;
        for (const s of P.st) {
          const tk = t + k * 0.03;
          if (!s.alive || tk < s.t0 || tk > s.t0 + s.life) continue;
          if (Math.hypot(s.x - x, s.y - y) < rad) { hit = s.gold ? 3 : 1; break; }
        }
      }
      if (hit) { seen += dt; if (rng.chance(0.045 + 0.02 * lv)) { input.pulse(1); seen = 0; } } else seen = 0;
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
        if (t < 4) D.text(ctx, 'Trykk for å slippe tauet!', HW, h - 90, { size: 24, stroke: D.COL.white });
        if (over) D.sticker(ctx, 'Tid!', HW, h / 2, D.COL.yellow, 64);
      },
    };
  },
};
