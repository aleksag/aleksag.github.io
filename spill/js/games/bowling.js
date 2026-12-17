import * as D from '../core/doodle.js';

// Bowling: players alternate. 5 frames, up to 2 rolls each. Press 1 stops the swinging aim, press 2 stops the power meter.
// Score = pins + 5 for a strike + 3 for a spare. Highest total wins.
export default {
  create(api) {
    const { w, h, input, sfx, rng, names } = api;
    const LX = w / 2, LH = 150, LY0 = 74, LY1 = 664, BR = 22, PR = 13, FRAMES = 5;
    const START = [LX, 598];
    const MAXA = 0.27;
    let t = 0, frame = 0, roll = 0, turn = api.firstPlayer, phase = 'ready', phaseT = 0;
    let aimA = 0, power = 0, autoT = 0, msg = '', over = false, endT = -1;
    const rolls = [[], []]; // rolls[p][frame] = [r1, r2]
    const ball = { x: START[0], y: START[1], vx: 0, vy: 0, ax: 0, gutter: false, done: false, rot: 0, show: true };
    let pins = [], hurry = false;
    const solo = !!api.solo, lvl = Math.max(0, Math.min(1, (api.level ?? 0.3) / 0.5));
    const cpu = { wait: 0, target: 0, lo: 0.78, hi: 0.92, armed: false, ph: '' };
    const speedMul = () => (hurry ? 0.4 : 1);

    function setPins() {
      pins = [];
      for (let r = 0; r < 4; r++) for (let k = 0; k <= r; k++) {
        const x = LX + (k - r / 2) * 40, y = 300 - r * 34;
        pins.push({ x, y, vx: 0, vy: 0, up: true, rot: 0, vr: 0, gone: false, a: 1 });
      }
    }
    setPins();
    const standing = () => pins.filter((p) => p.up).length;

    function beginRoll() { ball.x = START[0]; ball.y = START[1]; ball.vx = ball.vy = 0; ball.ax = 0; ball.gutter = false; ball.done = false; ball.show = true; phase = 'aim'; phaseT = 0; autoT = 0; }
    function frameScores(p) {
      const out = []; let tot = 0;
      for (let f = 0; f < FRAMES; f++) {
        const r = rolls[p][f];
        if (!r) { out.push(null); continue; }
        const a = r[0], b = r[1] ?? 0;
        let s = a + b; if (a === 10) s += 5; else if (a + b === 10) s += 3;
        if (r[1] === undefined && a !== 10) { out.push(null); continue; }
        tot += s; out.push(tot);
      }
      return out;
    }
    const total = (p) => frameScores(p).reduce((m, v) => (v == null ? m : v), 0);

    function throwBall() {
      const sp = 430 + power * 560;
      ball.vx = Math.sin(aimA) * sp; ball.vy = -Math.cos(aimA) * sp;
      const q = power < 0.55 ? 90 : power > 0.95 ? 70 : 14;
      ball.ax = rng.range(-1, 1) * q;
      phase = 'roll'; phaseT = 0; sfx('whoosh'); sfx('hit', { pitch: 0.6, vol: 0.5 });
    }
    function knock(p, vx, vy) { p.up = false; p.vx = vx; p.vy = vy; p.vr = rng.range(-9, 9); }

    function stepPhysics(dt) {
      // ball
      if (!ball.done) {
        ball.vx += ball.ax * dt; ball.x += ball.vx * dt; ball.y += ball.vy * dt; ball.rot += dt * 10;
        if (!ball.gutter && Math.abs(ball.x - LX) > LH + 4) { ball.gutter = true; ball.vx = 0; ball.ax = 0; ball.x = LX + Math.sign(ball.x - LX) * (LH + 22); sfx('tick', { pitch: 0.6 }); sfx('buzz', { vol: 0.4 }); }
        if (ball.gutter) ball.vx = 0;
        if (ball.y < LY0 - 10) { ball.done = true; ball.show = false; }
        if (Math.hypot(ball.vx, ball.vy) < 20) ball.done = true;
        if (!ball.gutter) for (const p of pins) {
          if (!p.up) continue;
          const dx = p.x - ball.x, dy = p.y - ball.y, d = Math.hypot(dx, dy);
          if (d < BR + PR) {
            const nx = dx / (d || 1), ny = dy / (d || 1), sp = Math.hypot(ball.vx, ball.vy);
            knock(p, ball.vx * 0.55 + nx * 230 + rng.range(-40, 40), ball.vy * 0.55 + ny * 230 + rng.range(-40, 40));
            ball.vx -= nx * 30; ball.vy *= 0.985; ball.vy = Math.min(ball.vy, -sp * 0.55);
            sfx('hit', { pitch: 0.9 + rng() * 0.5 });
          }
        }
      }
      // pins
      for (const p of pins) {
        if (p.up || p.gone) continue;
        p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
        const f = Math.exp(-2.6 * dt); p.vx *= f; p.vy *= f; p.vr *= f;
        if (p.y < LY0 - 20) { p.gone = true; }
        if (p.x < LX - LH - 30) { p.x = LX - LH - 30; p.vx = Math.abs(p.vx) * 0.3; }
        if (p.x > LX + LH + 30) { p.x = LX + LH + 30; p.vx = -Math.abs(p.vx) * 0.3; }
        const sp = Math.hypot(p.vx, p.vy);
        if (sp > 70) for (const o of pins) {
          if (!o.up || o === p) continue;
          const dx = o.x - p.x, dy = o.y - p.y, d = Math.hypot(dx, dy);
          if (d < PR * 2) {
            const nx = dx / (d || 1), ny = dy / (d || 1);
            knock(o, p.vx * 0.75 + nx * 90, p.vy * 0.75 + ny * 90);
            p.vx *= 0.7; p.vy *= 0.7;
            sfx('bonk', { pitch: 1 + rng() * 0.6, vol: 0.6 });
          }
        }
      }
    }
    const moving = () => pins.some((p) => !p.up && !p.gone && Math.hypot(p.vx, p.vy) > 25);

    function tally() {
      const down = 10 - standing();
      const prev = roll === 1 ? rolls[turn][frame][0] : 0;
      const got = down - prev;
      if (roll === 0) rolls[turn][frame] = [got]; else rolls[turn][frame][1] = got;
      const strike = roll === 0 && down === 10, spare = roll === 1 && down === 10;
      msg = strike ? 'STRIKE!' : spare ? 'Spare!' : got === 0 ? 'Ingen kjegler…' : `${got} kjegler`;
      sfx(strike ? 'win' : spare ? 'coin' : got === 0 ? 'lose' : 'blip');
      phase = 'tally'; phaseT = 0;
      ball.show = false;
      ball._frameDone = strike || roll === 1;
    }
    function afterTally() {
      pins = pins.filter((p) => p.up);
      if (!ball._frameDone) { roll = 1; beginRoll(); return; }
      roll = 0; setPins();
      const starter = api.firstPlayer;
      if (turn === starter) turn = 1 - turn; else { turn = starter; frame++; }
      if (frame >= FRAMES) { phase = 'end'; phaseT = 0; endT = 0; const a = total(0), b = total(1); sfx(a === b ? 'draw' : 'win'); return; }
      phase = 'ready'; phaseT = 0; ball.show = true; ball.x = START[0]; ball.y = START[1];
    }

    return {
      // Computer = player 2: waits for the swinging aim to cross its target angle, then for the power meter to enter its window.
      ai(dt) {
        if (!solo || over || turn !== 1) return;
        if (phase !== cpu.ph) { // phase changed: new reaction delay
          cpu.ph = phase; cpu.wait = 0.25 + (1 - lvl) * 0.5 + rng() * 0.2;
          if (phase === 'aim') {
            const up = pins.filter((p) => p.up);
            const tx = up.length ? up.reduce((a, p) => a + p.x, 0) / up.length : LX, ty = up.length ? up.reduce((a, p) => a + p.y, 0) / up.length : 250;
            cpu.target = Math.atan2(tx - START[0], START[1] - ty) + rng.range(-1, 1) * (0.04 + (1 - lvl) * 0.2);
            cpu.mis = rng() < 0.4 + 0.55 * (1 - lvl) ** 1.2; // a deliberate blunder this roll
            if (cpu.mis) cpu.target = rng.sign() * rng.range(0.12, 0.27);
            cpu.tol = 0.09 + 0.55 * (1 - lvl) ** 1.5;
          } else if (phase === 'power') {
            const w = 0.3 + (1 - lvl) * 0.5, c = 0.6 + 0.26 * Math.min(1, lvl * 1.5) + rng.range(-0.1, 0.1) * (1 - lvl);
            const cc = cpu.mis ? rng.range(0.1, 0.45) : c; cpu.lo = cc - w / 2; cpu.hi = cc + w / 2;
          }
        }
        cpu.wait -= dt;
        if (cpu.wait > 0) return;
        const lag = (input.cpuLag || 0) * (0.4 + 0.6 * lvl); // the press lands later; compensate (imperfectly at low levels)
        if (phase === 'aim' && Math.abs(Math.sin((t + lag) * 2.3 / speedMul() ** 0.5) * MAXA - cpu.target) < cpu.tol) input.pulse(1);
        else if (phase === 'power') { const pw = Math.abs((((t + lag) * 1.25) % 2) - 1); if (pw >= cpu.lo && pw <= cpu.hi) input.pulse(1); }
      },
      update(dt) {
        t += dt; phaseT += dt;
        if (t > 110) hurry = true;
        if (over) return;
        const pr = input.p[turn].pressed;
        if (phase === 'ready') { if (phaseT > (hurry ? 0.3 : 0.9)) beginRoll(); }
        else if (phase === 'aim') {
          aimA = Math.sin(t * 2.3 * (1 / speedMul() ** 0.5)) * MAXA; autoT += dt;
          if (pr || autoT > (solo && turn === 1 ? 3.2 : 1.4) * speedMul()) { phase = 'power'; phaseT = 0; autoT = 0; sfx('select'); }
        } else if (phase === 'power') {
          power = Math.abs(((t * 1.25) % 2) - 1); autoT += dt;
          if (pr || autoT > (solo && turn === 1 ? 3.2 : 1.4) * speedMul()) { sfx('select', { pitch: 1.3 }); throwBall(); }
        } else if (phase === 'roll') {
          stepPhysics(dt);
          if ((ball.done && !moving()) || phaseT > 5) { phase = 'settle'; phaseT = 0; }
        } else if (phase === 'settle') {
          stepPhysics(dt);
          if (!moving() || phaseT > 1.0) tally();
        } else if (phase === 'tally') {
          if (phaseT > (hurry ? 0.3 : 1.0)) afterTally();
        } else if (phase === 'end') {
          endT += dt;
          if (endT > 2.2) { over = true; const a = total(0), b = total(1); api.roundOver(a === b ? -1 : a > b ? 0 : 1); }
        }
        if (phase !== 'roll' && phase !== 'settle') for (const p of pins) if (!p.up) { p.vx = p.vy = 0; }
        if (phase === 'tally' || phase === 'settle') for (const p of pins) if (!p.up && !p.gone) p.a = Math.max(0.35, p.a - dt * 0.5);
      },
      draw(ctx) {
        D.paper(ctx, w, h);
        // lane
        D.rect(ctx, LX - LH - 40, LY0 - 30, LH * 2 + 80, LY1 - LY0 + 50, '#8d86a8', { r: 20, lw: 5 });
        D.rect(ctx, LX - LH, LY0 - 18, LH * 2, LY1 - LY0 + 30, '#f0cf93', { r: 8, lw: 4 });
        for (let i = 1; i < 6; i++) D.line(ctx, LX - LH + (i * LH * 2) / 6, LY0 + 20, LX - LH + (i * LH * 2) / 6, LY1 - 6, 2, 'rgba(197,139,90,.55)');
        for (let k = 0; k < 7; k++) { const yy = 470 + (Math.abs(k - 3) * 10); D.poly(ctx, [[LX - LH + 24 + k * 42, yy - 10], [LX - LH + 32 + k * 42, yy + 4], [LX - LH + 16 + k * 42, yy + 4]], 'rgba(197,139,90,.7)', { lw: 0 }); }
        D.rect(ctx, LX - LH - 40, LY0 - 34, LH * 2 + 80, 40, '#4a4660', { r: 12, lw: 5 });
        D.text(ctx, 'Bowling', LX, LY0 - 15, { size: 24, color: D.COL.white });
        // pins
        const bt = [...pins].sort((a, b) => a.y - b.y);
        for (const p of bt) {
          if (p.gone) continue;
          ctx.globalAlpha = p.up ? 1 : p.a;
          D.shadow(ctx, p.x + 3, p.y + 12, PR, 5);
          D.blob(ctx, p.x, p.y, PR, D.COL.white, { lw: 3, rot: p.up ? 0 : p.rot, sy: 1.18, look: [ball.x, ball.y] });
          if (p.up) D.line(ctx, p.x - PR * 0.8, p.y + 6, p.x + PR * 0.8, p.y + 6, 4, D.COL.red);
          ctx.globalAlpha = 1;
        }
        // aim arrow
        if (phase === 'aim' || phase === 'power') {
          const ux = Math.sin(aimA), uy = -Math.cos(aimA);
          ctx.setLineDash([4, 14]); D.line(ctx, ball.x, ball.y, ball.x + ux * 300, ball.y + uy * 300, 7, D.PCOL[turn]); ctx.setLineDash([]);
          D.poly(ctx, [[ball.x + ux * 340, ball.y + uy * 340], [ball.x + ux * 300 - uy * 14, ball.y + uy * 300 + ux * 14], [ball.x + ux * 300 + uy * 14, ball.y + uy * 300 - ux * 14]], phase === 'power' ? D.COL.green : D.COL.yellow, { lw: 3 });
        }
        if (ball.show) {
          D.shadow(ctx, ball.x + 5, ball.y + BR * 0.8, BR, BR * 0.4);
          D.blob(ctx, ball.x, ball.y, BR, D.PCOL[turn], { pat: D.PPAT[turn], look: [LX, 150], lw: 4 });
        }
        // power meter
        const mx = LX + LH + 56, my0 = 380, my1 = 620;
        if (phase === 'power' || phase === 'aim') {
          D.rect(ctx, mx, my0, 30, my1 - my0, D.COL.white, { r: 12, lw: 4 });
          const sy = my1 - 0.95 * (my1 - my0), sh = 0.25 * (my1 - my0);
          D.rect(ctx, mx + 3, sy, 24, sh, D.COL.green, { r: 6, lw: 0 });
          if (phase === 'power') { const py = my1 - power * (my1 - my0); D.poly(ctx, [[mx - 14, py - 10], [mx - 14, py + 10], [mx + 2, py]], D.COL.red, { lw: 3 }); D.poly(ctx, [[mx + 44, py - 10], [mx + 44, py + 10], [mx + 28, py]], D.COL.red, { lw: 3 }); }
          D.text(ctx, 'Kraft', mx + 15, my1 + 20, { size: 20, color: D.COL.grey });
        }
        // scoreboards
        for (let i = 0; i < 2; i++) {
          const x0 = i ? w - 350 : 20, y0 = 110, act = turn === i && phase !== 'end';
          D.rect(ctx, x0, y0, 330, 440, act ? D.COL.white : '#f3eee0', { r: 18, lw: act ? 6 : 4, stroke: act ? D.PCOL[i] : D.COL.ink });
          D.blob(ctx, x0 + 46, y0 + 48 - (act ? Math.abs(Math.sin(t * 5)) * 6 : 0), 30, D.PCOL[i], { pat: D.PPAT[i], look: [LX, 300] });
          D.text(ctx, names[i], x0 + 90, y0 + 48, { size: 32, align: 'left' });
          const fs = frameScores(i);
          for (let f = 0; f < FRAMES; f++) {
            const yy = y0 + 112 + f * 58, r = rolls[i][f], cur = f === frame && act;
            D.rect(ctx, x0 + 14, yy - 24, 302, 48, cur ? D.COL.yellow : 'rgba(255,255,255,.6)', { r: 10, lw: 3 });
            D.text(ctx, String(f + 1), x0 + 38, yy, { size: 26, color: D.COL.grey });
            let txt = '';
            if (r) { txt = r[0] === 10 ? 'X' : r[0] === 0 ? '–' : String(r[0]); if (r[1] !== undefined) txt += r[0] + r[1] === 10 && r[0] !== 10 ? '  /' : r[1] === 0 ? '  –' : `  ${r[1]}`; }
            D.text(ctx, txt, x0 + 130, yy, { size: 28 });
            if (fs[f] != null) D.text(ctx, String(fs[f]), x0 + 285, yy, { size: 30, color: D.PCOL[i] === D.COL.p1 ? '#c77a00' : '#5b3fd0' });
          }
          D.text(ctx, `Sum: ${total(i)}`, x0 + 165, y0 + 412, { size: 30 });
        }
        // status
        if (phase !== 'end') {
          D.text(ctx, `Omgang ${Math.min(frame + 1, FRAMES)} av ${FRAMES}`, LX, 24, { size: 24, color: D.COL.grey });
          D.text(ctx, `${names[turn]} sin tur`, LX, 690, { size: 30, color: D.PCOL[turn], stroke: D.COL.ink });
          if (phase === 'aim') D.text(ctx, 'Trykk for å stoppe sikten', LX, 40, { size: 22, color: D.COL.ink });
          if (phase === 'power') D.text(ctx, 'Trykk for kraft!', LX, 40, { size: 22, color: D.COL.ink });
        }
        if (phase === 'ready') D.sticker(ctx, `Omgang ${frame + 1}`, LX, 380, D.COL.yellow, 56, -0.05);
        if (phase === 'tally') D.sticker(ctx, msg, LX, 380, msg === 'STRIKE!' ? D.COL.green : D.COL.pink, 56, 0.05);
        if (phase === 'end') {
          const a = total(0), b = total(1);
          D.sticker(ctx, a === b ? 'Uavgjort!' : `${names[a > b ? 0 : 1]} vant!`, LX, 380, a === b ? D.COL.pink : D.COL.green, 60);
        }
      },
    };
  },
};
