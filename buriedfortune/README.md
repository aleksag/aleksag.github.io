# Buried Fortune

A 2.5D treasure-hunting and business game for the browser. Sweep a metal detector, dig where it sings, sell what you find, buy better gear, and work up from a public park to a lost goldfield. Buy the claim on Amber Creek and you can also spend a day panning for gold. After a couple of trips the newspaper mentions some missing gold, and a trail of clues begins.

```bash
npm install
npm run dev      # play at the printed address
npm test         # simulation, economy and balance tests
npm run build    # typecheck and production build into index.html and assets/, which GitHub Pages serves
```

## Controls

| Key | Action |
| --- | --- |
| A / D or arrows | Walk |
| Space (hold) | Sweep the detector |
| Left mouse (hold) | Dig; out-of-reach spots make you walk there |
| E | Pick up a find, or drive home at the truck |
| 1 / 2 / 3 | Detector / digging tool / careful trowel |
| Q | Mute iron (from the Fieldmate up) |
| F | Plant a flag |
| R | Look at a landmark, then count paces from it |
| N | Notebook, once the story has begun |
| Tab, wheel, Esc | Backpack, zoom, pause |

### On the river

| Input | Action |
| --- | --- |
| A / D, or click in the river | Wade |
| E | Fill the pan, empty it, pick out all the gold, or drive home at the truck |
| Mouse in circles (or W, D, S, A in a ring) | Swirl: breaks up clay |
| Mouse side to side (or A and D in turn) | Shake: sinks the gold |
| Left mouse or Space (hold) | Tip the pan; pull the mouse down to tip further |
| Mouse away and back while tipped (or W and S in turn) | Push: washes the top layer off |
| Right mouse or F (hold) | Lean the pan back; rock it to fan the sand off the gold |
| Click the pan, or T | Tap the rim: settles gold. A click on a big stone lifts it out |
| Point at the gold | Pick it up |

### On a phone or tablet

The same game with buttons on screen. They appear as soon as a finger touches the screen and go away when a mouse moves.

| Touch | Action |
| --- | --- |
| Arrows | Walk or wade |
| Sweep (hold) | Sweep the detector; works while the other thumb walks |
| Hold a finger on the ground | Dig there |
| Tap the label over the player | Pick up, fill the pan, read a landmark or drive home |
| Finger on the pan | Move the pan: circles swirl, side to side shakes, up and down pushes |
| Lever | Down tips the pan, up leans it back, and it levels itself when let go |
| Tap the pan | Tap the rim, lift out a stone or pick up gold |
| Pinch | Zoom |

`ui/Touch.ts` turns any element with `data-key` into a held key, `core/Input.ts` follows the fingers on the scene, and `core/device.ts` says which of the two the player is using. The layouts for upright and sideways phones are at the end of `ui/style.css`.

## Architecture

```
src/
  core/       types, seeded RNG, input, save games, formatting
  data/       equipment, treasures, locations, balance (tune the game here)
  systems/    pure simulation: detection, excavation, treasure generation, panning, economy, player
  world/      TerrainData (simulation) + TerrainMesh, Scenery, World (rendering)
  rendering/  engine, tilt-shift post effects, surface textures, camera, particles, model builders
  audio/      music and mixing in AudioEngine.ts, every sound effect in Foley.ts; music is `Dust and Gold.m4a` in the project root
  game/       Game (state machine), Expedition (detector trips), PanningTrip (river trips), Town
  ui/         HUD, tutorial, panels, one file per group of town screens, style.css
tests/        unit tests and a headless bot that plays every location
```

- **State.** `Profile` is the only thing saved. It is plain data and changes through functions in `systems/Economy.ts`. An `Expedition` holds everything temporary and is thrown away afterwards. A trip in progress is not saved.
- **Terrain.** Soil is stored as columns 0.1 m wide with a smooth surface height, extruded into a 2.4 m deep band and drawn in 8 m chunks. A shader colours strata by depth, so digging only rewrites a few vertices. Walls steeper than the soil allows slide in, which is why sand behaves differently. *Tradeoff:* no tunnels or overhangs. Those would need a 2D density grid behind the same `TerrainData` interface.
- **Detection.** `response()` combines sideways distance, depth, size, conductivity and mineralisation. `sense()` picks the strongest target and adds the detector's own noise, position error, target-ID error and false signals.
- **Treasure.** Each site rolls hidden hot spots, then rarity, then an item weighted by the site's history. The seed makes it reproducible. A find has no mesh until soil is cleared from it, so nothing can be spotted early.
- **Panning.** `systems/Panning.ts` holds the rules. A claim is cut into cells, each with three pans of gravel that get richer towards bedrock. Gold gathers downstream of boulders, and black sand marks it, though some boulders shelter nothing. A `PanLoad` simulates the pebbles and gold as single grains, each with a real density and width. From those come how fast it falls through water (Ferguson and Church) and how much current it takes to move it (the Shields criterion). Pale and black sand are layers of changing depth on a 25 by 25 grid: water strips them from the top in thin sheets, carries some as a cloud and drops it where it slows, and they slump when they stand too steep. The water is a shallow-water simulation on a 17 by 17 grid: it sloshes, drains over the lip, and comes back in when the lip is pushed under the river. Shaking loosens a soaked bed so dense grains sink; running water strips the open layer, lightest first, and fast water churns gold back up. Nothing decides that gold is lost except a grain crossing the lip. `PanView` draws that state and holds no rules; its loose sand grains only follow the simulated sand. Dust is sold by weight at the day's gold price. Prices, pans and tuning are in `data/panning.ts` (run the panning tests after changing them); the claim is in `SITES`, not in `LOCATIONS`, which holds only detector sites.
- **Story.** Everything about the missing gold is written in `data/story.ts`: landmarks, hiding places, clues, hints and the hidden site. `systems/Story.ts` decides what is buried when, and `game/Trail.ts` handles landmarks and lamps during a trip. Landmarks and hiding places have fixed positions, unlike normal finds. Story items live in `profile.story.found`, never in the stash, and the shops refuse them. Items marked `silent` cannot be heard by a detector. `tests/story.test.ts` solves each puzzle from its text and checks the answer against where the item lies, so change them together.
- **Look.** A long-lens perspective camera, a raking sun with a 4096 shadow map, and light from the sky of each site. `PostFX.ts` adds ambient occlusion, a tilted plane of focus lying on the cut face, bloom and tone mapping. `Surfaces.ts` bakes the soil, stone, wood and brick detail on start-up, so there are no image files.
- **Interface.** Rye for headings, Rokkitt for text and numbers, white plates, black text, and red for the main action. Colours are variables at the top of `style.css`. Keep on-screen text short and factual.
- **Performance.** Instanced plants and grass, pooled particles, one shadow-casting light, merged models. It aims for 60 FPS: below that, resolution drops in small steps, then the heavier effects switch off.
- **Sound.** Effects are modelled on the real thing: noise grains for soil, ringing modes for metal, stone and wood, plucked strings in A major (the key of the music) for finds. Loudness is the first argument of `out()` in each method.

## Extending it

- New item, tool or site: add an entry in `src/data`. A new item shape goes in `rendering/models/treasures.ts`.
- New town building: add a model in `buildings.ts` (windows, doors, roofs and crates come from `details.ts`), an entry in `TOWN_BUILDINGS` and a panel in `ui/screens`.
- `npx vitest run tests/balance.test.ts --reporter=verbose --silent=false` prints the income table for every stage. `tests/panning.technique.test.ts` checks how much gold each way of handling the pan keeps, `tests/panning.moves.test.ts` checks that each movement is recognised and does its own job, `tests/panning.test.ts` checks the physics, and `tests/panning.income.test.ts` and `tests/panning.gear.test.ts` compare whole days on the river.
