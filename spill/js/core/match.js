// Match flow: countdown → rounds → banners → result. Owns the canvas HUD.
import { createRng } from './rng.js';
import * as D from './doodle.js';

export function createMatch({ meta, mod, L, input, audio, names, onEnd, solo = false, level = 0.6 }) {
  const need = meta.roundsToWin || 2;
  let state = 'idle', t = 0, round = 0, game = null, banner = '', bannerT = 0, pendingEnd = null, lastCount = 4;
  const scores = [0, 0];
  const seed = (Date.now() & 0xffffff) | 0;
  const portrait = meta.orientation === 'portrait';

  function startRound() {
    round++;
    input.reset(meta.controls, meta.orientation, solo);
    if (solo) input.setHandicap(level);
    const rng = createRng(seed + round * 7919);
    const api = {
      w: L.w, h: L.h, meta, input, rng, round, names, solo, level, cpu: [false, solo],
      firstPlayer: (round - 1) % 2, // alternate who starts / serves
      safeTop: 64,
      sfx: (n, o) => audio.sfx(n, o),
      roundOver: (winner) => roundOver(winner),
    };
    game = mod.default.create(api);
    state = 'countdown'; t = 0; lastCount = 4;
  }
  function roundOver(winner) {
    if (state !== 'play') return;
    state = 'banner'; bannerT = 1.9;
    if (winner === 0 || winner === 1) {
      scores[winner]++;
      banner = `${names[winner]} tar runden!`;
      audio.sfx('win');
      if (scores[winner] >= need) pendingEnd = winner;
    } else { banner = 'Uavgjort – på ny!'; audio.sfx('draw'); }
    if (!pendingEnd && round >= 15) pendingEnd = scores[0] === scores[1] ? -1 : scores[0] > scores[1] ? 0 : 1;
    audio.stopMusic();
  }

  const M = {
    scores, get state() { return state; },
    begin() { audio.unlock(); startRound(); },
    update(dt) {
      if (state === 'countdown') {
        t += dt;
        const c = 3 - Math.floor(t);
        if (c !== lastCount && c >= 1) { lastCount = c; audio.sfx('countdown', { pitch: 1 }); }
        if (t >= 3) { state = 'play'; audio.sfx('go'); input.endFrame(); audio.music(meta.music || 'calm'); }
      } else if (state === 'play') {
        if (solo && game.ai) game.ai(dt);
        game.update(dt);
      } else if (state === 'banner') {
        bannerT -= dt;
        if (bannerT <= 0) {
          if (game && game.destroy) game.destroy();
          if (pendingEnd !== null) { state = 'over'; onEnd({ winner: pendingEnd, scores: [...scores] }); }
          else startRound();
        }
      }
    },
    draw(ctx) {
      if (game) game.draw(ctx);
      else D.paper(ctx, L.w, L.h);
      if (state === 'idle') return;
      hud(ctx);
      if (state === 'countdown') {
        const n = Math.max(1, 3 - Math.floor(t)), f = t - Math.floor(t);
        ctx.fillStyle = 'rgba(251,246,234,.45)'; ctx.fillRect(0, 0, L.w, L.h);
        D.text(ctx, `Runde ${round}`, L.w / 2, L.h / 2 - 130, { size: 46, color: D.COL.ink });
        D.text(ctx, String(n), L.w / 2, L.h / 2, { size: 200 - f * 40, color: D.COL.orange, stroke: D.COL.ink });
      } else if (state === 'banner') {
        D.sticker(ctx, banner, L.w / 2, L.h / 2, D.COL.yellow, 56, -0.05);
      }
    },
    destroy() { if (game && game.destroy) game.destroy(); audio.stopMusic(); },
  };

  function hud(ctx) {
    for (let i = 0; i < 2; i++) {
      const col = D.PCOL[i];
      let x, y, align;
      ctx.save();
      if (portrait) { if (i === 1) { ctx.translate(L.w, L.h); ctx.rotate(Math.PI); } x = 20; y = L.h - 60; align = 'left'; }
      else { x = i === 0 ? 20 : L.w - 20; y = 30; align = i === 0 ? 'left' : 'right'; }
      const r = 11;
      const dir = align === 'left' ? 1 : -1;
      D.text(ctx, names[i], x, y, { size: 26, align, color: D.COL.ink, stroke: D.COL.paper });
      for (let k = 0; k < need; k++) {
        const px = x + dir * (r + k * (r * 2 + 6)), py = y + 30;
        D.circle(ctx, px, py, r, k < scores[i] ? col : D.COL.white, { lw: 3, pat: k < scores[i] ? D.PPAT[i] : null });
      }
      ctx.restore();
    }
  }
  return M;
}
