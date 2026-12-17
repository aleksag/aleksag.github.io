# Game module contract

One file per game: `js/games/<id>.js`, **default-exporting** `{ create(api) }`.
Metadata (name, controls, rounds, how-to text) lives in `index.js` – do not edit that file.

```js
import * as D from '../core/doodle.js';       // drawing helpers + colours (the house style)
export default {
  create(api) {
    // api.w, api.h        logical canvas size (1280×720, landscape: P1 = left half, P2 = right half)
    // api.input           see core/input.js: input.p[0|1].{held,pressed,released,left,right,leftPressed,rightPressed,pointer}, input.taps
    // api.rng             seeded RNG function: r(), r.range(a,b), r.int(a,b) (inclusive), r.pick(arr), r.chance(p), r.sign()
    // api.sfx(name,{pitch,vol})   names: blip select jump boing hit bonk coin splash whoosh explode buzz tick countdown go win lose draw
    // api.roundOver(winner)       winner = 0 (P1), 1 (P2) or -1 (draw → round replays). Call it once; the match shows a banner.
    // api.round, api.firstPlayer  round number (1..) and 0/1 alternating – use it for who serves / shoots / starts
    // api.names           player names; api.safeTop = 64: HUD (names + round pips) sits in the top-left/top-right corners
    return {
      update(dt) {},        // fixed dt = 1/60 s. Only called while playing (after the 3-2-1)
      draw(ctx) {},         // called every frame; ALWAYS draw the whole scene (also during countdown and the winner banner)
      destroy() {},         // optional
    };
  },
};
```

Rules
- `create` is called fresh every round: all state lives in the closure. It must be fair and symmetric (use `api.rng`, never `Math.random`, for anything that affects play).
- Every round must end (use timers / sudden death). A round with nobody touching anything must also end eventually.
- Use `input.p[i].pressed` for one-shot actions, `.held` for hold. 1B games: any touch in own half / one key. 2B: `.left`/`.right`. DR: `.pointer.{x,y,down}`
  (position persists after release; keyboard players move the same pointer with WASD/arrows). TB (shared board): use `input.taps` (either player may tap; you decide whose turn it is).
- Landscape layout: P1 lives on the LEFT, P2 on the RIGHT. Don't import audio/storage/DOM modules.
- Style: `D.paper(ctx,w,h)` background, `D.blob()` characters with eyes (P1 = `D.COL.p1` mango + `'dots'`, P2 = `D.COL.p2` grape + `'stripes'`),
  thick ink outlines, flat pastel fills, whimsical. Everything drawn in code. Use `D.text()` / `D.sticker()` for text (Norwegian).
- Play sounds on every meaningful event (hit, score, jump…), with `api.sfx`.
- Test: `node tools/smoke.mjs <id>` (needs Node ≥ 18; e.g. ~/.nvm/versions/node/v20.20.2/bin/node).

## Computer opponent (solo mode) – every game MUST implement `ai(dt)`

In solo mode the human is player 1 (whole screen / both keyboard layouts) and **the computer is player 2 (index 1)**.
`create(api)` additionally receives `api.solo` (bool), `api.cpu` (`[false, solo]`) and `api.level` (0..1: easy 0.3, normal 0.6, hard 0.9).
Return an extra method from `create`: **`ai(dt)`** – called right before `update(dt)` each step, only while playing and only in solo mode.
It must act on player index 1 ONLY through the input API (so the computer can do nothing a human couldn't):

```js
input.pulse(1)                       // one-frame button press (1B games). pulse(1,'left'|'right') for 2B games
input.drive(1, { left: true, right: false })   // persistent 2B levels; also {held:true/false} for hold-to-charge games
input.drive(1, { x, y })             // move the pointer (drag games: the computer moves its mallet/paddle/aim here; it is clamped like a human's)
input.drive(1, { x, y, down: true }) // press/drag/release for pointer games (use down:false to release)
input.tap(1, x, y)                   // a tap/click at a position (whack-a-mole, board games with taps, pointer.pressed)
```
Design rules
- Skill comes from `api.level`: scale reaction delay (e.g. 0.6 s easy → 0.12 s hard), aim error / mistakes, prediction quality and decision frequency.
  Easy must be clearly beatable by a casual player; hard must be a decent opponent (not perfect-aimbot unless the game is pure reflex – then use a human-like delay).
- Use the same information a human sees (game state in the closure is fine) and the game's own timings. Never write into `input.p[1]` fields directly and never skip game rules.
- Never call `Math.random` (use `api.rng`).
- Turn-based / shared-board games (TB, kniv, bowling, straff, minigolf, bue…): when it is the computer's turn, the game must IGNORE human taps/presses, and `ai()` makes the move after a short "thinking" delay (0.5–1.2 s) so it feels natural.
  On the human's turn the computer does nothing. When it's the human's turn in a solo game, taps/presses from player 1 only count (solo mode maps the whole screen to player 1).
- Asymmetric/role games: the computer plays whichever role player 2 has that round.
- Also make sure the human (player 1) can play with ONE hand on the whole screen: in solo mode any touch is player 1. For drag (DR) games the human's pointer may be anywhere; keep clamping the human's mallet/paddle to ITS OWN half as today (the how-to text tells the user to drag on the left half).
- Verification: `node tools/smoke.mjs <id>` runs `cpu-idle` (hard CPU vs an idle human – CPU must win ≥ 2 of 3 rounds and must visibly act) and `cpu-rand` (normal CPU vs random human) besides the 2-player scenarios.
