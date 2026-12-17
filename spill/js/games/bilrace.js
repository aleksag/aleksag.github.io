import * as D from '../core/doodle.js';

// Bilrace: identical oval track per half. Hold = steer right (clockwise), release = straight ahead.
export default {
  create(api) {
    const { w, h, input, sfx, rng } = api;
    const HW = w / 2, S = 200, RC = 130, HWID = 60, LAPS = 3, VMAX = 225, OMEGA = 1.73, TMAX = 90;
    const LEN = 2 * S + 2 * Math.PI * RC, CY = 410, PI = Math.PI;
    const ytop = CY - S / 2, ybot = CY + S / 2;
    const pl = [0, 1].map((i) => {
      const cx = i * HW + HW / 2;
      const P = { cx, x: cx - RC, y: ybot + 20, phi: -PI / 2, v: 0, total: 0, last: 0, dist: 0, done: false, finishT: 0, lap: 0, smoke: [], lapFlash: 0 };
      const m = prog(P, P.x, P.y); P.last = m.s; P.total = m.s > LEN / 2 ? m.s - LEN : m.s;
      return P;
    });
    let t = 0, over = false, endT = 0, winner = -1;

    function prog(P, x, y) {
      const cx = P.cx; let s, d;
      if (y < ytop) { const a = Math.atan2(y - ytop, x - cx); s = S + (a + PI) * RC; d = Math.abs(Math.hypot(x - cx, y - ytop) - RC); }
      else if (y <= ybot) {
        if (x < cx) { s = ybot - y; d = Math.abs(x - (cx - RC)); }
        else { s = S + PI * RC + (y - ytop); d = Math.abs(x - (cx + RC)); }
      } else { const a = Math.atan2(y - ybot, x - cx); s = 2 * S + PI * RC + a * RC; d = Math.abs(Math.hypot(x - cx, y - ybot) - RC); }
      s = ((s % LEN) + LEN) % LEN;
      return { s, d };
    }

    function step(i, dt) {
      const P = pl[i], inp = input.p[i];
      if (P.done) { P.v *= Math.exp(-3 * dt); }
      else if (inp.held) P.phi += OMEGA * dt;
      const m = prog(P, P.x, P.y);
      const off = m.d > HWID;
      const vt = P.done ? 0 : off ? 85 : VMAX;
      P.v += Math.max(-300 * dt, Math.min(160 * dt, vt - P.v));
      P.x += Math.cos(P.phi) * P.v * dt; P.y += Math.sin(P.phi) * P.v * dt;
      const x0 = i * HW + 24, x1 = i * HW + HW - 24;
      if (P.x < x0) { P.x = x0; P.v *= 0.5; } if (P.x > x1) { P.x = x1; P.v *= 0.5; }
      if (P.y < 90) { P.y = 90; P.v *= 0.5; } if (P.y > h - 24) { P.y = h - 24; P.v *= 0.5; }
      const m2 = prog(P, P.x, P.y);
      let ds = m2.s - P.last; if (ds > LEN / 2) ds -= LEN; if (ds < -LEN / 2) ds += LEN;
      if (Math.abs(ds) > 60) ds = 0;
      P.last = m2.s; P.total += ds; P.dist = m2.d;
      const lap = Math.max(0, Math.floor(P.total / LEN));
      if (lap > P.lap && lap < LAPS) { P.lap = lap; P.lapFlash = 1.2; sfx('coin'); }
      if (!P.done && P.total >= LAPS * LEN) { P.done = true; P.finishT = t; sfx('win', { vol: 0.8 }); }
      P.lapFlash = Math.max(0, P.lapFlash - dt);
      if (m2.d > HWID && P.v > 60 && Math.floor(t * 60) % 4 === 0) P.smoke.push({ x: P.x, y: P.y, t: 0 });
      for (const s of P.smoke) s.t += dt;
      P.smoke = P.smoke.filter((s) => s.t < 0.5);
      if (off && !P.off) sfx('buzz', { vol: 0.5 });
      if (inp.pressed) sfx('tick', { vol: 0.5, pitch: 1.3 });
      P.off = off;
    }

    function stadium(ctx, cx, R) {
      ctx.beginPath(); ctx.arc(cx, ytop, R, PI, 0); ctx.lineTo(cx + R, ybot); ctx.arc(cx, ybot, R, 0, PI); ctx.closePath();
    }
    function drawHalf(ctx, i) {
      const P = pl[i], cx = P.cx, x0 = i * HW;
      ctx.save(); ctx.beginPath(); ctx.rect(x0, 0, HW, h); ctx.clip();
      ctx.fillStyle = '#d6f5dc'; ctx.fillRect(x0, 0, HW, h);
      ctx.lineJoin = 'round';
      stadium(ctx, cx, RC); ctx.strokeStyle = D.COL.ink; ctx.lineWidth = HWID * 2 + 14; ctx.stroke();
      ctx.strokeStyle = '#e8e4f2'; ctx.lineWidth = HWID * 2; ctx.stroke();
      ctx.setLineDash([22, 22]); ctx.strokeStyle = D.COL.white; ctx.lineWidth = 5; ctx.stroke(); ctx.setLineDash([]);
      stadium(ctx, cx, RC - HWID); ctx.fillStyle = '#b8e8c4'; ctx.fill(); ctx.strokeStyle = D.COL.ink; ctx.lineWidth = 5; ctx.stroke();
      // infield doodles
      D.circle(ctx, cx, CY - 70, 18, D.COL.pink, { lw: 3 }); D.circle(ctx, cx, CY + 60, 14, D.COL.yellow, { lw: 3 });
      D.text(ctx, 'Runde ' + Math.min(LAPS, P.lap + 1) + '/' + LAPS, cx, CY, { size: 30, color: D.COL.ink });
      // start line
      const sx = cx - RC - HWID, ex = cx - RC + HWID;
      for (let k = 0; k < 6; k++) { ctx.fillStyle = k % 2 ? D.COL.ink : D.COL.white; ctx.fillRect(sx + k * (ex - sx) / 6, ybot - 8, (ex - sx) / 6, 8); ctx.fillStyle = k % 2 ? D.COL.white : D.COL.ink; ctx.fillRect(sx + k * (ex - sx) / 6, ybot, (ex - sx) / 6, 8); }
      for (const s of P.smoke) { ctx.globalAlpha = 0.5 - s.t; D.circle(ctx, s.x, s.y, 8 + s.t * 20, D.COL.grey, { lw: 0 }); }
      ctx.globalAlpha = 1;
      // car
      ctx.save(); ctx.translate(P.x, P.y); ctx.rotate(P.phi + PI / 2);
      D.shadow(ctx, 4, 6, 24, 30);
      D.rect(ctx, -18, -28, 36, 56, D.PCOL[i], { lw: 4, r: 12, pat: D.PPAT[i] });
      D.rect(ctx, -22, -20, 8, 14, D.COL.ink, { lw: 0, r: 3 }); D.rect(ctx, 14, -20, 8, 14, D.COL.ink, { lw: 0, r: 3 });
      D.rect(ctx, -22, 8, 8, 14, D.COL.ink, { lw: 0, r: 3 }); D.rect(ctx, 14, 8, 8, 14, D.COL.ink, { lw: 0, r: 3 });
      ctx.restore();
      D.blob(ctx, P.x, P.y, 14, D.COL.white, { look: [P.x + Math.cos(P.phi) * 50, P.y + Math.sin(P.phi) * 50], lw: 3 });
      if (P.lapFlash > 0 && !P.done) D.sticker(ctx, 'Runde ' + (P.lap + 1) + '!', cx, 150, D.COL.yellow, 36);
      if (P.done) D.sticker(ctx, 'Mål!', cx, 150, D.COL.green, 44);
      if (!P.done && P.dist > HWID && t > 0.1) D.text(ctx, 'Utenfor!', P.x, P.y - 40, { size: 24, color: D.COL.red, stroke: D.COL.white });
      ctx.restore();
    }

    // Computer opponent (player index 1): steers toward a look-ahead point on the centre line.
    const lv = Math.min(1, (api.level ?? 0.2) / 0.5);
    let acc = 0, bias = 0, biasT = 0;
    const pt = (P, s) => {
      s = ((s % LEN) + LEN) % LEN; const cx = P.cx;
      if (s < S) return [cx - RC, ybot - s];
      if (s < S + PI * RC) { const a = -PI + (s - S) / RC; return [cx + RC * Math.cos(a), ytop + RC * Math.sin(a)]; }
      if (s < 2 * S + PI * RC) return [cx + RC, ytop + (s - S - PI * RC)];
      const a = (s - 2 * S - PI * RC) / RC; return [cx + RC * Math.cos(a), ybot + RC * Math.sin(a)];
    };
    const cpuAi = (dt) => {
      const P = pl[1]; acc += dt; biasT -= dt;
      if (biasT <= 0) { bias = (rng() - 0.5) * 2 * (2.6 + (1 - lv) * 2.4); biasT = 0.4 + rng() * 0.6; }
      if (acc < 0.03 + (1 - lv) * (1 - lv) * 0.45) return;
      acc = 0;
      const m = prog(P, P.x, P.y), [tx, ty] = pt(P, m.s + 75);
      let err = Math.atan2(ty - P.y, tx - P.x) - P.phi; err = Math.atan2(Math.sin(err), Math.cos(err));
      input.drive(1, { held: err + bias > 0.04 });
    };
    return {
      ai: cpuAi,
      update(dt) {
        t += dt;
        if (over) { endT += dt; if (endT > 1.2 && over !== 'done') { over = 'done'; api.roundOver(winner); } return; }
        step(0, dt); step(1, dt);
        const a = pl[0], b = pl[1];
        if (a.done || b.done) {
          winner = a.done && b.done ? (a.finishT <= b.finishT ? 0 : 1) : a.done ? 0 : 1;
          if (a.done && b.done && Math.abs(a.finishT - b.finishT) < 1e-6) winner = a.total > b.total ? 0 : a.total < b.total ? 1 : -1;
          over = true;
        } else if (t >= TMAX) {
          winner = Math.abs(a.total - b.total) < 1 ? -1 : a.total > b.total ? 0 : 1; over = true; sfx('go');
        }
      },
      draw(ctx) {
        D.paper(ctx, w, h);
        drawHalf(ctx, 0); drawHalf(ctx, 1);
        D.line(ctx, HW, 0, HW, h, 6);
        if (t < 4) D.text(ctx, 'Hold for å svinge – slipp for å kjøre rett!', HW, h - 18, { size: 24, stroke: D.COL.white });
        if (over) D.sticker(ctx, winner < 0 ? 'Uavgjort!' : 'Ferdig!', HW, 100, D.COL.yellow, 48);
      },
    };
  },
};
