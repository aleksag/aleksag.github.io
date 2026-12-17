// Custom game icons – one shared drawing kit so they all look like they came from the same notebook:
// thick ink outline, flat pastel fills, round joins, and a googly-eyed character in every icon.
// Each icon is drawn on a 100×100 canvas and returned as an SVG string (see iconSvg).
const INK = '#2b2540', W = '#fffdf7';
const MANGO = '#ffb238', GRAPE = '#8e6cff', PINK = '#ff9ecb', BLUE = '#5bb8ff', GREEN = '#6fcf97', YELLOW = '#ffe066',
  RED = '#ff6b6b', BROWN = '#c58b5a', GREY = '#b9b5c9', ORANGE = '#ff9a4d', TEAL = '#4fd1c5', SAND = '#f3e1c7';

const st = (w = 4) => `stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const C = (x, y, r, f, w = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${st(w)}/>`;
const E = (x, y, rx, ry, f, w = 4) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${st(w)}/>`;
const R = (x, y, w, h, f, rr = 6, sw = 4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rr}" fill="${f}" ${st(sw)}/>`;
const Q = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
const P = (d, f = 'none', w = 4) => `<path d="${d}" fill="${f}" ${st(w)}/>`;
const PS = (d, col, w = 4) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const L = (x1, y1, x2, y2, w = 4, c = INK) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const G = (t, inner) => `<g transform="${t}">${inner}</g>`;
const eye = (x, y, s = 1, lx = 0, ly = 0) =>
  `<circle cx="${x}" cy="${y}" r="${4.6 * s}" fill="${W}" stroke="${INK}" stroke-width="${2 * s}"/><circle cx="${x + lx * s}" cy="${y + ly * s}" r="${2.3 * s}" fill="${INK}"/>`;
const eyes = (x, y, s = 1, lx = 0, ly = 0) => eye(x - 5.5 * s, y, s, lx, ly) + eye(x + 5.5 * s, y, s, lx, ly);
const B = (x, y, r, f, o = {}) => C(x, y, r, f, o.w || 4) + eyes(x, y - r * 0.12, r / 16, o.lx ?? 0, o.ly ?? 0);
const S = (x, y, Rr, f, n = 5, k = 0.45, w = 4) => {
  const pts = [];
  for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + (i * Math.PI) / n, r = i % 2 ? Rr * k : Rr; pts.push(`${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r).toFixed(1)}`); }
  return P(`M${pts.join(' L')}Z`, f, w);
};
const knife = (x, y, rot) => G(`translate(${x} ${y}) rotate(${rot})`,
  `<path d="M-5 0 L5 0 L0 28 Z" fill="#dcdbe8" ${st(3)}/>` + `<rect x="-4" y="-15" width="8" height="15" rx="3" fill="${BROWN}" ${st(3)}/>`);
const pin = (x, y, s = 1) => G(`translate(${x} ${y}) scale(${s})`,
  `<path d="M-5 -26 Q-9 -14 -4 -4 Q-12 8 -11 20 Q-11 26 0 26 Q11 26 11 20 Q12 8 4 -4 Q9 -14 5 -26 Z" fill="${W}" ${st(4 / s)}/>` + `<path d="M-6 -18 H6" stroke="${RED}" stroke-width="4" stroke-linecap="round"/>`);

export const ICONS = {
  sumo: () => E(50, 70, 43, 21, '#fff0c2') + E(50, 70, 30, 12, 'none', 2.5) + B(31, 52, 18, MANGO, { lx: 2 }) + B(69, 52, 18, GRAPE, { lx: -2 }) +
    L(50, 28, 50, 19, 4, RED) + L(40, 31, 34, 24, 4, RED) + L(60, 31, 66, 24, 4, RED),
  airhockey: () => R(6, 24, 88, 52, '#dff1ff', 14) + L(50, 27, 50, 73, 2.5, '#9ec6e6') + R(1, 42, 7, 16, '#8aa4bd', 3, 3) + R(92, 42, 7, 16, '#8aa4bd', 3, 3) +
    B(27, 50, 14, MANGO, { lx: 2 }) + B(73, 50, 14, GRAPE, { lx: -2 }) + B(50, 50, 8, PINK, { w: 3 }),
  kake: () => E(50, 82, 38, 7, '#d9d4e6', 3) + R(24, 48, 52, 32, PINK, 10) + R(24, 36, 52, 18, W, 9) + C(50, 30, 7, RED) + eyes(50, 64, 1.2, 0, 1) +
    C(84, 18, 11, W, 3) + L(84, 18, 84, 11, 3) + L(84, 18, 90, 20, 3),
  tictactoe: () => L(38, 12, 38, 88, 5) + L(62, 12, 62, 88, 5) + L(12, 38, 88, 38, 5) + L(12, 62, 88, 62, 5) +
    B(25, 25, 10, MANGO) + B(50, 75, 10, MANGO) + L(68, 44, 82, 58, 11, INK) + L(82, 44, 68, 58, 11, INK) + L(68, 44, 82, 58, 6, GRAPE) + L(82, 44, 68, 58, 6, GRAPE) + eyes(75, 51, 0.55),
  pingpong: () => L(10, 88, 90, 88, 3, GREY) + G('rotate(28 42 62)', R(36, 58, 12, 32, BROWN, 4) + C(42, 38, 25, MANGO) + eyes(42, 36, 1.5, 0, 1)) + B(78, 64, 9, W, { lx: -1 }) +
    PS('M70 44 Q84 40 90 52', GREY, 3),
  orm: () => PS('M14 78 C10 48 40 78 50 52 S74 18 84 34', INK, 22) + PS('M14 78 C10 48 40 78 50 52 S74 18 84 34', GREEN, 14) +
    B(86, 36, 13, GREEN, { lx: 1 }) + PS('M95 40 L103 43 M95 40 L102 35', RED, 3),
  checkers: () => R(12, 16, 76, 64, SAND, 6) + [0, 1, 2, 3].map((i) => [0, 1, 2, 3].map((j) => ((i + j) % 2 ? Q(12 + 19 * i + 1, 16 + 16 * j + 1, 18, 14, '#c69c6d') : '')).join('')).join('') +
    R(12, 16, 76, 64, 'none', 6) + B(41, 56, 9, MANGO, { w: 3 }) + B(60, 40, 9, GRAPE, { w: 3 }),
  slott: () => P('M0 88 Q50 66 100 88 L100 100 L0 100Z', GREEN) + R(10, 38, 32, 44, MANGO, 3) + R(10, 30, 8, 12, MANGO, 2, 3) + R(22, 30, 8, 12, MANGO, 2, 3) + R(34, 30, 8, 12, MANGO, 2, 3) +
    P('M21 82 V70 A5 5 0 0 1 31 70 V82Z', '#6b4a2b', 3) + L(26, 30, 26, 14, 3) + P('M26 14 L40 19 L26 24Z', RED, 3) +
    PS('M44 40 Q62 4 80 34', INK, 3).replace('fill="none"', 'fill="none" stroke-dasharray="1 7"') + B(80, 40, 11, '#9be3a8', { lx: -1 }),
  stjerne: () => R(70, 8, 16, 84, GREEN, 5) + L(70, 32, 86, 32, 3) + L(70, 60, 86, 60, 3) + S(34, 50, 28, YELLOW) + eyes(34, 52, 1.2, 1, 0) + L(4, 84, 16, 76, 3) + L(2, 52, 8, 50, 3),
  muldvarp: () => E(50, 80, 42, 12, GREEN) + E(50, 74, 28, 10, '#5b4636') + B(50, 56, 19, BROWN) + C(50, 64, 4.5, PINK, 3) +
    G('rotate(35 80 30)', R(76, 14, 8, 40, '#a8794f', 3) + R(64, 4, 32, 18, '#e0a35a', 5)),
  kniv: () => C(46, 54, 34, '#d9a066') + C(46, 54, 22, 'none', 2.5) + eyes(46, 52, 1.7, 1, 1) + knife(82, 14, 42) + knife(10, 28, -58),
  krabbe: () => E(50, 66, 27, 18, RED) + L(41, 50, 39, 40, 3) + L(59, 50, 61, 40, 3) + eyes(50, 38, 1.15, 0, 1) + C(20, 52, 10, RED) + C(80, 52, 10, RED) +
    L(26, 78, 17, 90, 4) + L(40, 82, 36, 94, 4) + L(60, 82, 64, 94, 4) + L(74, 78, 83, 90, 4) + C(70, 14, 9, W) + PS('M64 11 Q70 15 76 11', GREY, 2),
  drone: () => L(34, 50, 16, 38, 6, INK) + L(66, 50, 84, 38, 6, INK) + E(14, 34, 13, 4, '#e6e1f5', 3) + E(86, 34, 13, 4, '#e6e1f5', 3) + B(50, 56, 21, GRAPE) +
    C(50, 90, 4, YELLOW, 3) + L(50, 80, 50, 84, 3),
  mynt: () => B(34, 40, 22, YELLOW, { ly: 1 }) + PS('M34 62 V70', GREY, 3) + R(52, 62, 38, 11, GREY, 3) + R(60, 73, 22, 7, GREY, 2) + R(54, 80, 34, 10, GREY, 3) + L(64, 62, 64, 56, 3),
  fyrverkeri: () => G('rotate(32 50 56)', P('M38 68 L24 88 L38 80Z', BLUE) + P('M62 68 L76 88 L62 80Z', BLUE) + R(38, 32, 24, 46, PINK, 10) + P('M38 38 Q50 4 62 38 Z', RED) + P('M43 78 Q50 100 57 78Z', YELLOW, 3) + eyes(50, 56, 1.1)) +
    S(16, 22, 9, YELLOW, 5, 0.45, 3) + S(86, 30, 7, YELLOW, 5, 0.45, 3) + S(80, 74, 6, YELLOW, 5, 0.45, 3),
  kurv: () => R(58, 6, 34, 30, W, 4) + R(68, 14, 14, 12, 'none', 2, 3) + E(70, 44, 14, 5, 'none', 4) + PS('M57 44 L63 66 L77 66 L83 44', INK, 2.5) + PS('M70 49 L70 66', INK, 2.5) +
    PS('M34 40 Q46 12 62 40', INK, 3).replace('fill="none"', 'fill="none" stroke-dasharray="1 7"') + B(30, 66, 18, ORANGE),
  straff: () => P('M10 82 V24 H90 V82', 'none', 6) + PS('M10 36 H90 M10 50 H90 M10 64 H90 M30 24 V82 M50 24 V82 M70 24 V82', GREY, 2) + L(2, 86, 98, 86, 5, GREEN) + B(50, 68, 15, W),
  flipper: () => R(16, 6, 68, 88, '#e8e0ff', 18) + B(50, 28, 10, PINK) + G('rotate(25 36 72)', R(26, 66, 28, 10, MANGO, 5)) + G('rotate(-25 64 72)', R(46, 66, 28, 10, GRAPE, 5)) + B(50, 52, 7, '#e7e4f0', { w: 3 }),
  fiske: () => P('M0 72 q10 -8 20 0 t20 0 t20 0 t20 0 t20 0 V100 H0Z', '#9ed4ff') + E(52, 48, 26, 17, BLUE) + P('M76 48 L94 32 L94 64Z', BLUE) + eyes(40, 44, 1) + PS('M52 58 Q60 64 66 58', INK, 3) +
    L(14, 4, 14, 30, 3) + PS('M14 30 q7 12 -2 16', INK, 3),
  stjernefangst: () => S(70, 34, 26, YELLOW) + eyes(70, 36, 1.2, -1, 1) + L(14, 4, 26, 50, 3) + B(28, 66, 14, MANGO, { lx: 1, ly: -1 }) + PS('M38 56 Q50 40 52 40', INK, 3).replace('fill="none"', 'fill="none" stroke-dasharray="1 7"'),
  bilrace: () => R(8, 46, 84, 26, RED, 11) + R(26, 26, 44, 26, '#ffb3b3', 9) + eyes(48, 40, 1.3, 1, 0) + C(28, 74, 11, '#4a4560') + C(28, 74, 4, GREY, 2) + C(72, 74, 11, '#4a4560') + C(72, 74, 4, GREY, 2) +
    L(84, 6, 84, 30, 3) + R(84, 6, 14, 10, W, 1, 3) + Q(84, 6, 7, 5, INK) + Q(91, 11, 7, 5, INK),
  bowling: () => pin(32, 36, 0.8) + pin(50, 30, 0.8) + pin(68, 36, 0.8) + B(50, 76, 16, GRAPE, { ly: -1 }),
  kanon: () => P('M6 64 Q20 56 34 64 T62 64 T94 64 V76 H6Z', '#9ed4ff') + P('M14 66 H86 L76 88 H24Z', BROWN) + G('rotate(-28 40 58)', R(26, 46, 42, 16, GREY, 6)) + C(40, 68, 9, '#4a4560') +
    B(80, 22, 11, '#4a4560', { lx: -1, ly: 1 }),
  tyv: () => PS('M50 44 Q40 22 34 24 M50 44 Q50 18 50 12 M50 44 Q60 22 66 24', INK, 10) + PS('M50 44 Q40 22 34 24 M50 44 Q50 18 50 12 M50 44 Q60 22 66 24', GREEN, 5) +
    P('M30 40 L70 40 L50 92Z', ORANGE) + L(42, 60, 50, 60, 3) + L(52, 72, 58, 72, 3) + R(33, 46, 34, 11, INK, 4, 2) + eyes(50, 51, 0.9),
  ko: () => C(42, 30, 6, RED, 3) + C(50, 25, 6, RED, 3) + C(58, 30, 6, RED, 3) + B(50, 58, 28, W) + P('M76 58 L92 63 L76 69Z', ORANGE, 3) + PS('M26 60 Q20 74 38 76', INK, 3) +
    L(42, 86, 42, 95, 4, ORANGE) + L(58, 86, 58, 95, 4, ORANGE),
  minigolf: () => E(50, 76, 44, 16, GREEN) + E(72, 74, 9, 3.5, INK, 2) + L(72, 74, 72, 28, 3) + P('M72 28 L92 36 L72 44Z', RED, 3) + B(30, 66, 13, W, { lx: 1 }) + L(12, 34, 24, 58, 6, INK) + L(12, 34, 24, 58, 3, BROWN),
  bue: () => C(66, 50, 32, W) + C(66, 50, 23, RED) + C(66, 50, 14, W) + C(66, 50, 8, RED, 3) + eyes(66, 50, 0.9) + L(6, 50, 62, 50, 4) + PS('M6 50 L1 44 M6 50 L1 56', INK, 3) +
    PS('M26 16 Q6 50 26 84', BROWN, 7) + PS('M26 16 Q6 50 26 84', INK, 3) + L(26, 16, 26, 84, 2),
  robot: () => L(46, 34, 46, 20, 3) + C(46, 17, 5, RED, 3) + R(24, 34, 44, 40, GREY, 10) + eyes(46, 50, 1.4, 1, 0) + L(38, 64, 54, 64, 3) + L(34, 74, 34, 88, 5) + L(58, 74, 58, 88, 5) + L(68, 56, 78, 56, 6) +
    S(86, 56, 14, '#dcdcec', 8, 0.72, 3) + C(86, 56, 3, INK, 2),
  pirajaflukt: () => P('M0 76 q10 -8 20 0 t20 0 t20 0 t20 0 t20 0 V100 H0Z', '#9ed4ff') + E(46, 48, 32, 22, '#ff7a59') + P('M76 48 L96 32 L96 64Z', '#ff7a59') + PS('M15 52 H42', INK, 4) +
    P('M18 52 L22 61 L26 52Z M28 52 L32 61 L36 52Z', W, 2.5) + eyes(42, 38, 1, -1, 0),
  muserace: () => C(30, 36, 11, PINK) + C(58, 36, 11, PINK) + PS('M68 66 Q90 70 88 48', INK, 4) + B(44, 58, 25, '#d6d2e4') + C(24, 62, 4.5, PINK, 3) +
    P('M54 86 L96 86 L96 62Z', YELLOW) + C(86, 80, 2.6, '#e0c040', 2) + C(78, 83, 2, '#e0c040', 2),
  disko: () => L(50, 2, 50, 14, 3) + C(50, 46, 30, '#d9d9ea') + E(50, 46, 15, 30, 'none', 2) + L(20, 46, 80, 46, 2) + L(26, 28, 74, 28, 2) + L(26, 64, 74, 64, 2) + C(50, 46, 30, 'none') + eyes(50, 44, 1.5) +
    S(12, 22, 8, YELLOW, 4, 0.4, 3) + S(90, 34, 7, YELLOW, 4, 0.4, 3) + P('M10 90 L24 78 L24 85 L38 85 L38 95 L24 95 L24 102Z', PINK, 3) + P('M90 90 L76 78 L76 85 L62 85 L62 95 L76 95 L76 102Z', GRAPE, 3),
  frosk: () => C(36, 36, 12, GREEN) + C(64, 36, 12, GREEN) + C(50, 62, 30, GREEN) + eye(36, 36, 1.1, 1, 0) + eye(64, 36, 1.1, 1, 0) + PS('M34 68 Q50 80 66 68', INK, 3) +
    PS('M52 74 Q78 76 88 52', INK, 9) + PS('M52 74 Q78 76 88 52', PINK, 5) + C(92, 46, 4, INK, 2) + E(86, 40, 5, 3, W, 2) + E(96, 40, 5, 3, W, 2),
  tank: () => R(12, 62, 76, 22, '#4a4560', 11) + C(26, 73, 6, GREY, 3) + C(50, 73, 6, GREY, 3) + C(74, 73, 6, GREY, 3) + R(22, 44, 56, 22, GRAPE, 8) + R(58, 32, 36, 10, GRAPE, 3) + C(46, 40, 15, GRAPE) + eyes(46, 40, 0.9, 1, 0) + C(98, 37, 3, YELLOW, 2),
};

export function iconSvg(id, cls = 'ico') {
  const f = ICONS[id];
  return `<svg class="${cls}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${f ? f() : ''}</svg>`;
}
