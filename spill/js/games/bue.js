import * as D from '../core/doodle.js';

// Bueskyting: 5 arrows each, alternating. Crosshair sways, wind is seeded per arrow. Highest total wins.
export default {
  create(api) {
    const { w, h, input, sfx, rng } = api;
    const TX = 640, TY = 330, RING = 17, NR = 10, TIMEOUT = 4.2;
    const total = [0, 0], pips = [[], []];
    const arrows = []; // stuck: {x,y,o}
    const ph = [rng.range(0, 6), rng.range(0, 6), rng.range(0, 6), rng.range(0, 6)];
    let res = -2, shot = 0, turn = api.firstPlayer, t = 0, aimT = 0, state = 'aim', wind = 0, fly = null, st = 0, last = null, done = false, endT = 0, winner = -2, extra = false;
    const newWind = () => { wind = rng.range(-1, 1) * 60; };
    newWind();
    const sway = (off = 0) => {
      const k = 1 + Math.min(0.5, shot * 0.04);
      const a = aimT + off;
      return [TX + Math.sin(a * 2.1 * k + ph[0]) * 140 + Math.sin(a * 3.3 + ph[1]) * 40, TY + Math.sin(a * 1.7 * k + ph[2]) * 110 + Math.sin(a * 2.9 + ph[3]) * 30];
    };
    const score = (x, y) => { const d = Math.hypot(x - TX, y - TY); return d >= RING * NR ? 0 : NR - Math.floor(d / RING); };

    function release() {
      const [cx, cy] = sway();
      fly = { sx: turn ? 1100 : 180, sy: 560, tx: cx + wind, ty: cy + 14, p: 0 };
      state = 'fly'; sfx('whoosh', { pitch: 1.4 });
    }
    function next() {
      shot++;
      const per = Math.floor(shot / 2);
      if (shot >= 10 && shot % 2 === 0 && total[0] !== total[1]) { finishRound(total[0] > total[1] ? 0 : 1); return; }
      if (shot >= 16 && shot % 2 === 0) { finishRound(-1); return; }
      extra = shot >= 10;
      turn = (api.firstPlayer + shot) % 2; aimT = 0; newWind(); state = 'aim'; void per;
    }
    function finishRound(wn) { done = true; winner = wn; res = wn; state = 'end'; if (wn >= 0) sfx('win'); else sfx('draw'); }

    let aiBad = false, aiOx = 0, aiOy = 0, aiDelay = 0.8, aiShot = -1, aiSent = -9;
    const lvl = Math.min(1, (api.level ?? 0.2) / 0.5);
    return {
      ai() {
        if (done || state !== 'aim' || turn !== 1) return;
        if (aiShot !== shot) { aiShot = shot; aiDelay = 0.5 + rng.range(0, 0.5) + (1 - lvl) * 0.8; aiSent = -9; const ra = rng.range(0, 6.283), rr = rng.range(0.7, 1) * (1 - lvl) * 150 + rng.range(0, 70); aiOx = Math.cos(ra) * rr; aiOy = Math.sin(ra) * rr; aiBad = rng.chance(0.18 + (1 - lvl) * 0.7); }
        if (aimT < aiDelay || aimT - aiSent < 0.6) return;
        const [cx, cy] = sway((input.cpuLag || 0) * (aiBad ? 1 : (0.3 + 0.7 * lvl) * (0.7 + 0.6 * lvl)));
        const thr = 24 + (1 - lvl) * 40 + (aimT - aiDelay) * 22;
        const dd = Math.hypot(cx + wind - TX - aiOx, cy + 14 - TY - aiOy);
        if (aiBad ? Math.hypot(cx + wind - TX, cy + 14 - TY) > 125 : dd < thr) { aiSent = aimT; input.pulse(1); }
      },
      update(dt) {
        t += dt;
        if (done) { endT += dt; if (endT > 1.6 && winner > -2) { const wn = winner; winner = -2; api.roundOver(wn); } return; }
        if (state === 'aim') {
          aimT += dt;
          if (input.p[turn].pressed || aimT > TIMEOUT) release();
        } else if (state === 'fly') {
          fly.p += dt / 0.4;
          if (fly.p >= 1) {
            const s = score(fly.tx, fly.ty); last = { s, x: fly.tx, y: fly.ty };
            arrows.push({ x: fly.tx, y: fly.ty, o: turn });
            total[turn] += s; pips[turn].push(s); fly = null; state = 'show'; st = 0;
            if (s >= 10) { sfx('coin'); sfx('win', { vol: 0.5 }); } else if (s > 0) { sfx('hit', { pitch: 0.8 + s * 0.06 }); sfx('coin', { pitch: 0.6 + s * 0.08 }); } else sfx('buzz');
          }
        } else if (state === 'show') { st += dt; if (st > 1.1) next(); }
      },
      draw(ctx) {
        D.paper(ctx, w, h);
        D.rect(ctx, -20, 600, w + 40, 140, '#bfe8b0', { r: 0, lw: 5 });
        // stand
        D.line(ctx, TX - 70, 620, TX - 20, TY + 170, 10, '#8a5a2b'); D.line(ctx, TX + 70, 620, TX + 20, TY + 170, 10, '#8a5a2b');
        // target
        const cols = [D.COL.white, D.COL.white, D.COL.ink, D.COL.ink, D.COL.blue, D.COL.blue, D.COL.red, D.COL.red, D.COL.yellow, D.COL.yellow];
        for (let r = NR; r >= 1; r--) D.circle(ctx, TX, TY, r * RING, cols[r - 1], { lw: r === NR ? 6 : 2, stroke: r > 6 && r < 9 ? D.COL.white : D.COL.ink });
        for (const a of arrows) {
          D.line(ctx, a.x, a.y, a.x + (a.o ? 60 : -60), a.y + 36, 6, D.PCOL[a.o]);
          D.circle(ctx, a.x, a.y, 4, D.COL.ink, { lw: 0 });
        }
        // archers
        for (let i = 0; i < 2; i++) {
          const x = i ? 1100 : 180, act = turn === i && !done;
          D.shadow(ctx, x, 625, 60);
          D.blob(ctx, x, 560, 58, D.PCOL[i], { pat: D.PPAT[i], look: [TX, TY], lw: 5, sy: act ? 1.05 : 1 });
          const s = i ? -1 : 1;
          ctx.save(); ctx.translate(x + s * 62, 548); ctx.scale(s, 1);
          ctx.beginPath(); ctx.arc(0, 0, 44, -1.1, 1.1); ctx.strokeStyle = '#8a5a2b'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.stroke();
          ctx.beginPath(); ctx.moveTo(Math.cos(-1.1) * 44, Math.sin(-1.1) * 44); ctx.lineTo(Math.cos(1.1) * 44, Math.sin(1.1) * 44); ctx.strokeStyle = D.COL.ink; ctx.lineWidth = 2; ctx.stroke();
          ctx.restore();
          // score board
          const bx = i ? 1020 : 60;
          D.rect(ctx, bx, 628, 200, 78, D.COL.white, { r: 14, lw: 4 });
          D.text(ctx, String(total[i]), bx + 100, 653, { size: 38 });
          for (let k = 0; k < Math.max(5, pips[i].length); k++) {
            const px = bx + 100 + (k - (Math.max(5, pips[i].length) - 1) / 2) * 30;
            D.circle(ctx, px, 692, 10, k < pips[i].length ? (pips[i][k] >= 9 ? D.COL.yellow : pips[i][k] > 0 ? D.COL.green : D.COL.red) : D.COL.paper, { lw: 3 });
          }
          if (act) D.sticker(ctx, `Din tur!`, x, 460, D.PCOL[i], 32, i ? 0.05 : -0.05);
        }
        // wind
        const wl = Math.abs(wind) / 60;
        D.text(ctx, wl < 0.12 ? 'Vind: stille' : 'Vind', w / 2, 82, { size: 26 });
        if (wl >= 0.12) {
          const d = Math.sign(wind), L = 30 + wl * 90;
          D.line(ctx, w / 2 - d * L / 2, 114, w / 2 + d * L / 2, 114, 8, D.COL.blue);
          D.line(ctx, w / 2 + d * L / 2, 114, w / 2 + d * (L / 2 - 14), 102, 8, D.COL.blue);
          D.line(ctx, w / 2 + d * L / 2, 114, w / 2 + d * (L / 2 - 14), 126, 8, D.COL.blue);
        }
        if (extra && !done) D.text(ctx, 'Ekstraomgang!', w / 2, 150, { size: 28, color: D.COL.red });
        // crosshair / flying arrow
        if (state === 'aim') {
          const [cx, cy] = sway();
          D.circle(ctx, cx, cy, 24, null, { lw: 5, stroke: D.PCOL[turn] });
          D.line(ctx, cx - 36, cy, cx + 36, cy, 4, D.COL.ink); D.line(ctx, cx, cy - 36, cx, cy + 36, 4, D.COL.ink);
          const frac = Math.max(0, 1 - aimT / TIMEOUT);
          D.rect(ctx, TX - 80, 560, 160, 12, D.COL.white, { r: 6, lw: 3 });
          D.rect(ctx, TX - 78, 562, Math.max(4, 156 * frac), 8, frac < 0.3 ? D.COL.red : D.COL.green, { r: 4, lw: 0 });
        } else if (state === 'fly') {
          const p = fly.p, x = D.lerp(fly.sx, fly.tx, p), y = D.lerp(fly.sy, fly.ty, p) - Math.sin(p * Math.PI) * 120;
          const dx = fly.tx - fly.sx;
          D.line(ctx, x, y, x - Math.sign(dx) * 60, y + 20, 6, D.PCOL[turn]);
        } else if (state === 'show' && last) {
          D.sticker(ctx, last.s === 0 ? 'Bom!' : last.s >= 10 ? 'Blink! 10' : `+${last.s}`, last.x, last.y - 50, last.s >= 9 ? D.COL.yellow : last.s ? D.COL.green : D.COL.red, 44);
        }
        if (done) D.sticker(ctx, res === -1 ? 'Uavgjort!' : `${api.names[res]} vant!`, w / 2, 250, D.COL.yellow, 60);
      },
    };
  },
};
