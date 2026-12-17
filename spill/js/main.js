import { GAMES, byId, CONTROL_LABEL, KEY_HINT, SOLO_HINT } from './games/index.js';
import { storage } from './core/storage.js';
import { audio } from './core/audio.js';
import { createLayout } from './core/layout.js';
import { createInput } from './core/input.js';
import { createLoop } from './core/loop.js';
import { createMatch } from './core/match.js';
import * as D from './core/doodle.js';
import { iconSvg } from './core/icons.js';

const $ = (s) => document.querySelector(s);
const canvas = $('#c'), screen = $('#screen'), topbar = $('#topbar');
const L = createLayout(canvas);
const input = createInput(canvas, L);
const DEBUG = new URLSearchParams(location.search).has('debug');
const LEVELS = { easy: 0, normal: 0.2, hard: 0.5 };
const LEVEL_NAME = { easy: 'Lett', normal: 'Middels', hard: 'Vanskelig' };
const isSolo = () => !!storage.settings().solo;
const level = () => storage.settings().level || 'normal';
const CPU_NAME = 'Datamaskin';
const gameNames = () => { const n = storage.names(); return isSolo() ? [n[0], CPU_NAME] : n; };
let current = null, paused = false, tournament = null, filter = 'all', unlocked = false, fps = 60, fpsT = 0, fpsN = 0;
D.setReduced(storage.settings().reducedMotion);

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const toast = (msg) => {
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t);
  setTimeout(() => t.remove(), 2200);
};
const show = (html, cls = 'page') => { screen.innerHTML = html; screen.className = cls; };
const clear = () => { screen.innerHTML = ''; screen.className = ''; };

// ---------- loop ----------
const loop = createLoop(
  (dt) => {
    if (!current || paused) return;
    input.update(dt); current.match.update(dt); input.endFrame();
  },
  () => {
    const ctx = L.ctx; ctx.setTransform(L.k, 0, 0, L.k, 0, 0);
    if (current) current.match.draw(ctx);
    if (DEBUG) {
      fpsN++; const n = performance.now();
      if (n - fpsT > 500) { fps = Math.round((fpsN * 1000) / (n - fpsT)); fpsN = 0; fpsT = n; }
      D.text(ctx, `${fps} fps`, L.w / 2, L.h - 14, { size: 18, color: D.COL.red });
    }
  },
);

// ---------- menu ----------
async function probeGames() {
  await Promise.all(GAMES.map(async (g) => {
    try { g.ready = (await fetch(`js/games/${g.id}.js`, { method: 'HEAD' })).ok; } catch { g.ready = false; }
  }));
}
async function showMenu() {
  current = null; paused = false; tournament = null;
  loop.stop(); input.enabled = false; audio.stopMusic();
  document.body.classList.add('menu'); topbar.hidden = true;
  const names = storage.names();
  show(`<div class="wrap">
    <header class="top">
      <h1><b>Spill</b> <i>for to</i></h1>
      <div class="names">
        <input class="p1" id="n0" value="${esc(names[0])}" maxlength="14" aria-label="Navn spiller 1">
        <input class="p2" id="n1" value="${esc(names[1])}" maxlength="14" aria-label="Navn spiller 2" ${isSolo() ? 'hidden' : ''}>
        <button class="btn ghost" data-act="swap" title="Bytt plass">⇄</button>
      </div>
    </header>
    <div class="chips modes">
      <button class="chip ${isSolo() ? '' : 'on'}" data-mode="2">2 spillere</button>
      <button class="chip ${isSolo() ? 'on' : ''}" data-mode="1">1 spiller mot datamaskinen</button>
      ${isSolo() ? ['easy', 'normal', 'hard'].map((k) => `<button class="chip ${level() === k ? 'on' : ''}" data-level="${k}">${LEVEL_NAME[k]}</button>`).join('') : ''}
    </div>
    <div class="bar">
      <button class="btn big" data-act="random">Tilfeldig spill</button>
      <button class="btn" data-act="tour3">Turnering (3)</button>
      <button class="btn" data-act="tour5">Turnering (5)</button>
      <button class="btn ghost" data-act="scores">Poeng</button>
      <button class="btn ghost" data-act="settings">Innstillinger</button>
    </div>
    <div class="chips">${[['all', 'Alle'], ['1B', '1 knapp'], ['2B', '2 knapper'], ['DR', 'Dra'], ['TB', 'Brett']]
      .map(([k, n]) => `<button class="chip ${filter === k ? 'on' : ''}" data-filter="${k}">${n}</button>`).join('')}</div>
    <div class="grid" id="grid"></div>
    <p class="muted">Lokal flerspiller på én skjerm. Poengene lagres bare i denne nettleseren.</p>
  </div>`);
  renderGrid();
  await probeGames(); renderGrid();
  if (unlocked && storage.settings().music) audio.music('menu');
}
function renderGrid() {
  const grid = $('#grid'); if (!grid) return;
  const all = storage.all().games;
  grid.innerHTML = GAMES.map((g, i) => {
    if (filter !== 'all' && g.controls !== filter) return '';
    const s = all[g.id];
    const sc = !s ? '' : isSolo() ? (s.soloPlays ? `Du ${s.soloWins}–${s.soloLosses}` : '') : `${s.p1Wins}–${s.p2Wins}`;
    return `<button class="card ${g.ready ? '' : 'soon'}" data-game="${g.id}" style="--tint:${g.tint};--rot:${((i * 53) % 7 - 3) * 0.6}deg">
      ${iconSvg(g.id)}<span class="nm">${esc(g.name)}</span><span class="tg">${CONTROL_LABEL[g.controls]}</span><span class="sc">${sc}</span></button>`;
  }).join('');
}

// ---------- game flow ----------
async function startGame(id) {
  const meta = byId(id);
  let mod;
  try { mod = await import(`./games/${id}.js`); } catch (e) { console.error(e); toast('Kunne ikke laste spillet.'); return; }
  audio.unlock(); audio.stopMusic();
  if (current) current.match.destroy();
  const names = gameNames(), solo = isSolo();
  const portrait = meta.orientation === 'portrait';
  L.setSize(portrait ? 720 : 1280, portrait ? 1280 : 720);
  input.reset(meta.controls, meta.orientation, solo); input.enabled = false;
  document.body.classList.remove('menu'); topbar.hidden = false; paused = false;
  const match = createMatch({ meta, mod, L, input, audio, names, solo, level: LEVELS[level()], onEnd: (r) => finish(r) });
  current = { meta, match, names, solo };
  loop.start();
  showHowTo();
}
function showHowTo() {
  const { meta, names, solo } = current;
  const ready = [false, solo];
  const hint = KEY_HINT[meta.controls];
  show(`<div class="sheet">
    ${iconSvg(meta.id, 'ico hico')}
    <h2>${esc(meta.name)}</h2>
    <p>${esc(meta.howTo)}</p>
    ${solo
      ? `<div class="keys solo"><div class="k1"><b>Du mot datamaskinen (${LEVEL_NAME[level()]})</b>${SOLO_HINT[meta.controls]}</div></div>
         <div class="ready solo"><button class="btn p1 big" data-ready="0">Klar!</button></div>`
      : `<div class="keys"><div class="k1"><b>${esc(names[0])}</b>${hint[0]}</div><div class="k2"><b>${esc(names[1])}</b>${hint[1]}</div></div>
         <div class="ready"><button class="btn p1 big" data-ready="0">${esc(names[0])} klar!</button><button class="btn p2 big" data-ready="1">${esc(names[1])} klar!</button></div>`}
    <p class="muted">Først til ${meta.roundsToWin} runde${meta.roundsToWin > 1 ? 'r' : ''}</p>
  </div>`, 'overlay');
  const set = (i) => {
    if (!screen.querySelector('.ready')) return;
    ready[i] = true;
    const b = screen.querySelector(`[data-ready="${i}"]`); b.classList.add('done'); b.textContent = '✓ Klar';
    audio.sfx('select');
    if (ready[0] && ready[1]) go();
  };
  const go = () => {
    off(); clear(); input.enabled = true; audio.unlock(); current.match.begin();
  };
  const kd = (e) => {
    if (e.code === 'Space' || e.code === 'KeyF') set(0);
    if (e.code === 'Enter' || e.code === 'Slash') set(solo ? 0 : 1);
    if (e.code === 'Escape') { off(); showMenu(); }
  };
  const click = (e) => { const b = e.target.closest('[data-ready]'); if (b) set(+b.dataset.ready); };
  const off = () => { removeEventListener('keydown', kd); screen.removeEventListener('click', click); };
  addEventListener('keydown', kd);
  screen.addEventListener('click', click);
  if (new URLSearchParams(location.search).has('auto')) { set(0); set(1); }
  if (solo && ready[0] && ready[1]) go();
}
function confetti(n = 50) {
  const cols = ['#ffb238', '#8e6cff', '#ff9ecb', '#6fcf97', '#5bb8ff', '#ffe066'];
  return `<div class="confetti">${Array.from({ length: n }, () =>
    `<i style="left:${Math.random() * 100}%;background:${cols[(Math.random() * cols.length) | 0]};animation-duration:${2 + Math.random() * 2.5}s;animation-delay:${Math.random() * 0.8}s"></i>`).join('')}</div>`;
}
function finish({ winner, scores }) {
  input.enabled = false;
  const { meta, names } = current;
  storage.recordMatch(meta.id, winner, scores, current.solo, level());
  audio.sfx(winner === -1 ? 'draw' : 'win');
  let tour = '';
  if (tournament) {
    if (winner >= 0) tournament.wins[winner]++;
    tournament.idx++;
    tour = `<p>Turnering: <b>${esc(names[0])} ${tournament.wins[0]}</b> – <b>${tournament.wins[1]} ${esc(names[1])}</b> (spill ${Math.min(tournament.idx, tournament.ids.length)}/${tournament.ids.length})</p>`;
  }
  const last = tournament && tournament.idx >= tournament.ids.length;
  const next = tournament && !last
    ? `<button class="btn big p1" data-act="nextTour">Neste spill →</button>`
    : `<button class="btn big p1" data-act="rematch">Omkamp</button>`;
  show(`${confetti()}<div class="sheet">
    <h2>${winner === -1 ? 'Uavgjort!' : esc(names[winner]) + ' vant!'}</h2>
    <div class="score-big">${scores[0]} – ${scores[1]}</div>
    <p class="gname">${iconSvg(meta.id, 'ico sico')} ${esc(meta.name)}</p>${tour}
    ${last ? `<h2>${tournament.wins[0] === tournament.wins[1] ? 'Turneringen ble uavgjort!' : esc(names[tournament.wins[0] > tournament.wins[1] ? 0 : 1]) + ' vant turneringen!'}</h2>` : ''}
    <div class="row">${next}<button class="btn" data-act="menu">Meny</button></div>
  </div>`, 'overlay');
}
function pause() {
  if (!current || paused || screen.querySelector('.sheet')) return;
  paused = true; input.enabled = false; audio.stopMusic();
  show(`<div class="sheet"><h2>Pause</h2><div class="row"><button class="btn big p1" data-act="resume">Fortsett</button><button class="btn red" data-act="menu">Avslutt spillet</button></div></div>`, 'overlay');
}
function resume() {
  paused = false; clear(); input.enabled = true;
  if (current.match.state === 'play') audio.music(current.meta.music || 'calm');
}
function startTournament(n) {
  const ready = GAMES.filter((g) => g.ready);
  const ids = ready.map((g) => g.id).sort(() => Math.random() - 0.5).slice(0, Math.min(n, ready.length));
  if (!ids.length) return toast('Ingen spill klare ennå.');
  tournament = { ids, idx: 0, wins: [0, 0] };
  startGame(ids[0]);
}

// ---------- scoreboard & settings ----------
function soloPanel(d) {
  const rows = GAMES.filter((g) => d.games[g.id] && d.games[g.id].soloPlays).map((g) => {
    const x = d.games[g.id], tot = Math.max(1, x.soloWins + x.soloLosses);
    return `<div class="row2"><span>${esc(g.name)}</span><div class="bar2"><i class="a" style="width:${(x.soloWins / tot) * 100}%"></i><i class="b" style="width:${(x.soloLosses / tot) * 100}%"></i></div><span>${x.soloWins}–${x.soloLosses}</span></div>`;
  }).join('');
  if (!rows) return '';
  return `<div class="panel"><h3>Mot datamaskinen</h3><p class="muted">Du (oransje) mot datamaskinen (lilla). Totalt: ${d.totals.soloWins || 0} seiere, ${d.totals.soloLosses || 0} tap.</p>${rows}</div>`;
}
function showScores() {
  const d = storage.all(), names = storage.names();
  const rows = GAMES.filter((g) => d.games[g.id]).sort((a, b) => d.games[b.id].plays - d.games[a.id].plays).map((g) => {
    const s = d.games[g.id], tot = Math.max(1, s.p1Wins + s.p2Wins);
    return `<div class="row2"><span>${esc(g.name)}</span><div class="bar2"><i class="a" style="width:${(s.p1Wins / tot) * 100}%"></i><i class="b" style="width:${(s.p2Wins / tot) * 100}%"></i></div><span>${s.p1Wins}–${s.p2Wins}</span></div>`;
  }).join('') || '<p class="muted">Ingen kamper spilt ennå.</p>';
  const hist = d.history.slice(0, 15).map((h) => {
    const g = byId(h.game);
    return `<div>${esc(g ? g.name : h.game)}${h.solo ? ' (mot datamaskinen, ' + LEVEL_NAME[h.level || 'normal'].toLowerCase() + ')' : ''}: ${h.winner === -1 ? 'uavgjort' : h.solo ? (h.winner === 0 ? 'du vant' : 'datamaskinen vant') : esc(names[h.winner]) + ' vant'} (${h.score[0]}–${h.score[1]}) <span class="muted">${new Date(h.at).toLocaleDateString('nb-NO')}</span></div>`;
  }).join('') || '<span class="muted">–</span>';
  show(`<div class="wrap"><header class="top"><h1><b>Poeng</b></h1><button class="btn" data-act="menu">← Tilbake</button></header>
    <div class="panel"><h3>Totalt</h3><div class="h2h"><span class="a">${esc(names[0])}</span><span class="n a">${d.totals.p1}</span><span>–</span><span class="n b">${d.totals.p2}</span><span class="b">${esc(names[1])}</span></div>
    <p class="muted" style="text-align:center">${d.totals.draws} uavgjort</p></div>
    ${soloPanel(d)}
    <div class="panel"><h3>Per spill</h3>${rows}</div>
    <div class="panel"><h3>Siste kamper</h3><div class="hist">${hist}</div></div></div>`);
}
function showSettings() {
  const s = storage.settings();
  const tg = (k, label) => `<div class="set"><span>${label}</span><button class="btn ${s[k] ? 'on' : 'ghost'}" data-set="${k}">${s[k] ? 'På' : 'Av'}</button></div>`;
  show(`<div class="wrap"><header class="top"><h1><b>Innstillinger</b></h1><button class="btn" data-act="menu">← Tilbake</button></header>
    <div class="panel">${tg('sfx', 'Lydeffekter')}${tg('music', 'Musikk')}
      <div class="set"><span>Volum</span><input type="range" id="vol" min="0" max="1" step="0.05" value="${s.volume}"></div>
      ${tg('reducedMotion', 'Rolig tegning (ingen vaklende streker)')}</div>
    <div class="panel"><h3>Poeng</h3>
      <div class="bar"><button class="btn" data-act="export">Lagre som fil</button><button class="btn" data-act="import">Hent fra fil</button><button class="btn red" data-act="reset">Nullstill alle poeng</button></div>
      <input type="file" id="file" accept="application/json" hidden></div></div>`);
  $('#vol').addEventListener('input', (e) => { storage.setSetting('volume', +e.target.value); audio.refresh(); });
  $('#file').addEventListener('change', async (e) => {
    try { storage.importJSON(await e.target.files[0].text()); toast('Poeng hentet.'); } catch { toast('Ugyldig fil.'); }
  });
}

// ---------- events ----------
screen.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act],[data-game],[data-filter],[data-set],[data-mode],[data-level]'); if (!el) return;
  audio.unlock(); audio.sfx('blip');
  if (el.dataset.game) { tournament = null; return startGame(el.dataset.game); }
  if (el.dataset.mode) { storage.setSetting('solo', el.dataset.mode === '1'); return showMenu(); }
  if (el.dataset.level) { storage.setSetting('level', el.dataset.level); return showMenu(); }
  if (el.dataset.filter) { filter = el.dataset.filter; document.querySelectorAll('.chip').forEach((c) => c.classList.toggle('on', c.dataset.filter === filter)); return renderGrid(); }
  if (el.dataset.set) { const k = el.dataset.set; storage.setSetting(k, !storage.settings()[k]); audio.refresh(); if (k === 'reducedMotion') D.setReduced(storage.settings()[k]); syncTop(); return showSettings(); }
  switch (el.dataset.act) {
    case 'menu': return showMenu();
    case 'random': { const r = GAMES.filter((g) => g.ready); if (r.length) { tournament = null; startGame(r[(Math.random() * r.length) | 0].id); } return; }
    case 'tour3': return startTournament(3);
    case 'tour5': return startTournament(5);
    case 'scores': return showScores();
    case 'settings': return showSettings();
    case 'swap': storage.swapSeats(); return showMenu();
    case 'rematch': return startGame(current.meta.id);
    case 'nextTour': return startGame(tournament.ids[tournament.idx]);
    case 'resume': return resume();
    case 'export': {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([storage.exportJSON()], { type: 'application/json' }));
      a.download = 'spill-poeng.json'; a.click(); return;
    }
    case 'import': return $('#file').click();
    case 'reset': if (confirm('Nullstille alle poeng?')) { storage.reset(); toast('Poeng nullstilt.'); } return;
  }
});
screen.addEventListener('change', (e) => {
  if (e.target.id === 'n0' || e.target.id === 'n1') storage.setName(+e.target.id[1], e.target.value);
});
screen.addEventListener('keydown', (e) => e.stopPropagation()); // typing names must not trigger game keys

$('#b-home').onclick = pause;
$('#b-pause').onclick = () => (paused ? resume() : pause());
function syncTop() {
  const s = storage.settings();
  $('#b-sfx').classList.toggle('off', !s.sfx);
  $('#b-music').classList.toggle('off', !s.music);
}
$('#b-sfx').onclick = () => { storage.setSetting('sfx', !storage.settings().sfx); audio.refresh(); syncTop(); };
$('#b-music').onclick = () => {
  storage.setSetting('music', !storage.settings().music); audio.refresh(); syncTop();
  if (storage.settings().music && current && current.match.state === 'play' && !paused) audio.music(current.meta.music || 'calm');
};
const fsEl = document.documentElement;
const fsReq = fsEl.requestFullscreen || fsEl.webkitRequestFullscreen;
if (!fsReq) $('#b-full').hidden = true;
$('#b-full').onclick = () => {
  if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
  else fsReq.call(fsEl);
};
addEventListener('keydown', (e) => { if (e.code === 'Escape' && current && input.enabled) pause(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
document.addEventListener('pointerdown', () => {
  if (unlocked) return; unlocked = true; audio.unlock();
  if (document.body.classList.contains('menu') && storage.settings().music) audio.music('menu');
}, { once: true });
// block pinch / double-tap zoom and context menus
document.addEventListener('gesturestart', (e) => e.preventDefault());
document.addEventListener('dblclick', (e) => e.preventDefault());

syncTop();
if (new URLSearchParams(location.search).has('solo')) storage.setSetting('solo', true);
const q = new URLSearchParams(location.search).get('game');
if (q && byId(q)) startGame(q); else showMenu();
