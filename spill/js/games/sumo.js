import * as D from '../core/doodle.js';

export default {
  create(api) {
    const { w, h, input, sfx } = api;
    const cx = w / 2, cy = h / 2 + 24, R0 = 270, r = 38;
    let t = 0, over = false, endT = 0, shake = 0;
    const b = [0, 1].map((i) => ({
      x: cx + (i ? 150 : -150), y: cy, vx: 0, vy: 0, ang: i ? Math.PI * 0.2 : Math.PI * 0.8,
      cd: 0, sq: 0, fall: 0, out: false,
    }));
    const ringR = () => Math.max(90, R0 - Math.max(0, t - 12) * 7);

    let react = 0.1 + Math.min(1, api.level / 0.5) * 0.6;
    return {
      // Computer opponent (player 2): dash when the arrow points at the other blob.
      ai(dt) {
        if (over) return;
        const me = b[1], o = b[0], lv = D.clamp(api.level / 0.5, 0, 1);
        react -= dt;
        // weaker levels: sometimes misjudge and aim at the ring edge (away from the centre) instead of the opponent
        if (react <= 0 && !me.mis) me.mis = false;
        const toOpp = Math.atan2(o.y - me.y, o.x - me.x), outward = Math.atan2(me.y - cy, me.x - cx);
        if (me.pick === undefined || me.cd > 0) me.pick = null;
        if (me.pick === null && me.cd <= 0) me.pick = api.rng() < 0.95 * (1 - lv) ** 1.2 ? outward : toOpp;
        const want = me.pick ?? toOpp;
        const lead = 3.4 * (input.cpuLag || 0) * (0.4 + 0.6 * lv); // the pulse lands cpuLag seconds later; the arrow keeps spinning meanwhile
        const ang = me.ang - lead, d = Math.atan2(Math.sin(ang - want), Math.cos(ang - want));
        const safe = lv < 0.5 || Math.hypot(o.x - cx, o.y - cy) > Math.hypot(me.x - cx, me.y - cy) - 15; // careful: don't shoot past the opponent over my own edge
        if (Math.abs(d) < 0.1 + 1.0 * (1 - lv) ** 2 && me.cd <= 0 && react <= 0 && safe) { input.pulse(1); react = 0.1 + lv * 0.5 + api.rng() * 0.3; me.pick = null; }
      },
      update(dt) {
        t += dt; shake = Math.max(0, shake - dt * 4);
        if (over) { endT += dt; for (const p of b) if (p.out) p.fall += dt; if (endT > 0.7) { api.roundOver(over === 'draw' ? -1 : over - 1); over = 'done'; } return; }
        b.forEach((p, i) => {
          p.ang += (i ? -1 : 1) * 3.4 * dt; p.cd -= dt; p.sq = Math.max(0, p.sq - dt * 5);
          if (input.p[i].pressed && p.cd <= 0) {
            p.vx += Math.cos(p.ang) * 760; p.vy += Math.sin(p.ang) * 760; p.cd = 0.8; p.sq = 1; sfx('whoosh');
          }
          const f = Math.exp(-1.7 * dt); p.vx *= f; p.vy *= f;
          p.x += p.vx * dt; p.y += p.vy * dt;
        });
        const [a, c] = b, dx = c.x - a.x, dy = c.y - a.y, d = Math.hypot(dx, dy) || 1;
        if (d < r * 2) {
          const nx = dx / d, ny = dy / d, ov = r * 2 - d;
          a.x -= nx * ov / 2; a.y -= ny * ov / 2; c.x += nx * ov / 2; c.y += ny * ov / 2;
          const rv = (c.vx - a.vx) * nx + (c.vy - a.vy) * ny;
          if (rv < 0) {
            const j = -rv * 1.25;
            a.vx -= nx * j; a.vy -= ny * j; c.vx += nx * j; c.vy += ny * j;
            a.sq = c.sq = 1; shake = 1; sfx('bonk');
          }
        }
        const R = ringR();
        b.forEach((p) => { if (Math.hypot(p.x - cx, p.y - cy) > R + r * 0.4 && !p.out) { p.out = true; sfx('splash'); } });
        if (b[0].out || b[1].out) over = b[0].out && b[1].out ? 'draw' : b[0].out ? 2 : 1;
      },
      draw(ctx) {
        D.paper(ctx, w, h);
        ctx.save();
        if (shake) ctx.translate((Math.random() - 0.5) * 8 * shake, (Math.random() - 0.5) * 8 * shake);
        const R = ringR();
        D.shadow(ctx, cx, cy + R + 8, R * 0.95, R * 0.14);
        D.circle(ctx, cx, cy, R, '#fff0c2', { lw: 6 });
        D.circle(ctx, cx, cy, R - 22, null, { lw: 3, stroke: D.COL.orange });
        D.line(ctx, cx - 18, cy, cx + 18, cy, 4, D.COL.orange);
        b.forEach((p, i) => {
          const k = p.out ? Math.max(0, 1 - p.fall * 1.6) : 1;
          const sq = 1 + p.sq * 0.25;
          const o = b[1 - i];
          D.blob(ctx, p.x, p.y, r * k, D.PCOL[i], { pat: D.PPAT[i], sx: sq, sy: 2 - sq, look: [o.x, o.y], seed: i });
          if (!p.out && !over) {
            const ax = p.x + Math.cos(p.ang) * (r + 20), ay = p.y + Math.sin(p.ang) * (r + 20);
            D.poly(ctx, [[ax + Math.cos(p.ang) * 14, ay + Math.sin(p.ang) * 14], [ax + Math.cos(p.ang + 2.3) * 12, ay + Math.sin(p.ang + 2.3) * 12], [ax + Math.cos(p.ang - 2.3) * 12, ay + Math.sin(p.ang - 2.3) * 12]], p.cd > 0 ? D.COL.grey : D.COL.red, { lw: 3 });
          }
        });
        ctx.restore();
        if (t < 3) D.text(ctx, 'Trykk når pila peker mot den andre!', w / 2, h - 36, { size: 28 });
      },
    };
  },
};
