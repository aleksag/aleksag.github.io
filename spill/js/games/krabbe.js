import * as D from '../core/doodle.js';

// Krabbevolley: one button = jump + swing. The crab scuttles under the ball by itself.
export default {
  create(api) {
    const { w, h, input, sfx, rng } = api;
    const lv = D.clamp((api.level || 0) / 0.5, 0, 1);
    const G = 626, cx = w / 2, NETH = 190, NETW = 12, CR = 44, BR = 26, GRAV = 1100, TO = 5;
    const crab = [0, 1].map((i) => ({ x: i ? cx + 300 : cx - 300, lift: 0, vy: 0, swing: 0, cool: 0, sq: 0, bumps: 0 }));
    const ball = { x: cx, y: 200, vx: 0, vy: 0, rot: 0 };
    const score = [0, 0];
    let t = 0, pause = 1.0, rally = 0, lastTouch = -1, fin = -1, finT = 0, popT = 0, popTxt = '', over = false;
    let serveSide = api.firstPlayer;
    const resetBall = (side) => {
      ball.x = side ? cx + 260 : cx - 260; ball.y = 230; ball.vx = 0; ball.vy = 0;
      pause = 1.1; rally = 0; lastTouch = -1; crab[0].bumps = crab[1].bumps = 0;
    };
    resetBall(serveSide);
    const cy = (c) => G - 34 - c.lift;

    function landing() {
      const g = GRAV, yy = G - BR;
      const disc = ball.vy * ball.vy - 2 * g * (ball.y - yy);
      const tt = (-ball.vy + Math.sqrt(Math.max(0, disc))) / g;
      return ball.x + ball.vx * tt;
    }
    function point(winner) {
      score[winner]++; sfx('coin'); sfx('win', { pitch: 1.2, vol: 0.5 });
      popT = 1.0; popTxt = 'POENG!';
      serveSide = 1 - winner;
      if (score[winner] >= TO) { fin = winner; finT = 0; return; }
      resetBall(serveSide); pause = 1.4;
    }
    function launch(i, c) {
      const dir = i ? -1 : 1;
      const vy0 = -rng.range(700, 860);
      const tx = cx + dir * rng.range(70, 540);
      const tt = (-vy0 + Math.sqrt(vy0 * vy0 + 2 * GRAV * Math.max(0, G - BR - ball.y))) / GRAV;
      ball.vx = D.clamp((tx - ball.x) / tt, -850, 850); ball.vy = vy0;
      c.cool = 0.2; c.bumps = 0; c.swing = 0; c.sq = 1; lastTouch = i; rally++;
      sfx('hit', { pitch: 1 + rng.range(-0.1, 0.2) });
    }

    let aiT = 0, aiArm = false;
    return {
      // Computer opponent (player 2): jump + swing when the ball is in reach, with a level-scaled delay.
      ai(dt) {
        if (fin >= 0) return;
        const c = crab[1], lvl = lv;
        aiT -= dt;
        const near = Math.abs(ball.x - c.x) < 80 && ball.y > G - 250 && ball.y < G - 90 && ball.vy > 0 && ball.x > cx && pause <= 0;
        if (near && c.lift <= 0 && !aiArm) { aiArm = true; aiT = (1 - lvl) * 0.0 + rng.range(0, 0.08); }
        if (!near && aiArm && aiT > 0.4) aiArm = false;
        if (aiArm && aiT <= 0) {
          aiArm = false;
          if (c.lift <= 0 && !rng.chance(0.05)) input.pulse(1);
        }
        if (pause > 0 && serveSide === 1 && pause < 0.5 && c.lift <= 0 && !aiArm) { /* serve is a drop: nothing to do */ }
      },
      update(dt) {
        t += dt; popT = Math.max(0, popT - dt);
        if (fin >= 0) {
          finT += dt; if (finT > 0.9 && !over) { over = true; api.roundOver(fin); }
          return;
        }
        if (t > 110 && !over) { over = true; api.roundOver(score[0] === score[1] ? -1 : score[0] > score[1] ? 0 : 1); return; }
        const slow = D.clamp(1 - Math.max(0, rally - 12) * 0.06, 0.3, 1);
        crab.forEach((c, i) => {
          const dir = i ? -1 : 1;
          c.cool = Math.max(0, c.cool - dt); c.swing = Math.max(0, c.swing - dt); c.sq = Math.max(0, c.sq - dt * 4);
          // jump
          if (input.p[i].pressed && c.lift <= 0 && pause < 99) { c.vy = 900; c.lift = 0.01; c.swing = 0.38; sfx('jump', { pitch: i ? 1.1 : 1 }); }
          if (c.lift > 0) { c.lift += c.vy * dt; c.vy -= 2400 * dt; if (c.lift <= 0) { c.lift = 0; c.vy = 0; c.sq = 0.6; } }
          // walk
          let dest = cx + dir * -300;
          if (pause <= 0 || ball.vy !== 0) {
            const lx = D.clamp(landing(), 0, w);
            const mine = i ? lx > cx - 10 : lx < cx + 10;
            const ownSide = i ? ball.x > cx : ball.x < cx;
            if (mine || ownSide) dest = D.clamp(lx - dir * 14, i ? cx + 60 : CR, i ? w - CR : cx - 60);
          } else {
            const own = serveSide === i; if (own) dest = ball.x - dir * 14;
          }
          const d = dest - c.x, sp = 330 * slow * (i === 1 && api.solo ? 0.85 + 0.0 * lv : 1) * dt;
          c.x += Math.abs(d) < sp ? d : Math.sign(d) * sp;
          c.x = D.clamp(c.x, i ? cx + NETW + CR * 0.6 : CR, i ? w - CR : cx - NETW - CR * 0.6);
        });
        if (pause > 0) { pause -= dt; return; }
        // ball
        ball.vy += GRAV * dt; ball.x += ball.vx * dt; ball.y += ball.vy * dt; ball.rot += ball.vx * dt * 0.01;
        if (ball.x < BR) { ball.x = BR; ball.vx = Math.abs(ball.vx) * 0.8; sfx('tick'); }
        if (ball.x > w - BR) { ball.x = w - BR; ball.vx = -Math.abs(ball.vx) * 0.8; sfx('tick'); }
        // net
        const nx = D.clamp(ball.x, cx - NETW / 2, cx + NETW / 2), ny = Math.max(ball.y, G - NETH);
        let dx = ball.x - nx, dy = ball.y - ny, dd = Math.hypot(dx, dy);
        if (ball.y < G + 40 && dd < BR) {
          if (dd < 0.001) { dx = ball.x < cx ? -1 : 1; dy = 0; dd = 1; }
          const ux = dx / dd, uy = dy / dd;
          ball.x = nx + ux * BR; ball.y = ny + uy * BR;
          const vn = ball.vx * ux + ball.vy * uy;
          if (vn < 0) { ball.vx -= 1.6 * vn * ux; ball.vy -= 1.6 * vn * uy; sfx('boing', { pitch: 0.7 }); }
        }
        // crabs
        crab.forEach((c, i) => {
          const px = c.x, py = cy(c), ddx = ball.x - px, ddy = ball.y - py, d = Math.hypot(ddx, ddy);
          if (d < CR + BR && c.cool <= 0) {
            if (c.swing > 0) launch(i, c);
            else {
              const dir = i ? -1 : 1;
              c.bumps = lastTouch === i ? c.bumps + 1 : 1; c.cool = 0.25; lastTouch = i; rally++;
              ball.vx = dir * (90 + 130 * c.bumps) + ddx * 2; ball.vy = -Math.max(520, Math.abs(ball.vy) * 0.6);
              ball.y = Math.min(ball.y, py - (CR + BR) * 0.8);
              c.sq = 0.7; sfx('bonk', { pitch: 1.2 });
            }
          }
        });
        // ground
        if (ball.y > G - BR) {
          ball.y = G - BR;
          const winner = ball.x < cx ? 1 : 0;
          sfx('splash', { pitch: 1.2 });
          point(winner);
        }
      },
      draw(ctx) {
        D.paper(ctx, w, h);
        // sky + sun + sea + sand
        D.circle(ctx, 1080, 190, 58, D.COL.yellow, { lw: 5 });
        for (let k = 0; k < 8; k++) { const a = k * 0.785 + t * 0.3; D.line(ctx, 1080 + Math.cos(a) * 74, 190 + Math.sin(a) * 74, 1080 + Math.cos(a) * 96, 190 + Math.sin(a) * 96, 5, D.COL.orange); }
        D.rect(ctx, -20, 420, w + 40, 120, '#a8dcff', { r: 4, lw: 5 });
        for (let k = 0; k < 9; k++) D.text(ctx, '~', 80 + k * 150 + Math.sin(t * 2 + k) * 8, 462 + (k % 2) * 30, { size: 40, color: '#ffffff' });
        D.rect(ctx, -20, G - 12, w + 40, h - G + 40, '#f7e1a6', { r: 6, lw: 6 });
        for (let k = 0; k < 14; k++) D.circle(ctx, 40 + k * 95, G + 40 + (k % 3) * 18, 4, D.COL.brown, { lw: 0 });
        // scores
        D.text(ctx, String(score[0]), cx - 150, 140, { size: 120, color: 'rgba(255,178,56,.75)', stroke: D.COL.ink, sw: 8 });
        D.text(ctx, String(score[1]), cx + 150, 140, { size: 120, color: 'rgba(142,108,255,.75)', stroke: D.COL.ink, sw: 8 });
        // net
        D.rect(ctx, cx - NETW / 2, G - NETH, NETW, NETH + 8, D.COL.white, { r: 5, lw: 5 });
        for (let k = 0; k < 5; k++) D.line(ctx, cx - 30, G - NETH + 20 + k * 32, cx + 30, G - NETH + 20 + k * 32, 3, 'rgba(43,37,64,.5)');
        ctx.save(); ctx.globalAlpha = 0.5;
        D.rect(ctx, cx - 36, G - NETH + 6, 72, NETH - 6, null, { lw: 3, r: 6 }); ctx.restore();
        // ball shadow
        D.shadow(ctx, ball.x, G + 6, BR * (1 - Math.min(0.5, (G - ball.y) / 1400)), BR * 0.3);
        // crabs
        crab.forEach((c, i) => {
          const x = c.x, y = cy(c), sq = c.sq, sx = 1.15 + sq * 0.12, sy = 0.85 - sq * 0.1 + Math.min(0.15, c.lift / 900);
          D.shadow(ctx, x, G + 6, CR * (1 - c.lift / 500), CR * 0.28);
          const wig = Math.sin(t * 18 + i) * 5;
          for (const s of [-1, 1]) for (let k = 0; k < 3; k++) D.line(ctx, x + s * 18, y + 16, x + s * (40 + k * 8), y + 34 + k * 4 + (k % 2 ? wig : -wig), 5);
          const up = c.swing > 0;
          for (const s of [-1, 1]) {
            const ax = x + s * 54, ay = up ? y - 52 : y - 4;
            D.line(ctx, x + s * 30, y - 6, ax, ay, 6);
            D.circle(ctx, ax, ay, 17, D.COL.red, { lw: 4, rx: up ? 12 : 17 });
          }
          D.blob(ctx, x, y, CR * 0.85, D.PCOL[i], { sx, sy, pat: D.PPAT[i], look: [ball.x, ball.y] });
        });
        // ball
        ctx.save(); ctx.translate(ball.x, ball.y); ctx.rotate(ball.rot);
        D.circle(ctx, 0, 0, BR, D.COL.white, { lw: 4 });
        ctx.beginPath(); ctx.arc(0, 0, BR - 3, -0.6, 0.9); ctx.strokeStyle = D.COL.pink; ctx.lineWidth = 7; ctx.stroke();
        ctx.beginPath(); ctx.arc(0, 0, BR - 3, 2.5, 4.0); ctx.strokeStyle = D.COL.blue; ctx.lineWidth = 7; ctx.stroke();
        ctx.restore();
        if (pause > 0 && fin < 0) D.text(ctx, serveSide ? 'Spiller 2 serverer' : 'Spiller 1 serverer', cx, 280, { size: 34, color: D.COL.ink });
        if (popT > 0) D.sticker(ctx, popTxt, cx, 250, D.COL.yellow, 56, -0.07);
      },
    };
  },
};
