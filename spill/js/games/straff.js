import * as D from '../core/doodle.js';

// Straffespark: 5 kicks each. Shooter locks a swinging aim, keeper locks a swinging dive indicator. Sudden death if tied.
export default {
  create(api) {
    const { w, h, input, sfx, rng } = api;
    const GX0 = 400, GX1 = 880, GY0 = 190, GY1 = 400, SPOT = [640, 600], TIMEOUT = 3.2;
    const ph = [rng.range(0, 6), rng.range(0, 6), rng.range(0, 6)];
    const goals = [0, 0], res = [[], []]; // res[player] = array of true/false (scored as shooter)
    let k = 0, t = 0, state = 'aim', st = 0, aimT = 0, lock = [null, null], shot = null, outcome = '', done = false, winner = -2, endT = 0, final = -2;
    const shooter = () => (api.firstPlayer + k) % 2;
    const keeper = () => 1 - shooter();
    const speedK = () => 1 + Math.min(0.6, Math.floor(k / 2) * 0.1);
    // shooter aim: x spans slightly beyond posts, y slightly above bar
    const aim = (o = 0) => [640 + Math.sin((aimT + o) * 2.6 * speedK() + ph[0]) * 270, 295 + Math.sin((aimT + o) * 3.7 * speedK() + ph[1]) * 135];
    const dive = (o = 0) => Math.sin((aimT + o) * 2.2 * speedK() + ph[2]); // -1..1
    const zoneOf = (x) => (x < GX0 + (GX1 - GX0) / 3 ? -1 : x > GX0 + (GX1 - GX0) * 2 / 3 ? 1 : 0);

    function resolve() {
      const s = shooter(), kp = keeper();
      const [ax, ay] = lock[s], dz = lock[kp];
      const out = ax < GX0 + 6 || ax > GX1 - 6 || ay < GY0 + 4 || ay > GY1 - 4;
      const kz = dz < -0.34 ? -1 : dz > 0.34 ? 1 : 0;
      const saved = !out && zoneOf(ax) === kz;
      shot = { x: ax, y: ay, kz, p: 0, saved, out };
      outcome = out ? 'Utenfor!' : saved ? 'Reddet!' : 'MÅL!';
      state = 'kick'; st = 0; sfx('whoosh', { pitch: 0.8 }); sfx('bonk', { vol: 0.8 });
    }
    function after() {
      const s = shooter(), sc = !shot.out && !shot.saved;
      res[s].push(sc); if (sc) goals[s]++;
      k++;
      const n0 = res[0].length, n1 = res[1].length;
      const rem0 = Math.max(0, 5 - n0), rem1 = Math.max(0, 5 - n1);
      if (n0 >= 5 && n1 >= 5 && n0 === n1) {
        if (goals[0] !== goals[1]) return end(goals[0] > goals[1] ? 0 : 1);
        if (n0 >= 9) return end(-1);
      } else if (n0 <= 5 && n1 <= 5) {
        if (goals[0] > goals[1] + rem1) return end(0);
        if (goals[1] > goals[0] + rem0) return end(1);
      }
      state = 'aim'; aimT = 0; lock = [null, null]; shot = null;
    }
    function end(wn) { done = true; winner = final = wn; state = 'end'; sfx(wn >= 0 ? 'win' : 'draw'); }

    let aiKey = -1, aiTarget = null, aiDelay = 0.8, aiZone = null, aiBad = false, aiSent = -9;
    const lvl = Math.min(1, (api.level ?? 0.2) / 0.5);
    return {
      ai() {
        if (done || state !== 'aim' || lock[1] !== null) return;
        if (aiKey !== k) {
          aiKey = k; aiDelay = 0.5 + rng.range(0, 0.5) + (1 - lvl) * 0.9; aiSent = -9;
          aiBad = rng.chance(0.55 + (1 - lvl) ** 1.5 * 0.4);
          aiTarget = aiBad ? [640 + rng.sign() * 275, rng.range(120, 300)] : [rng.pick([GX0 + 55, GX1 - 55]), rng.range(GY0 + 45, GY0 + 140)];
          aiZone = null;
        }
        if (aimT < aiDelay || aimT - aiSent < 0.6) return;
        const comp = (input.cpuLag || 0) * (aiBad ? 1 : 0.5 + 0.5 * lvl);
        if (shooter() === 1) {
          const [ax, ay] = aim(comp);
          const thr = 24 + (1 - lvl) * 40 + (aimT - aiDelay) * 12;
          if (aiBad ? (ax < GX0 - 8 || ax > GX1 + 8 || ay < GY0 - 8) : (Math.abs(ax - 640) < 240 - (8 + lvl * 20) && ay > GY0 + 8 + lvl * 20 && ay < GY1 - 30 && (zoneOf(ax) !== 0 || aimT > aiDelay + 1.4))) { aiSent = aimT; input.pulse(1); }
        } else {
          if (aiZone === null) {
            if (lock[0] !== null && rng.chance(0.05 + 0.4 * lvl)) aiZone = zoneOf(lock[0][0]);
            else if (aimT > aiDelay + 0.7) aiZone = rng.pick([-1, 0, 1]);
            else return;
          }
          const d = dive(comp), z = d < -0.34 ? -1 : d > 0.34 ? 1 : 0;
          if (z === aiZone) { aiSent = aimT; input.pulse(1); }
        }
      },
      update(dt) {
        t += dt;
        if (done) { endT += dt; if (endT > 1.6 && winner > -2) { const wn = winner; winner = -2; api.roundOver(wn); } return; }
        if (state === 'aim') {
          aimT += dt;
          for (let i = 0; i < 2; i++) {
            if (lock[i] !== null) continue;
            if (input.p[i].pressed || aimT > TIMEOUT) {
              lock[i] = i === shooter() ? aim() : dive();
              sfx(i === shooter() ? 'select' : 'blip', { pitch: 1.2 });
            }
          }
          if (lock[0] !== null && lock[1] !== null) resolve();
        } else if (state === 'kick') {
          st += dt; shot.p = Math.min(1, st / 0.55);
          if (st > 0.55 && !shot.done) {
            shot.done = true;
            if (shot.out) sfx('buzz'); else if (shot.saved) { sfx('bonk'); sfx('hit'); } else { sfx('coin'); sfx('win', { vol: 0.5 }); }
          }
          if (st > 1.6) after();
        }
      },
      draw(ctx) {
        D.paper(ctx, w, h);
        D.rect(ctx, -20, 420, w + 40, 320, '#bfe8b0', { r: 0, lw: 5 });
        for (let x = -100; x < w; x += 160) D.poly(ctx, [[x, 720], [x + 80, 720], [x + 140, 420], [x + 60, 420]], 'rgba(111,207,151,.35)', { lw: 0 });
        // goal
        D.rect(ctx, GX0, GY0, GX1 - GX0, GY1 - GY0, 'rgba(255,255,255,.6)', { r: 4, lw: 0 });
        ctx.strokeStyle = 'rgba(43,37,64,.25)'; ctx.lineWidth = 2; ctx.beginPath();
        for (let x = GX0; x <= GX1; x += 30) { ctx.moveTo(x, GY0); ctx.lineTo(x, GY1); }
        for (let y = GY0; y <= GY1; y += 30) { ctx.moveTo(GX0, y); ctx.lineTo(GX1, y); }
        ctx.stroke();
        D.line(ctx, GX0, GY1, GX0, GY0, 12, D.COL.white); D.line(ctx, GX0, GY0, GX1, GY0, 12, D.COL.white); D.line(ctx, GX1, GY0, GX1, GY1, 12, D.COL.white);
        D.line(ctx, GX0, GY1, GX0, GY0, 3); D.line(ctx, GX0, GY0, GX1, GY0, 3); D.line(ctx, GX1, GY0, GX1, GY1, 3);
        const s = shooter(), kp = keeper();
        // keeper
        let kx = 640, ky = 350, kr = 0;
        const kzNow = state === 'kick' ? shot.kz : state === 'aim' && lock[kp] !== null ? (lock[kp] < -0.34 ? -1 : lock[kp] > 0.34 ? 1 : 0) : 0;
        if (state === 'kick' || state === 'end') { const q = state === 'kick' ? Math.min(1, st / 0.35) : 1; kx = 640 + kzNow * 150 * q; ky = 350 - Math.abs(kzNow) * 20 * q; kr = kzNow * 0.9 * q; }
        D.shadow(ctx, kx, 405, 55, 14);
        D.blob(ctx, kx, ky, 50, D.PCOL[kp], { pat: D.PPAT[kp], look: [shot ? shot.x : SPOT[0], shot ? shot.y : SPOT[1]], rot: kr, lw: 5 });
        if (state === 'kick' || state === 'end') { D.circle(ctx, kx + kzNow * 60 + 0, ky - 5, 14, D.COL.white, { lw: 4 }); }
        // shooter + ball
        D.shadow(ctx, SPOT[0] - 100, 640, 60);
        D.blob(ctx, SPOT[0] - 100 + (state === 'kick' ? Math.min(1, st / 0.2) * 40 : 0), 580, 58, D.PCOL[s], { pat: D.PPAT[s], look: [SPOT[0], SPOT[1]], lw: 5 });
        let bx = SPOT[0], by = SPOT[1], br = 24;
        if (shot) {
          const p = shot.p; bx = D.lerp(SPOT[0], shot.x, p); by = D.lerp(SPOT[1], shot.y, p) - Math.sin(p * Math.PI) * 30; br = D.lerp(24, 14, p);
        }
        D.shadow(ctx, bx, shot ? D.lerp(SPOT[1] + 20, 410, shot.p) : 626, br);
        D.blob(ctx, bx, by, br, D.COL.white, { lw: 4, pat: 'dots', look: [bx + 10, by], rot: t * (shot ? 8 : 0) });
        // aim indicators
        if (state === 'aim') {
          if (lock[s] === null) {
            const [ax, ay] = aim();
            D.circle(ctx, ax, ay, 22, null, { lw: 5, stroke: D.PCOL[s] });
            D.line(ctx, ax - 32, ay, ax + 32, ay, 4); D.line(ctx, ax, ay - 32, ax, ay + 32, 4);
          } else D.circle(ctx, lock[s][0], lock[s][1], 22, D.PCOL[s], { lw: 5 });
          const v = lock[kp] === null ? dive() : lock[kp];
          D.rect(ctx, GX0, 436, GX1 - GX0, 22, D.COL.white, { r: 10, lw: 4 });
          for (const q of [1, 2]) D.line(ctx, GX0 + (GX1 - GX0) * q / 3, 438, GX0 + (GX1 - GX0) * q / 3, 456, 3);
          D.circle(ctx, 640 + v * 225, 447, 16, lock[kp] === null ? D.PCOL[kp] : D.COL.green, { lw: 4 });
          // who does what
          D.sticker(ctx, `${api.names[s]}: SKYT!`, 250, 300, D.PCOL[s], 34, -0.05);
          D.sticker(ctx, `${api.names[kp]}: STUP!`, 1030, 300, D.PCOL[kp], 34, 0.05);
          const frac = Math.max(0, 1 - aimT / TIMEOUT);
          D.rect(ctx, 540, 670, 200, 14, D.COL.white, { r: 7, lw: 3 });
          D.rect(ctx, 542, 672, Math.max(4, 196 * frac), 10, D.COL.yellow, { r: 5, lw: 0 });
          for (let i = 0; i < 2; i++) if (lock[i] !== null) D.text(ctx, 'Klar!', i ? 1030 : 250, 345, { size: 30, color: D.COL.green, stroke: D.COL.ink });
        }
        if (state === 'kick' && st > 0.5) D.sticker(ctx, outcome, 640, 140, outcome === 'MÅL!' ? D.COL.yellow : outcome === 'Reddet!' ? D.COL.blue : D.COL.pink, 60);
        if (done && final === -1) D.sticker(ctx, 'Uavgjort!', 640, 140, D.COL.yellow, 60);
        // score pips (top centre)
        for (let i = 0; i < 2; i++) {
          const n = Math.max(5, res[i].length);
          for (let q = 0; q < n; q++) {
            const x = (i ? 760 : 520) + (i ? 1 : -1) * q * 26 + (i ? 0 : 0);
            const r = res[i][q];
            D.circle(ctx, x, 84, 10, r === undefined ? D.COL.paper : r ? D.COL.green : D.COL.red, { lw: 3 });
          }
          D.text(ctx, String(goals[i]), i ? 722 : 558, 84, { size: 38, color: D.PCOL[i], stroke: D.COL.ink });
        }
      },
    };
  },
};
