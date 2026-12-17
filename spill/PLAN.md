# Plan: "Spill" – a two-player party-game collection

A static website (served at `aleksag.github.io/spill/`) with lots of small
**two players, one device** mini-games, inspired by the *genres* in the app shown
in [this ranking video](https://www.youtube.com/watch?v=Cwlgk90bFAU)
("2 Player Games: The Challenge", 43 mini-games).

## Implementation status (2026-12-16)

Milestones M0–M5 are implemented: engine, menu, scoreboard, settings, tournament mode and all 33 games in the table below.
Run locally with `python3 -m http.server` from the repo root and open `/spill/`. Headless check: `node tools/smoke.mjs [id…]` (Node ≥ 18).

Deviations from the plan:
- All games are **landscape** (P1 left half, P2 right half); the engine also supports portrait, but no game uses it, and there is no 180° text rotation.
- No gamepad support. Checkers does not rotate the board.
- `localStorage` stores `players` as an array of two `{name}` objects instead of `p1`/`p2`.
- Every game has a custom icon (`js/core/icons.js`, one shared drawing kit: ink outline, pastel fills, a googly-eyed character), used on menu cards, how-to and result screens.
- **Solo mode** (added later): 1 player vs the computer for all 33 games. The computer is player 2 and acts only through the same input API a human uses (`input.pulse/drive/tap`); every game exports `ai(dt)` scaled by `api.level` (Lett/Middels/Vanskelig). Solo results are stored separately (`soloWins/soloLosses`). `tools/smoke.mjs` checks that a hard computer beats an idle player. Difficulty (retuned after feedback that it was too hard): levels are 0 / 0.2 / 0.5, and the engine adds a reaction lag and missed presses for the computer (`cpuHandicap` in `js/core/input.js`). Tuned against a random-pressing player (`ONLY=cpu-rand LEVEL=0.2 ROUNDS=20 node tools/smoke.mjs <id>`), so real-person difficulty is untested.
- Game balance (speeds, difficulty, timings) is untuned. Only a sample of games has been played in a browser; the rest passed the headless smoke test only.
- Not done: PWA/offline (M6), the ~10 unidentified games from the video, music variety beyond 3 tunes.

---

**Hard constraints**

- Static files only: no server, no accounts, no network multiplayer.
- **Local multiplayer only**: two people share one phone, tablet or keyboard.
- **Scores in `localStorage` only.**
- **Sounds included**, all made by us (synthesized in the browser, no downloaded sound packs).
- **Our own graphics**: whimsical and simple, *not* a copy of the original app's look,
  names, characters or layouts. We borrow the game *mechanics* (Sumo, Air Hockey, Pong…),
  which are generic, and give every game our own name, theme and art.

---

## 1. Game list

The video ranks 43 games. Its chapter markers name 31 of them, and frames and comments
add 2 more. The ~10 still unidentified can be added later as "free slots" (see §9).
The left column is the source genre. The right side is **our** take, with our own name.

Control types (see §4): **1B** = one button per player, **2B** = two buttons (left/right),
**DR** = drag / touch position, **TB** = turn-based on a shared board.

| # | Source genre (video) | Our name (working title, Norwegian UI) | Our take | Ctrl |
|---|---|---|---|---|
| 1 | Tic-Tac-Toe | **Kryss & Bolle** | 3×3 board, best of 5. A "big board" variant (5 in a row on 9×9) as a bonus | TB |
| 2 | Checkers | **Damspill** | Standard checkers with forced captures; the board rotates so both sides read it | TB |
| 3 | The Last Sashimi | **Siste kake** | Reflex duel: grab the last cake when the cuckoo clock chimes; a false start loses the round | 1B |
| 4 | Fatal Siege | **Slottskrig** | Artillery: hold to charge, release to throw a cabbage at the other castle; wind changes | 1B |
| 5 | Sumo | **Bollebryting** | Two round blobs on a ring; the button dashes in the direction you're spinning; push the other out | 1B |
| 6 | Shuriken Bamboo | **Stjernekast** | Time your throws to slice the moving stalks first | 1B |
| 7 | Whack-A-Mole | **Muldvarpjakt** | Each player has their own lawn; same spawn pattern, so it's fair; bonus golden mole | DR |
| 8 | Sword Thrower | **Knivkast** | Take turns throwing into a spinning log; hit a knife already in the log and you lose | 1B |
| 9 | Krabi Volley | **Krabbevolley** | Crabs play beach volleyball; one button jumps, the crab walks on its own | 1B |
| 10 | Drone Battle | **Dronekamp** | Drones spin all the time; hold to thrust and auto-fire; 3 hits loses | 1B |
| 11 | Money Grabber | **Myntregn** | Collect falling coins, dodge the falling anvils | 2B |
| 12 | Explosive Festival | **Fyrverkeri** | Hot potato: pass the lit firework before the fuse runs out | 1B |
| 13 | Snakes | **Ormekamp** | Light-cycle snakes; turn left or right; whoever hits a trail first loses | 2B |
| 14 | Basketball | **Kurvkast** | One button: jump at the right moment and throw at the top of the arc; most baskets in 30 s | 1B |
| 15 | Penalty Kicks | **Straffespark** | Take turns as shooter (aim swings back and forth) and keeper (dive timing) | 1B |
| 16 | Pinball | **Duell-flipper** | Shared table; each player has a flipper pair at their own end | 1B |
| 17 | Unfair Fishing | **Fiskefeide** | Fishing race; reel in fish, or hook the other line to steal | 1B |
| 18 | Starcatcher | **Stjernefangst** | Swing on a rope and let go to catch stars | 1B |
| 19 | Racing Cars | **Bilrace** | Top-down: hold to turn, release to drive straight; 3 laps | 1B |
| 20 | Bowling | **Bowling** | Aim swings, power meter, take turns; 5 frames | 1B |
| 21 | Ping Pong | **Bordtennis** | Drag your paddle; spin from paddle speed | DR |
| 22 | Air Hockey | **Lufthockey** | Drag your mallet; first to 5 | DR |
| 23 | Ship Battle / multi-ball Pong | **Kanonbåter** | Pong with several cannonballs at once | DR |
| 24 | Garden Thief | **Grønnsakstyven** | One player steals carrots, the other is the guard dog; swap roles each round | 2B |
| 25 | Traffic Jam | **Kø-kaos** | Get your chickens across a busy road; most crossings wins | 1B |
| 26 | Mini Golf | **Minigolf** | Take turns; drag back and release; 6 holes | DR |
| 27 | Archery Master | **Bueskyting** | Wind, swinging aim, hold for power; 5 arrows | 1B |
| 28 | Robot Arena | **Robotring** | Robots with saws on arms; spin and dash; knock off parts | 1B |
| 29 | Piranha Rush | **Pirajaflukt** | Mash to swim across the river; piranhas pounce if you stop | 1B |
| 30 | Rat Race | **Muserace** | Button-mash race with obstacles that need timed jumps | 1B |
| 31 | Disco Battle Dances | **Diskoduell** | Rhythm game: arrows fall, hit on the beat; synth beat made in code | 2B |
| 32 | Frogs Fight | **Froskeslaget** | Frogs shoot their tongues at flies; steal the other frog's fly | 1B |
| 33 | Tank Battle (from comments) | **Tanksduell** | Maze tanks; bullets bounce off walls | 2B |

---

## 2. Tech choices

Follow the style of the rest of the repo: plain HTML/CSS/JS, **no build step**, deployed by
GitHub Pages as it is today.

- **Vanilla JS ES modules** (`<script type="module">`). No framework, no bundler, no npm.
- **One `<canvas>`** per game screen, drawn with the 2D Canvas API. Menus and overlays in HTML/CSS.
- **Web Audio API** for all sound (synthesized, see §6).
- **`localStorage`** for scores and settings (see §7).
- **Pointer Events** with `pointerId` tracking, so two players can touch at the same time.
- Local dev: `python3 -m http.server` in the repo root. ES modules don't load from `file://`.
- Optional later: `manifest.webmanifest` + a service worker for offline/"install as app".
  Still static.

## 3. Folder layout

```
spill/
  PLAN.md
  index.html            # app shell: menu, game grid, settings, scoreboard
  css/style.css
  js/
    main.js             # router: menu ↔ game ↔ results
    core/
      loop.js           # fixed-timestep loop (60 Hz update, rAF draw), pause/resume
      input.js          # per-player abstract buttons/pointers (touch + keyboard + gamepad)
      layout.js         # split-screen zones, rotation for player 2, letterboxing
      audio.js          # sfx synth + tiny music sequencer, mute/volume
      storage.js        # versioned localStorage wrapper
      doodle.js         # drawing helpers for the house art style
      physics.js        # circles/AABB, bounce, simple vector math
      rng.js            # seeded RNG (fair, same spawns for both players)
      match.js          # rounds, "first to N", countdown, results flow
      ui.js             # how-to-play card, 3-2-1, round banners, confetti
    games/
      index.js          # registry: list of all games + metadata
      sumo.js
      airhockey.js
      ...               # one file per game
  assets/
    icons/              # optional hand-made SVG thumbnails (or draw them in code)
```

## 4. Core engine

### Game module contract
Every game is one file that exports a plain object. Adding a game = adding a file
and a line in `games/index.js`.

```js
export default {
  id: 'sumo',
  name: 'Bollebryting',
  controls: '1B',            // 1B | 2B | DR | TB
  orientation: 'any',        // 'portrait' | 'landscape' | 'any'
  roundsToWin: 3,
  howTo: { p: 'Trykk for å stange!' },
  thumbnail(ctx, w, h) {},   // draws the menu card
  create(api) {              // api: { ctx, w, h, input, sfx, rng, roundOver(winner) }
    return { update(dt) {}, draw(ctx) {}, destroy() {} };
  },
};
```

`match.js` owns the flow: how-to card → 3-2-1 → round → `roundOver(1|2|'draw')` →
round banner → … → match result → save to storage → *Rematch / Another game / Menu*.

### Input (`input.js`)
Games never read raw events. They ask `input.p1.pressed`, `input.p1.held`,
`input.p1.left/right`, `input.p1.pointer` and so on.

| | Player 1 | Player 2 |
|---|---|---|
| **Touch** | bottom half (or left half in landscape) | top half (or right), UI rotated 180° |
| **Keyboard 1B** | `Space` / `A` | `Enter` / `L` |
| **Keyboard 2B** | `A` / `D` | `←` / `→` |
| **Keyboard DR** | `WASD` moves a cursor | arrows move a cursor |
| **Gamepad** (nice-to-have) | pad 0 | pad 1 |

Touch zones show big, soft "press here" buttons for 1B/2B games, so players don't have
to guess. Multi-touch is the most important thing to test: both players must be able to
press at the exact same time.

### Layout (`layout.js`)
- Each game uses a fixed logical size (e.g. 720×1280 portrait), scaled to fit with letterboxing.
- Phone flat on the table: P1 at the bottom, P2 at the top. Text for P2 is drawn rotated 180°.
- Desktop/landscape: games can use left/right instead (`orientation`).
- Top bar on every screen: ⏸ pause, 🔊 sound, ⛶ fullscreen. Same as the other games in this
  repo (see the latest commit "Fullskjerm og lydkontroller på toppen").
- Block pinch-zoom, double-tap zoom, pull-to-refresh and text selection during play.

## 5. Art direction: "doodles on a kitchen table"

Whimsical and simple, deliberately **unlike** the original app's flat vector look:

- **Background:** warm squared notebook paper (`#fbf6ea` with faint blue lines), drawn in code.
- **Lines:** thick, slightly wobbly ink outlines (`doodle.js` draws shapes with seeded jitter;
  the jitter re-rolls ~8 times a second for a hand-drawn "boiling line" feel; this can be turned
  off with *reduced motion*).
- **Fill:** flat pastel crayon colors with a light hatch texture. No gradients, no realism.
- **Characters:** everything is a round blob with **googly eyes** (pupils follow the ball or
  the opponent). Squash and stretch on jumps and hits.
- **Player colors:** P1 = **mango** (`#ffb238`), P2 = **grape** (`#8e6cff`). Each player also has
  a shape mark (P1 ● dots pattern, P2 ▲ stripes pattern), so colorblind players can tell them apart.
- **Font:** one rounded, free, self-hosted font (e.g. *Baloo 2* or *Fredoka*, OFL license),
  or the system rounded font as a fallback.
- **Juice:** screen shake (small), confetti on round win, "POW!" stickers on hits.
- **Menu:** game cards look like stickers on the paper, slightly rotated, drawn by each game's `thumbnail()`.

Most art is drawn in code. That keeps the site tiny, matches the "basic" brief, and means no
external image assets to license.

## 6. Sound (`audio.js`)

All sound is made at runtime with Web Audio. No audio files, so there is nothing to license.

- **SFX synth:** a small parameter-based generator (in the spirit of sfxr): oscillator type,
  pitch slide, envelope, noise, vibrato. A preset library shared by all games:
  `blip, select, jump, boing, hit, bonk, coin, splash, whoosh, explode, buzz, tick, countdown, win, lose, draw`.
  Games can play a preset with small random pitch variation so repeats don't sound robotic.
- **Music:** a tiny step sequencer (2–3 channels: bass, lead, noise drums) with 3–4 short
  looping tunes in our own style: menu, calm, frantic, victory jingle. *Diskoduell* uses the
  sequencer clock for its beat timing.
- **Rules:** start the `AudioContext` on the first tap (iOS/Safari demand it); separate
  toggles for SFX and music; master volume; mute while paused and when the tab is hidden.

## 7. Scores & storage (`storage.js`)

One versioned key, read and written through a wrapper that tolerates `localStorage` being
unavailable (private mode, full quota) and falls back to memory.

```js
// localStorage["spill.v1"]
{
  version: 1,
  players: { p1: { name: "Spiller 1", color: "mango" }, p2: { name: "Spiller 2", color: "grape" } },
  games: {
    sumo: { plays: 12, p1Wins: 7, p2Wins: 5, draws: 0, lastPlayed: "2026-12-16T18:03:00Z",
            records: { fastestWinMs: 8200 } },   // optional, per game
  },
  totals: { p1: 41, p2: 37, draws: 3 },
  history: [ /* last 50 matches: { game, winner, score: [3,1], at } */ ],
  settings: { sfx: true, music: true, volume: 0.8, reducedMotion: false },
}
```

- Scores belong to the two **seats** (P1/P2). Names are editable on the menu.
  An optional "swap seats" button flips the names when people switch sides.
- **Scoreboard screen:** head-to-head total, per-game win bars, recent matches, "most played".
- **Reset** (with a confirm dialog) and **export/import as a JSON file** for backup.
  This is still local only, no server.
- Migrations: `storage.js` upgrades old versions on load (`v1 → v2 …`).

## 8. App flow & screens

1. **Menu:** sticker grid of games, filter by control type, "🎲 random game" button, player names.
2. **Tournament mode:** pick 3/5/7 random games; the match winner earns a point;
   a running scoreboard between games.
3. **How-to card:** one sentence plus a picture of where each player presses. Both players tap
   "Klar!" (ready), then a countdown starts.
4. **Game → round banners → result** with confetti and rematch.
5. **Settings:** sound, music, volume, reduced motion, reset scores.

UI language is **Norwegian**, like the rest of the site. Strings go in one `strings.js`, so
English can be added later.

## 9. Milestones

**M0 – Skeleton (engine first).**
`index.html`, router, loop, input (touch + keyboard), layout/rotation, audio presets,
storage, match flow, doodle helpers, menu with placeholder cards. One "test game"
(a two-button race) to prove multi-touch, rounds and saving scores.

**M1 – Starter pack (6 games, one or more per control type).**
Bollebryting (Sumo), Lufthockey (Air Hockey), Ormekamp (Snakes), Siste kake (reflex),
Kryss & Bolle (Tic-Tac-Toe), Bordtennis (Ping Pong).
→ Publish. Play-test on a real phone and a laptop.

**M2 – Scoreboard + polish.** Scoreboard screen, tournament mode, music, confetti/juice,
settings, export/import. Link from the site's root `index.html`.

**M3 – Pack 2 (8 games):** Tanksduell, Krabbevolley, Straffespark, Muldvarpjakt, Knivkast,
Bilrace, Kanonbåter, Myntregn.

**M4 – Pack 3 (8 games):** Slottskrig, Dronekamp, Fyrverkeri, Kurvkast, Bowling, Minigolf,
Bueskyting, Damspill.

**M5 – Pack 4 (rest):** Duell-flipper, Fiskefeide, Stjernefangst, Stjernekast,
Grønnsakstyven, Kø-kaos, Robotring, Pirajaflukt, Muserace, Diskoduell, Froskeslaget.

**M6 – Free slots:** the ~10 games not identified from the video chapters, or our own ideas
(e.g. tug-of-war, memory, Connect Four, rock-paper-scissors reflex, balloon pump).
Optional: PWA/offline.

A typical 1B/2B game is ~150–300 lines on top of the core. Board games and physics-heavy
ones (pinball, mini golf, checkers) are the largest.

## 10. Quality checklist (per game)

- [ ] Both players can play **at the same time** on one touchscreen (multi-touch) and on one keyboard
- [ ] P2's text and HUD are readable from the opposite side of the table
- [ ] Fair: same spawns for both (seeded RNG), no side advantage, rounds alternate who starts
- [ ] Round clearly ends; a draw is handled
- [ ] At least 3 distinct sounds; respects the mute and volume settings
- [ ] Result is saved to `localStorage` and shown on the scoreboard
- [ ] Pause/resume works; leaving mid-game doesn't save a result
- [ ] Runs at 60 fps on a mid-range phone; no zoom/scroll glitches on iOS Safari and Android Chrome
- [ ] Original name, art and sound: nothing copied from the source app
- [ ] `?game=<id>` URL opens the game directly (for dev/testing); `?debug` shows hitboxes/FPS

## 11. Open questions

1. UI language: Norwegian only (assumed), or Norwegian + English?
2. Should the site be linked from the main `aleksag.github.io` index right away, or after M1?
3. Fill the ~10 unidentified slots with the remaining games from the original app, or with
   our own ideas?
