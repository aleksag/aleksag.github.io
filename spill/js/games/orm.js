import * as D from '../core/doodle.js';

// Light-cycle worms on a grid: turn left/right, trails are walls, last one alive wins.
export default {
  create(api) {
    const { w, h, input, sfx } = api;
    const CS = 16, COLS = 80, ROWS = 40, OX = 0, OY = 72;
    const DX = [1, 0, -1, 0], DY = [0, 1, 0, -1];
    const occ = new Uint8Array(COLS * ROWS);
    const pl = [0, 1].map((i) => ({ c: i ? 69 : 10, r: 20, dir: i ? 2 : 0, pend: [], pts: [], dead: false }));
    pl.forEach((p) => { p.pts.push([p.c, p.r]); occ[p.r * COLS + p.c] = 1; });
    let t = 0, acc = 0, over = false, endT = 0, closed = false, boom = 0, steps = 0;
    const iv = () => Math.max(0.045, 0.1 - t * 0.0011);
    const cx = (c) => OX + (c + 0.5) * CS, cy = (r) => OY + (r + 0.5) * CS;

    function step() {
      steps++;
      const nx = [], ny = [];
      pl.forEach((p) => {
        if (p.pend.length) { const tn = p.pend.shift(); p.dir = (p.dir + tn + 4) % 4; p.pts.push([p.c, p.r]); }
        nx.push(p.c + DX[p.dir]); ny.push(p.r + DY[p.dir]);
      });
      const bad = pl.map((p, i) => nx[i] < 0 || ny[i] < 0 || nx[i] >= COLS || ny[i] >= ROWS || occ[ny[i] * COLS + nx[i]] === 1);
      if (nx[0] === nx[1] && ny[0] === ny[1]) bad[0] = bad[1] = true;
      pl.forEach((p, i) => {
        if (bad[i]) { p.dead = true; return; }
        p.c = nx[i]; p.r = ny[i]; occ[p.r * COLS + p.c] = 1;
      });
      if (steps % 6 === 0) sfx('tick', { pitch: 0.8 + Math.min(0.8, t * 0.02), vol: 0.25 });
      if (pl[0].dead || pl[1].dead) { over = true; boom = 1; sfx('explode'); sfx('lose', { vol: 0.5 }); }
    }

    // --- computer opponent state ---
    let danger = 0, cool = 0;
    const free = (p, d, max) => {
      let c = p.c, r = p.r, n = 0;
      while (n < max) { c += DX[d]; r += DY[d]; if (c < 0 || r < 0 || c >= COLS || r >= ROWS || occ[r * COLS + c]) break; n++; }
      return n;
    };
    return {
      // Computer (player 2): look ahead, turn toward the freer side; lookahead and reaction scale with level.
      ai(dt) {
        if (over) return;
        const p = pl[1], lvl = api.level / 0.5; cool -= dt;
        if (p.pend.length || cool > 0) return;
        const look = Math.round(lvl * 4);
        if (free(p, p.dir, look + 1) > look) {
          danger = 0;
          if (api.rng() < Math.pow(1 - lvl, 2) * 0.12) { const fl = free(p, (p.dir + 3) % 4, 14), fr = free(p, (p.dir + 1) % 4, 14); input.pulse(1, fl < fr ? 'left' : 'right'); cool = 0.3; }
          return;
        }
        danger += dt; if (danger < 0.02 + (1 - lvl) * 0.3) return;
        danger = 0;
        if (api.rng() < (1 - lvl) * 0.9) { cool = 0.1; return; }
        const fl = free(p, (p.dir + 3) % 4, 14), fr = free(p, (p.dir + 1) % 4, 14);
        let left = fl === fr ? api.rng() < 0.5 : fl > fr;
        if (api.rng() < 0.2 + (1 - lvl) * 0.5) left = !left;
        input.pulse(1, left ? 'left' : 'right'); cool = 0.05;
      },
      update(dt) {
        t += dt; boom = Math.max(0, boom - dt * 2);
        if (over) { endT += dt; if (endT > 0.9 && !closed) { closed = true; api.roundOver(pl[0].dead && pl[1].dead ? -1 : pl[0].dead ? 1 : 0); } return; }
        pl.forEach((p, i) => {
          const q = input.p[i];
          if (q.leftPressed && p.pend.length < 2) { p.pend.push(-1); sfx('blip', { pitch: 1.2, vol: 0.35 }); }
          if (q.rightPressed && p.pend.length < 2) { p.pend.push(1); sfx('blip', { pitch: 1.5, vol: 0.35 }); }
        });
        acc += dt;
        while (acc >= iv() && !over) { acc -= iv(); step(); }
      },
      draw(ctx) {
        D.paper(ctx, w, h);
        D.rect(ctx, OX + 4, OY - 6, w - 8, ROWS * CS + 12, '#f0fbec', { r: 14, lw: 5 });
        const frac = over ? 0 : Math.min(1, acc / iv());
        pl.forEach((p, i) => {
          const hx = cx(p.c) + DX[p.dir] * CS * frac, hy = cy(p.r) + DY[p.dir] * CS * frac;
          ctx.lineJoin = 'round'; ctx.lineCap = 'round';
          const path = () => { ctx.beginPath(); p.pts.forEach(([c, r], k) => (k ? ctx.lineTo(cx(c), cy(r)) : ctx.moveTo(cx(c), cy(r)))); ctx.lineTo(hx, hy); };
          path(); ctx.strokeStyle = D.COL.ink; ctx.lineWidth = 14; ctx.stroke();
          path(); ctx.strokeStyle = D.PCOL[i]; ctx.lineWidth = 8; ctx.stroke();
          const ang = p.dir * Math.PI / 2;
          if (p.dead) {
            D.star(ctx, hx, hy, 26 + (1 - boom) * 16, D.COL.red, { lw: 4 });
          } else {
            D.blob(ctx, hx, hy, 15, D.PCOL[i], { pat: D.PPAT[i], lw: 3, look: [hx + Math.cos(ang) * 80, hy + Math.sin(ang) * 80], seed: i });
          }
        });
        if (t < 2.5) {
          D.text(ctx, 'Sving unna sporet!', w / 2, h / 2 - 80, { size: 40, color: D.COL.ink, stroke: D.COL.paper });
          pl.forEach((p, i) => D.text(ctx, i ? 'høyre/venstre' : 'venstre/høyre', cx(p.c) + (i ? -90 : 90), cy(p.r) + 34, { size: 22, color: D.PCOL[i], stroke: D.COL.ink, sw: 5 }));
        }
        if (over && pl[0].dead && pl[1].dead) D.sticker(ctx, 'Smell!', w / 2, h / 2, D.COL.yellow, 52);
        else if (over) D.sticker(ctx, 'Krasj!', pl[0].dead ? cx(pl[0].c) : cx(pl[1].c), Math.max(150, cy(pl[0].dead ? pl[0].r : pl[1].r) - 50), D.COL.pink, 40);
      },
    };
  },
};
