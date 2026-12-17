// Versioned localStorage wrapper. Falls back to memory if storage is unavailable.
const KEY = 'spill.v1';
const defaults = () => ({
  version: 1,
  players: [{ name: 'Spiller 1' }, { name: 'Spiller 2' }],
  games: {},
  totals: { p1: 0, p2: 0, draws: 0 },
  history: [],
  settings: { sfx: true, music: true, volume: 0.8, reducedMotion: false, solo: false, level: 'normal' },
});
let data = null;

function migrate(d) {
  const base = defaults();
  if (!d || typeof d !== 'object') return base;
  return {
    ...base, ...d,
    players: [0, 1].map((i) => ({ ...base.players[i], ...((d.players || [])[i] || {}) })),
    totals: { ...base.totals, ...(d.totals || {}) },
    settings: { ...base.settings, ...(d.settings || {}) },
    games: d.games || {},
    history: Array.isArray(d.history) ? d.history : [],
    version: 1,
  };
}
function load() {
  if (data) return data;
  try { const raw = localStorage.getItem(KEY); data = raw ? migrate(JSON.parse(raw)) : defaults(); }
  catch { data = defaults(); }
  return data;
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* quota / private mode */ } }

export const storage = {
  all: () => load(),
  settings: () => load().settings,
  setSetting(k, v) { load().settings[k] = v; save(); },
  names: () => load().players.map((p) => p.name),
  setName(i, name) { load().players[i].name = (name || '').trim().slice(0, 14) || `Spiller ${i + 1}`; save(); },
  swapSeats() { const p = load().players; [p[0].name, p[1].name] = [p[1].name, p[0].name]; save(); },
  // winner: 0 (P1), 1 (P2), -1 (draw). score: [p1Rounds, p2Rounds]
  // solo = played against the computer: counted separately (wins/losses for the human).
  recordMatch(gameId, winner, score, solo = false, level = 'normal') {
    const d = load();
    const g = d.games[gameId] || (d.games[gameId] = { plays: 0, p1Wins: 0, p2Wins: 0, draws: 0, lastPlayed: null });
    if (solo) {
      g.soloPlays = (g.soloPlays || 0) + 1; g.soloWins = g.soloWins || 0; g.soloLosses = g.soloLosses || 0;
      if (winner === 0) g.soloWins++; else if (winner === 1) g.soloLosses++;
      g.lastPlayed = new Date().toISOString();
      d.totals.soloWins = (d.totals.soloWins || 0) + (winner === 0 ? 1 : 0);
      d.totals.soloLosses = (d.totals.soloLosses || 0) + (winner === 1 ? 1 : 0);
      d.history.unshift({ game: gameId, winner, score, at: g.lastPlayed, solo: true, level });
      d.history.length = Math.min(d.history.length, 50);
      save(); return;
    }
    g.plays++; g.lastPlayed = new Date().toISOString();
    if (winner === 0) { g.p1Wins++; d.totals.p1++; }
    else if (winner === 1) { g.p2Wins++; d.totals.p2++; }
    else { g.draws++; d.totals.draws++; }
    d.history.unshift({ game: gameId, winner, score, at: g.lastPlayed });
    d.history.length = Math.min(d.history.length, 50);
    save();
  },
  reset() { data = defaults(); save(); },
  exportJSON: () => JSON.stringify(load(), null, 2),
  importJSON(text) { data = migrate(JSON.parse(text)); save(); },
};
