# Buried Fortune

A 2.5D treasure-hunting and business game for the browser. Sweep a metal detector, dig where it sings, sell what you find, buy better gear, and work up from a public park to a lost goldfield.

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
| Tab, wheel, Esc | Backpack, zoom, pause |

## Architecture

```
src/
  core/       types, seeded RNG, input, save games, formatting
  data/       equipment, treasures, locations, balance (tune the game here)
  systems/    pure simulation: detection, excavation, treasure generation, economy, player
  world/      TerrainData (simulation) + TerrainMesh, Scenery, World (rendering)
  rendering/  engine, tilt-shift post effects, surface textures, camera, particles, model builders
  audio/      music and mixing in AudioEngine.ts, every sound effect in Foley.ts; music is `Dust and Gold.m4a` in the project root
  game/       Game (state machine), Expedition, Town
  ui/         HUD, tutorial, panels, one file per group of town screens, style.css
tests/        unit tests and a headless bot that plays every location
```

- **State.** `Profile` is the only thing saved. It is plain data and changes through functions in `systems/Economy.ts`. An `Expedition` holds everything temporary and is thrown away afterwards. A trip in progress is not saved.
- **Terrain.** Soil is stored as columns 0.1 m wide with a smooth surface height, extruded into a 2.4 m deep band and drawn in 8 m chunks. A shader colours strata by depth, so digging only rewrites a few vertices. Walls steeper than the soil allows slide in, which is why sand behaves differently. *Tradeoff:* no tunnels or overhangs. Those would need a 2D density grid behind the same `TerrainData` interface.
- **Detection.** `response()` combines sideways distance, depth, size, conductivity and mineralisation. `sense()` picks the strongest target and adds the detector's own noise, position error, target-ID error and false signals.
- **Treasure.** Each site rolls hidden hot spots, then rarity, then an item weighted by the site's history. The seed makes it reproducible. A find has no mesh until soil is cleared from it, so nothing can be spotted early.
- **Look.** A long-lens perspective camera, a raking sun with a 4096 shadow map, and light from the sky of each site. `PostFX.ts` adds ambient occlusion, a tilted plane of focus lying on the cut face, bloom and tone mapping. `Surfaces.ts` bakes the soil, stone, wood and brick detail on start-up, so there are no image files.
- **Interface.** Rye for headings, Rokkitt for text and numbers, white plates, black text, and red for the main action. Colours are variables at the top of `style.css`. Keep on-screen text short and factual.
- **Performance.** Instanced plants and grass, pooled particles, one shadow-casting light, merged models. It aims for 60 FPS: below that, resolution drops in small steps, then the heavier effects switch off.
- **Sound.** Effects are modelled on the real thing: noise grains for soil, ringing modes for metal, stone and wood, plucked strings in A major (the key of the music) for finds. Loudness is the first argument of `out()` in each method.

## Extending it

- New item, tool or site: add an entry in `src/data`. A new item shape goes in `rendering/models/treasures.ts`.
- New town building: add a model in `buildings.ts` (windows, doors, roofs and crates come from `details.ts`), an entry in `TOWN_BUILDINGS` and a panel in `ui/screens`.
- `npx vitest run tests/balance.test.ts --reporter=verbose --silent=false` prints the income table for every stage.
