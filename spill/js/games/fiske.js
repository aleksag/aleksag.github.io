import * as D from '../core/doodle.js';

// Fiskefeide: each player fishes from a boat. Press = drop the hook, press again when a fish nibbles = reel it up.
// Mischief: boots (cost a fish) and crabs (snip the line) – seeded per player, so it is not always fair.
export default {
  create(api) {
    const { w, h, input, sfx, rng } = api;
    const T = 40, HW = w / 2, SURF = 280, FLOOR = 690, MAXD = 640, REST = 268;
    const lanes = [345, 435, 525, 605];
    const sched = [];
    for (let t = 1; t < T - 2; t += rng.range(0.7, 1.4)) {
      sched.push({ t, lane: rng.int(0, 3), dir: rng.sign(), speed: rng.range(70, 150), kind: rng.chance(0.15) ? 'gold' : 'fish', hue: rng.int(0, 3) });
    }
    const haz = [[], []];
    for (let i = 0; i < 2; i++) {
      for (let t = rng.range(5, 9); t < T - 3; t += rng.range(5, 9)) {
        const crab = rng.chance(0.5);
        haz[i].push({ t, kind: crab ? 'crab' : 'boot', lane: rng.int(1, 3), dir: rng.sign(), speed: crab ? rng.range(40, 70) : rng.range(60, 100), hue: 0 });
      }
    }
    const HUES = [D.COL.pink, D.COL.teal, D.COL.orange, D.COL.blue];
    const pl = [0, 1].map((i) => ({
      bx: i * HW + HW / 2, state: 'up', hy: REST, wt: 0, stun: 0, catch: null, score: 0, fish: [], si: 0, hi: 0, flash: 0, pops: [],
    }));
    let t = 0, over = false, endT = 0;

    function spawn(P, e) {
      const x0 = P.bx - HW / 2;
      const f = { kind: e.kind, x: e.dir > 0 ? x0 - 40 : x0 + HW + 40, y: e.kind === 'crab' ? FLOOR - 22 : lanes[e.lane], dir: e.dir, speed: e.speed, hue: e.hue, state: 'swim', bt: 0, ph: e.t };
      P.fish.push(f);
    }
    const pop = (P, txt, col) => P.pops.push({ x: P.bx, y: SURF - 20, t: 0, txt, col });

    function step(i, dt) {
      const P = pl[i], inp = input.p[i];
      while (P.si < sched.length && sched[P.si].t <= t) spawn(P, sched[P.si++]);
      while (P.hi < haz[i].length && haz[i][P.hi].t <= t) spawn(P, haz[i][P.hi++]);
      P.stun = Math.max(0, P.stun - dt); P.flash = Math.max(0, P.flash - dt);
      if (inp.pressed) {
        if (P.state === 'up' && P.stun <= 0) { P.state = 'down'; sfx('whoosh'); }
        else if (P.state === 'down' || P.state === 'wait') {
          const f = P.fish.find((q) => q.state === 'bite');
          if (f) { f.state = 'hooked'; P.catch = f; sfx(f.kind === 'boot' ? 'buzz' : 'coin'); }
          P.state = 'reel'; sfx('blip');
        }
      }
      if (P.state === 'down') { P.hy += 330 * dt; if (P.hy >= MAXD) { P.hy = MAXD; P.state = 'wait'; P.wt = 0; } }
      else if (P.state === 'wait') { P.wt += dt; if (P.wt > 2.2) P.state = 'reel'; }
      else if (P.state === 'reel') {
        P.hy -= 430 * dt;
        if (P.hy <= REST) {
          P.hy = REST; P.state = 'up';
          const f = P.catch;
          if (f) {
            P.catch = null; f.state = 'gone';
            if (f.kind === 'boot') { P.score = Math.max(0, P.score - 1); pop(P, 'Støvel! -1', D.COL.red); sfx('hit'); }
            else { const v = f.kind === 'gold' ? 2 : 1; P.score += v; pop(P, '+' + v, D.COL.green); sfx('splash'); sfx('coin', { pitch: 1 + v * 0.15 }); }
          }
        }
      }
      for (const f of P.fish) {
        if (f.state === 'swim' || f.state === 'spooked') {
          f.x += f.dir * f.speed * (f.state === 'spooked' ? 3 : 1) * dt;
          if (f.kind === 'crab') {
            if (P.state !== 'up' && P.hy > MAXD - 70 && Math.abs(f.x - P.bx) < 34 && P.stun <= 0) {
              if (P.catch) { P.catch.state = 'gone'; P.catch = null; }
              P.state = 'reel'; P.stun = 1.2; P.flash = 1; pop(P, 'Klipp!', D.COL.red); sfx('hit');
            }
          } else if (f.state === 'swim' && (P.state === 'down' || P.state === 'wait') && Math.abs(f.x - P.bx) < 26 && Math.abs(f.y - P.hy) < 26) {
            f.state = 'bite'; f.bt = 0.9; sfx('tick', { pitch: 1.4 });
          }
        } else if (f.state === 'bite') {
          f.bt -= dt;
          if (P.state === 'reel' || f.bt <= 0) { f.state = 'spooked'; f.dir = -f.dir; }
        } else if (f.state === 'hooked') { f.x = P.bx; f.y = P.hy + 14; }
        if (f.x < P.bx - HW / 2 - 90 || f.x > P.bx + HW / 2 + 90) { if (f.state !== 'hooked') f.state = 'gone'; }
      }
      P.fish = P.fish.filter((f) => f.state !== 'gone');
      for (const p of P.pops) p.t += dt;
      P.pops = P.pops.filter((p) => p.t < 1.2);
    }

    function fishSprite(ctx, f, tt) {
      ctx.save(); ctx.translate(f.x, f.y); ctx.scale(f.dir, 1);
      if (f.kind === 'boot') {
        D.poly(ctx, [[-14, -26], [10, -26], [10, 2], [30, 8], [30, 24], [-14, 24]], D.COL.brown, { lw: 4 });
        D.rect(ctx, -14, 12, 44, 12, '#8a5a36', { lw: 3, r: 4 });
        ctx.restore(); return;
      }
      if (f.kind === 'crab') {
        const k = Math.sin(tt * 9) * 4;
        D.circle(ctx, 0, 0, 24, D.COL.red, { lw: 4, rx: 28, ry: 20 });
        D.circle(ctx, -26, -16 + k, 11, D.COL.red, { lw: 4 }); D.circle(ctx, 26, -16 - k, 11, D.COL.red, { lw: 4 });
        D.eyes(ctx, 0, -2, 28);
        ctx.restore(); return;
      }
      const col = f.kind === 'gold' ? D.COL.yellow : HUES[f.hue];
      const wag = Math.sin(tt * 8) * 5;
      D.poly(ctx, [[-20, 0], [-42, -16 + wag], [-42, 16 - wag]], col, { lw: 4 });
      D.circle(ctx, 0, 0, 24, col, { lw: 4, rx: 30, ry: 20, pat: f.kind === 'gold' ? null : 'dots' });
      ctx.beginPath(); ctx.arc(14, -5, 6, 0, D.TAU); ctx.fillStyle = D.COL.white; ctx.fill(); ctx.strokeStyle = D.COL.ink; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.beginPath(); ctx.arc(16, -5, 2.6, 0, D.TAU); ctx.fillStyle = D.COL.ink; ctx.fill();
      if (f.state === 'bite') D.text(ctx, '!', 2, -42, { size: 36, color: D.COL.red, stroke: D.COL.white });
      ctx.restore();
    }

    function drawHalf(ctx, i) {
      const P = pl[i], x0 = i * HW, bx = P.bx;
      ctx.save(); ctx.beginPath(); ctx.rect(x0, 0, HW, h); ctx.clip();
      ctx.fillStyle = '#e4f3ff'; ctx.fillRect(x0, 0, HW, SURF);
      D.circle(ctx, x0 + (i ? 120 : 520), 150, 38, D.COL.yellow, { lw: 4 });
      ctx.fillStyle = '#8fd3f4'; ctx.fillRect(x0, SURF, HW, h - SURF);
      ctx.fillStyle = '#74c0e8'; ctx.fillRect(x0, SURF + 150, HW, h);
      ctx.fillStyle = '#e8d29a'; ctx.fillRect(x0, FLOOR, HW, h - FLOOR);
      ctx.strokeStyle = D.COL.ink; ctx.lineWidth = 4; ctx.beginPath();
      for (let x = x0; x <= x0 + HW + 10; x += 16) { const y = SURF + Math.sin(x * 0.05 + t * 2) * 4; x === x0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
      ctx.stroke();
      for (const f of P.fish) if (f.state !== 'hooked') fishSprite(ctx, f, t + f.ph);
      // boat + rod
      const bob = Math.sin(t * 2.5 + i) * 3, by = 238 + bob;
      D.poly(ctx, [[bx - 110, by], [bx + 20, by], [bx, by + 40], [bx - 90, by + 40]], '#e9a56b', { lw: 5 });
      D.blob(ctx, bx - 60, by - 12, 34, D.PCOL[i], { pat: D.PPAT[i], look: [bx, P.hy] });
      const tipY = 196 + bob;
      D.line(ctx, bx - 40, by - 4, bx, tipY, 6, D.COL.brown);
      // line + hook
      D.line(ctx, bx, tipY, bx, P.hy, 2.5, D.COL.ink);
      ctx.beginPath(); ctx.arc(bx + 4, P.hy + 6, 8, -0.3, Math.PI * 1.1); ctx.strokeStyle = D.COL.ink; ctx.lineWidth = 4; ctx.stroke();
      if (P.catch) fishSprite(ctx, P.catch, t);
      const bite = P.fish.some((f) => f.state === 'bite');
      if (bite) { D.sticker(ctx, 'NAPPER!', bx + 70, 150, D.COL.red, 34); }
      if (P.flash > 0) D.text(ctx, '✂', bx + 20, P.hy - 30, { size: 40 });
      for (const p of P.pops) D.text(ctx, p.txt, p.x + 80, p.y - p.t * 50, { size: 38, color: p.col, stroke: D.COL.white });
      D.sticker(ctx, 'Fisk ' + P.score, bx, h - 34, D.COL.white, 28, 0);
      ctx.restore();
    }

    // Computer opponent (player index 1): acts only through input.pulse.
    const lv = Math.min(1, (api.level ?? 0.2) / 0.5);
    let reactT = 0, doReel = null, dropCd = 0;
    const cpuAi = (dt) => {
      const P = pl[1]; dropCd -= dt;
      const bite = P.fish.find((f) => f.state === 'bite');
      if (bite) {
        reactT += dt;
        if (doReel === null) doReel = bite.kind === 'boot' ? rng.chance((1 - lv) * 0.6) : rng.chance(0.6 + 0.3 * lv);
        if (doReel && reactT >= 0.05) { input.pulse(1); doReel = null; reactT = 0; }
      } else { reactT = 0; doReel = null; }
      if (P.state === 'up' && P.stun <= 0 && dropCd <= 0) {
        dropCd = 0.12 + (1 - lv) * 0.15;
        for (const f of P.fish) {
          if (f.state !== 'swim' || f.kind !== 'fish' && f.kind !== 'gold') continue;
          const tt = (f.y - P.hy) / 330 + (input.cpuLag || 0) * (0.7 + 0.3 * lv * lv * lv), fx = f.x + f.dir * f.speed * tt + (rng() - 0.5) * ((1 - lv) * 60 + 10);
          if (rng.chance(0.3 + 0.0 * lv) && Math.abs(fx - P.bx) < 18 && Math.abs(f.x - P.bx) < 400) { input.pulse(1); break; }
        }
      }
    };
    return {
      ai: cpuAi,
      update(dt) {
        t += dt;
        if (over) { endT += dt; if (endT > 1 && over !== 'done') { const [a, b] = [pl[0].score, pl[1].score]; over = 'done'; api.roundOver(a === b ? -1 : a > b ? 0 : 1); } return; }
        step(0, dt); step(1, dt);
        if (t >= T) { over = true; sfx('go'); }
      },
      draw(ctx) {
        D.paper(ctx, w, h);
        drawHalf(ctx, 0); drawHalf(ctx, 1);
        D.line(ctx, HW, 0, HW, h, 6);
        const left = Math.max(0, Math.ceil(T - t));
        D.text(ctx, left + ' s', HW, 40, { size: 34, stroke: D.COL.white });
        if (t < 4) D.text(ctx, 'Trykk for å fire ned – trykk igjen når den napper!', HW, h - 90, { size: 22, stroke: D.COL.white });
        if (over) D.sticker(ctx, 'Tid!', HW, h / 2, D.COL.yellow, 64);
      },
    };
  },
};
