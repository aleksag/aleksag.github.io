import * as D from '../core/doodle.js';

// Tanks always roll forward; left/right rotates. Auto-fire every 1.2 s, bullets bounce twice off walls.
export default {
  create(api) {
    const { w, h, input, sfx } = api;
    const AX0 = 40, AY0 = 76, AX1 = w - 40, AY1 = h - 24, FIRE = 1.2, TR = 22, BR = 6, LIMIT = 50;
    const half = [[200, 180, 150, 26], [200, 514, 150, 26], [390, 300, 26, 130], [520, 130, 26, 150], [520, 440, 26, 150], [300, 340, 40, 26]];
    const walls = [];
    half.forEach(([x, y, ww, hh]) => { walls.push([x, y, ww, hh]); walls.push([w - x - ww, y, ww, hh]); });
    walls.push([620, 320, 40, 80]);
    const solids = walls.concat([[0, 0, w, AY0], [0, AY1, w, h], [0, 0, AX0, h], [AX1, 0, w, h]].map(([a, b, c, d]) => [a, b, c - a, d - b]));
    const tk = [0, 1].map((i) => ({ x: i ? AX1 - 90 : AX0 + 90, y: h / 2 + 10, a: i ? Math.PI : 0, cd: 0.7 + i * 0.05, dead: false, rec: 0 }));
    const bl = [];
    let t = 0, over = false, endT = 0, closed = false, winner = -1, msg = '';

    const hit = (x, y, r, [rx, ry, rw, rh]) => {
      const qx = D.clamp(x, rx, rx + rw), qy = D.clamp(y, ry, ry + rh);
      return (x - qx) * (x - qx) + (y - qy) * (y - qy) < r * r;
    };
    function pushOut(p, r) {
      for (const [rx, ry, rw, rh] of solids) {
        const qx = D.clamp(p.x, rx, rx + rw), qy = D.clamp(p.y, ry, ry + rh);
        let dx = p.x - qx, dy = p.y - qy; const d = Math.hypot(dx, dy);
        if (d < r) {
          if (d < 0.001) { const cxm = rx + rw / 2, cym = ry + rh / 2; if (Math.abs(p.x - cxm) / rw > Math.abs(p.y - cym) / rh) { dx = p.x > cxm ? 1 : -1; dy = 0; } else { dy = p.y > cym ? 1 : -1; dx = 0; } p.x += dx * r; p.y += dy * r; }
          else { p.x += dx / d * (r - d); p.y += dy / d * (r - d); }
        }
      }
    }
    function fire(i) {
      const p = tk[i];
      bl.push({ x: p.x + Math.cos(p.a) * (TR + 10), y: p.y + Math.sin(p.a) * (TR + 10), vx: Math.cos(p.a) * 340, vy: Math.sin(p.a) * 340, b: 0, own: i, age: 0 });
      p.rec = 1; sfx('hit', { pitch: 0.7 + i * 0.15, vol: 0.6 });
    }

    const wrapA = (a) => Math.atan2(Math.sin(a), Math.cos(a));
    let aOff = 0, aOffT = 0, confT = 0, conf = false;
    const blocked = (x, y) => solids.some((s) => hit(x, y, 14, s));
    const los = (a, b) => { for (let k = 1; k < 20; k++) { const x = a.x + (b.x - a.x) * k / 20, y = a.y + (b.y - a.y) * k / 20; if (solids.some((s) => hit(x, y, 4, s))) return false; } return true; };
    return {
      // Computer (player 2): turn toward the enemy (with lead on hard), steer away from walls and incoming bullets.
      ai(dt) {
        if (over) return;
        const me = tk[1], en = tk[0], lvl = api.level / 0.5;
        aOffT -= dt; if (aOffT <= 0) { aOffT = 0.8; aOff = api.rng.range(-1, 1) * 0.2; }
        const dist = D.dist(me.x, me.y, en.x, en.y), lead = lvl * 1.0 * dist / 340;
        const ex = en.x + Math.cos(en.a) * 120 * lead, ey = en.y + Math.sin(en.a) * 120 * lead;
        let want = Math.atan2(ey - me.y, ex - me.x) + aOff;
        confT -= dt; if (confT <= 0) { confT = 1.5; conf = api.rng() < Math.max(0, 0.9 - 1.3 * lvl); }
        const probe = (a, d) => blocked(me.x + Math.cos(a) * d, me.y + Math.sin(a) * d);
        if (conf) want = Math.round(me.a / (Math.PI / 2)) * Math.PI / 2;
        else if (probe(me.a, 2 + lvl * lvl * 80)) {
          const fl = !probe(me.a - 0.8, 58), fr = !probe(me.a + 0.8, 58);
          want = me.a + (fr && !fl ? 1 : fl && !fr ? -1 : (Math.sin(t * 3) > 0 ? 1 : -1)) * 1.2;
        } else if (lvl > 5) {
          for (const b of bl) {
            if (b.own === 1 && b.b === 0) continue;
            const rx = me.x - b.x, ry = me.y - b.y, sp = Math.hypot(b.vx, b.vy), along = (rx * b.vx + ry * b.vy) / sp;
            const perp = Math.abs(rx * b.vy - ry * b.vx) / sp;
            if (along > 0 && along < 170 && perp < 40) { const s = (rx * b.vy - ry * b.vx) >= 0 ? 1 : -1; want = Math.atan2(b.vy, b.vx) + s * 1.57; break; }
          }
        }
        const e = wrapA(want - me.a), dead = 0.05;
        input.drive(1, { left: e < -dead, right: e > dead });
      },
      update(dt) {
        t += dt;
        tk.forEach((p) => { p.rec = Math.max(0, p.rec - dt * 6); });
        if (over) { endT += dt; if (endT > 0.9 && !closed) { closed = true; api.roundOver(winner); } return; }
        tk.forEach((p, i) => {
          const q = input.p[i];
          if (q.left && !q.right) p.a -= 2.7 * dt; else if (q.right && !q.left) p.a += 2.7 * dt;
          p.x += Math.cos(p.a) * 120 * dt; p.y += Math.sin(p.a) * 120 * dt;
          pushOut(p, TR);
          p.cd -= dt; if (p.cd <= 0) { p.cd = t > 30 ? 0.7 : FIRE; fire(i); }
        });
        for (let k = bl.length - 1; k >= 0; k--) {
          const b = bl[k]; b.age += dt;
          b.x += b.vx * dt; if (solids.some((s) => hit(b.x, b.y, BR, s))) { b.x -= b.vx * dt; b.vx = -b.vx; b.b++; sfx('tick', { pitch: 1.4, vol: 0.4 }); }
          b.y += b.vy * dt; if (solids.some((s) => hit(b.x, b.y, BR, s))) { b.y -= b.vy * dt; b.vy = -b.vy; b.b++; sfx('tick', { pitch: 1.4, vol: 0.4 }); }
          if (b.b > 2 || b.age > 8) { bl.splice(k, 1); continue; }
          tk.forEach((p, i) => { if (!p.dead && (b.own !== i || b.age > 0.3) && D.dist(b.x, b.y, p.x, p.y) < TR + BR) { p.dead = true; b.dead = true; } });
          if (b.dead) bl.splice(k, 1);
        }
        if (tk[0].dead || tk[1].dead) {
          over = true; sfx('explode');
          winner = tk[0].dead && tk[1].dead ? -1 : tk[0].dead ? 1 : 0; msg = winner < 0 ? 'Begge ut!' : 'Bom!';
        } else if (t >= LIMIT) { over = true; winner = -1; msg = 'Uavgjort'; sfx('buzz'); }
      },
      draw(ctx) {
        D.paper(ctx, w, h);
        D.rect(ctx, AX0, AY0, AX1 - AX0, AY1 - AY0, '#f6f0d4', { r: 14, lw: 6 });
        walls.forEach(([x, y, ww, hh], k) => D.rect(ctx, x, y, ww, hh, '#c9a77a', { r: 6, lw: 5, seed: k }));
        tk.forEach((p, i) => {
          if (p.dead) { D.star(ctx, p.x, p.y, 40 + Math.sin(t * 20) * 4, D.COL.red, { lw: 5 }); D.star(ctx, p.x, p.y, 22, D.COL.yellow, { lw: 3 }); return; }
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a);
          D.rect(ctx, -26, -30, 52, 12, D.COL.ink, { r: 4, lw: 0 }); D.rect(ctx, -26, 18, 52, 12, D.COL.ink, { r: 4, lw: 0 });
          D.rect(ctx, 6, -5 + 0, 30 - p.rec * 8, 10, D.COL.grey, { r: 3, lw: 4 });
          ctx.restore();
          const o = tk[1 - i];
          D.blob(ctx, p.x, p.y, TR + 1, D.PCOL[i], { pat: D.PPAT[i], look: [o.x, o.y], seed: i });
          const f = D.clamp(1 - p.cd / FIRE, 0, 1);
          ctx.beginPath(); ctx.arc(p.x, p.y, TR + 9, -Math.PI / 2, -Math.PI / 2 + f * D.TAU); ctx.strokeStyle = D.COL.ink; ctx.lineWidth = 3; ctx.stroke();
        });
        bl.forEach((b) => D.circle(ctx, b.x, b.y, BR + 1, b.b ? D.COL.red : D.PCOL[b.own], { lw: 3 }));
        D.text(ctx, String(Math.max(0, Math.ceil(LIMIT - t))), w / 2, 40, { size: 30, color: D.COL.ink });
        if (t < 3) D.text(ctx, 'Skuddene spretter!', w / 2, h / 2 - 90, { size: 34, stroke: D.COL.paper });
        if (over) D.sticker(ctx, msg, w / 2, h / 2, D.COL.yellow, 56);
      },
    };
  },
};
