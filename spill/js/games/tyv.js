import * as D from '../core/doodle.js';

// Asymmetric garden chase. Thief (swaps each round) steals 3 carrots and escapes; the dog tries to catch it.
// Both always run forward; left/right steers. Holding BOTH buttons: thief tiptoes (slow, precise), dog POUNCES (short dash).
export default {
  create(api) {
    const { w, h, input, sfx, rng } = api;
    const TH = api.firstPlayer, DG = 1 - TH;
    const X0 = 50, X1 = w - 50, Y0 = 92, Y1 = h - 30, LIMIT = 38;
    const obs = [[400, 300, 60], [880, 430, 70], [640, 600, 48], [250, 560, 44], [1010, 210, 52], [640, 220, 40]];
    const exit = { x: 1190, y: 640 };
    const carrots = [];
    for (let tries = 0; carrots.length < 3 && tries < 400; tries++) {
      const x = rng.range(180, 1080), y = rng.range(150, 620);
      if (obs.some(([ox, oy, r]) => D.dist(x, y, ox, oy) < r + 45)) continue;
      if (carrots.some((c) => D.dist(x, y, c.x, c.y) < 220)) continue;
      if (D.dist(x, y, 100, 640) < 220 || D.dist(x, y, exit.x, exit.y) < 160) continue;
      carrots.push({ x, y, got: false });
    }
    [[300, 180], [700, 400], [1100, 560]].forEach(([x, y]) => { if (carrots.length < 3) carrots.push({ x, y, got: false }); });
    const th = { x: 100, y: 640, a: -0.6, got: 0, sq: 0 };
    const dg = { x: 900, y: 190, a: Math.PI, cd: 0, pounce: 0, sq: 0 };
    let t = 0, over = false, endT = 0, closed = false, winner = -1, msg = '';

    function steer(p, q, rate, spd, dt) {
      const l = q.left, r = q.right;
      if (l && !r) p.a -= rate * dt; else if (r && !l) p.a += rate * dt;
      p.x += Math.cos(p.a) * spd * dt; p.y += Math.sin(p.a) * spd * dt;
      p.x = D.clamp(p.x, X0 + 22, X1 - 22); p.y = D.clamp(p.y, Y0 + 22, Y1 - 22);
      for (const [ox, oy, r2] of obs) {
        const d = D.dist(p.x, p.y, ox, oy), m = r2 + 20;
        if (d < m) { const k = d || 1; p.x = ox + (p.x - ox) / k * m; p.y = oy + (p.y - oy) / k * m; }
      }
    }
    const end = (wi, m, snd) => { over = true; winner = wi; msg = m; sfx(snd); };

    const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
    let off = 0, offT = 0, pr = 0;
    const avoid = (me, want) => {
      const px = me.x + Math.cos(me.a) * 66, py = me.y + Math.sin(me.a) * 66;
      for (const [ox, oy, r] of obs) if (D.dist(px, py, ox, oy) < r + 34) {
        const cross = Math.cos(me.a) * (oy - me.y) - Math.sin(me.a) * (ox - me.x);
        return me.a - (cross >= 0 ? 1 : -1) * 0.9;
      }
      if (px < X0 + 34 || px > X1 - 34 || py < Y0 + 34 || py > Y1 - 34) return Math.atan2(390 - me.y, 640 - me.x);
      return want;
    };
    return {
      // Computer (player 2): plays whichever role P2 has this round (dog chases + pounces, thief collects carrots and flees).
      ai(dt) {
        if (over) return;
        const lvl = api.level / 0.5, rng = api.rng;
        offT -= dt; if (offT <= 0) { offT = 1.0; off = rng.range(-1, 1) * (0.75 + (1 - lvl) * 3.0); }
        const dead = 0.1 + (1 - lvl) * 0.15;
        if (DG === 1) {
          if (t < 1.6) { input.drive(1, { left: false, right: false }); return; }
          const lead = lvl * 0.3, tx = th.x + Math.cos(th.a) * 178 * lead, ty = th.y + Math.sin(th.a) * 178 * lead;
          const want0 = Math.atan2(ty - dg.y, tx - dg.x) + off, want = avoid(dg, want0), e = wrap(want - dg.a);
          const d = D.dist(th.x, th.y, dg.x, dg.y), eAim = Math.abs(wrap(Math.atan2(th.y - dg.y, th.x - dg.x) - dg.a));
          if (d < 170 && eAim < 0.3 && dg.cd <= 0 && want === want0) pr += dt; else pr = 0;
          if (pr >= 0.05 + (1 - lvl) * 0.5 && pr > 0) { input.drive(1, { left: true, right: true }); pr = 0; return; }
          input.drive(1, { left: e < -dead, right: e > dead });
        } else {
          let goal = [exit.x, exit.y], bd = 1e9;
          if (th.got < 3) for (const c of carrots) if (!c.got) { const d = D.dist(c.x, c.y, th.x, th.y); if (d < bd) { bd = d; goal = [c.x, c.y]; } }
          let gx = goal[0] - th.x, gy = goal[1] - th.y; const gl = Math.hypot(gx, gy) || 1; gx /= gl; gy /= gl;
          const dd = D.dist(th.x, th.y, dg.x, dg.y), R = 30 + lvl * 100;
          if (t > 1.2 && dd < R) { const k = D.clamp((R - dd) / R * 3, 0, 3), ax = (th.x - dg.x) / (dd || 1), ay = (th.y - dg.y) / (dd || 1); gx += ax * k; gy += ay * k; }
          const want = avoid(th, Math.atan2(gy, gx) + off * 0.9), e = wrap(want - th.a);
          input.drive(1, { left: e < -dead, right: e > dead });
        }
      },
      update(dt) {
        t += dt; th.sq = Math.max(0, th.sq - dt * 4); dg.sq = Math.max(0, dg.sq - dt * 4);
        if (over) { endT += dt; if (endT > 1 && !closed) { closed = true; api.roundOver(winner); } return; }
        const qt = input.p[TH], qd = input.p[DG];
        const sneak = qt.left && qt.right;
        steer(th, sneak ? { left: false, right: false } : qt, 3.3, sneak ? 80 : 178, dt);
        const awake = t > 1.6;
        dg.cd -= dt; dg.pounce = Math.max(0, dg.pounce - dt);
        if (awake) {
          if (qd.left && qd.right && dg.cd <= 0) { dg.pounce = 0.4; dg.cd = 2.6; sfx('whoosh'); }
          steer(dg, dg.pounce > 0 ? { left: false, right: false } : qd, 2.4, dg.pounce > 0 ? 340 : 152, dt);
        }
        for (const c of carrots) if (!c.got && D.dist(th.x, th.y, c.x, c.y) < 36) { c.got = true; th.got++; th.sq = 1; sfx('coin', { pitch: 0.9 + th.got * 0.2 }); }
        if (th.got >= 3 && D.dist(th.x, th.y, exit.x, exit.y) < 50) return end(TH, 'Tyven slapp unna!', 'jump');
        if (awake && D.dist(th.x, th.y, dg.x, dg.y) < 44) { dg.sq = 1; return end(DG, 'Hunden tok tyven!', 'bonk'); }
        if (t >= LIMIT) end(DG, 'Soloppgang – tyven for sent!', 'buzz');
      },
      draw(ctx) {
        D.paper(ctx, w, h);
        D.rect(ctx, X0, Y0, X1 - X0, Y1 - Y0, '#d9f2c6', { r: 22, lw: 6 });
        for (let x = X0 + 30; x < X1; x += 60) { D.rect(ctx, x - 6, Y0 - 16, 12, 30, '#e2b98a', { r: 4, lw: 3 }); D.rect(ctx, x - 6, Y1 - 14, 12, 30, '#e2b98a', { r: 4, lw: 3 }); }
        // exit
        const open = th.got >= 3;
        D.circle(ctx, exit.x, exit.y, 44, open ? D.COL.yellow : D.COL.grey, { lw: 5 });
        D.text(ctx, open ? 'UT!' : 'port', exit.x, exit.y, { size: 28 });
        // obstacles
        obs.forEach(([x, y, r], i) => {
          D.shadow(ctx, x, y + r * 0.8, r * 0.9);
          if (i === 3) { D.circle(ctx, x, y, r, D.COL.blue, { lw: 5, seed: i }); D.circle(ctx, x - 8, y - 8, r * 0.4, null, { lw: 3, stroke: D.COL.white }); }
          else { D.circle(ctx, x, y, r, '#8fd49a', { lw: 5, seed: i }); D.circle(ctx, x + r * 0.2, y - r * 0.2, r * 0.45, '#a8e3b0', { lw: 0 }); }
        });
        for (const c of carrots) if (!c.got) {
          D.circle(ctx, c.x, c.y + 10, 20, D.COL.brown, { lw: 4, ry: 11 });
          D.poly(ctx, [[c.x - 11, c.y + 4], [c.x + 11, c.y + 4], [c.x, c.y + 30 - 6 * Math.sin(t * 4)]], D.COL.orange, { lw: 3 });
          D.line(ctx, c.x, c.y + 4, c.x - 8, c.y - 12, 5, D.COL.green); D.line(ctx, c.x, c.y + 4, c.x + 8, c.y - 12, 5, D.COL.green);
        }
        // dog
        const dl = [dg.x + Math.cos(dg.a) * 100, dg.y + Math.sin(dg.a) * 100];
        D.shadow(ctx, dg.x, dg.y + 24, 28);
        D.circle(ctx, dg.x - 24, dg.y - 14, 12, '#9a6a3f', { lw: 4, ry: 18 }); D.circle(ctx, dg.x + 24, dg.y - 14, 12, '#9a6a3f', { lw: 4, ry: 18 });
        D.blob(ctx, dg.x, dg.y, 27 + dg.sq * 4, D.COL.brown, { look: dl, seed: 3 });
        D.circle(ctx, dg.x + Math.cos(dg.a) * 16, dg.y + Math.sin(dg.a) * 16 + 8, 7, D.COL.ink, { lw: 0 });
        if (t < 1.6) D.text(ctx, 'Zzz', dg.x + 30, dg.y - 36 - Math.sin(t * 5) * 3, { size: 28, color: D.COL.blue, stroke: D.COL.paper });
        else if (dg.pounce > 0) D.text(ctx, 'VOFF!', dg.x, dg.y - 46, { size: 30, color: D.COL.red, stroke: D.COL.paper });
        D.text(ctx, 'HUND', dg.x, dg.y + 46, { size: 24, color: D.PCOL[DG], stroke: D.COL.ink, sw: 6 });
        // thief
        const tl = [th.x + Math.cos(th.a) * 100, th.y + Math.sin(th.a) * 100];
        D.shadow(ctx, th.x, th.y + 22, 24);
        for (let k = 0; k < th.got; k++) D.poly(ctx, [[th.x - 20 - k * 8, th.y + 6], [th.x - 10 - k * 8, th.y + 6], [th.x - 22 - k * 8, th.y + 30]], D.COL.orange, { lw: 3 });
        D.blob(ctx, th.x, th.y, 24 + th.sq * 5, D.PCOL[TH], { pat: D.PPAT[TH], look: tl, seed: 5 });
        D.rect(ctx, th.x - 17, th.y - 8, 34, 9, D.COL.ink, { r: 3, lw: 0 });
        D.poly(ctx, [[th.x - 16, th.y - 20], [th.x + 16, th.y - 20], [th.x + 10, th.y - 40], [th.x - 10, th.y - 40]], D.COL.ink, { lw: 3 });
        D.text(ctx, 'TYV', th.x, th.y + 44, { size: 24, color: D.PCOL[TH], stroke: D.COL.ink, sw: 6 });
        // HUD
        for (let k = 0; k < 3; k++) D.poly(ctx, [[w / 2 - 50 + k * 40, 26], [w / 2 - 30 + k * 40, 26], [w / 2 - 40 + k * 40, 56]], k < th.got ? D.COL.orange : D.COL.grey, { lw: 3 });
        D.text(ctx, String(Math.max(0, Math.ceil(LIMIT - t))), w / 2 + 110, 42, { size: 32, color: LIMIT - t < 8 ? D.COL.red : D.COL.ink });
        if (t < 3.2) D.text(ctx, `${api.names[TH]} er tyven – ${api.names[DG]} er hunden`, w / 2, h / 2 + 10, { size: 32, stroke: D.COL.paper });
        else if (t < 5 && !over) D.text(ctx, 'Begge knapper: tyv sniker, hund pouncer!', w / 2, h - 60, { size: 24, stroke: D.COL.paper });
        if (over) D.sticker(ctx, msg, w / 2, h / 2, D.COL.yellow, 46);
      },
    };
  },
};
