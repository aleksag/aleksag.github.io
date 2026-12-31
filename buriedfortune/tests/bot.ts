/** Headless "average player" used to check that the economy is fair. */
import type { FoundItem, Profile } from '../src/core/types';
import { Rng } from '../src/core/rng';
import { BALANCE } from '../src/data/balance';
import { detectorById, diggerById } from '../src/data/equipment';
import { locationById } from '../src/data/locations';
import { sense } from '../src/systems/Detection';
import { capacity, has, slotsUsed } from '../src/systems/Economy';
import { COLLECT_EXPOSURE, digStroke, dropUndermined, exposure, strokeDuration } from '../src/systems/Excavation';
import { generateDeposit } from '../src/systems/TreasureGenerator';
import { TerrainData } from '../src/world/TerrainData';

export function runExpedition(p: Profile, locId: string, seed: number) {
  const loc = locationById(locId), det = detectorById(p.detector), tool = diggerById(p.digger);
  const terrain = new TerrainData(loc, seed);
  const dep = generateDeposit(loc, terrain, seed, p.day);
  terrain.populateObstacles(new Rng(seed + 7), (x, y, r) => dep.buried.some((b) => Math.hypot(b.x - x, b.y - y) < r + b.def.size));
  const rng = new Rng(seed + 99);
  let time = loc.duration + (has(p, 'batteries') ? BALANCE.lanternSeconds : 0), x = 8, clock = 0, stamina = 100, dry = 0, holes = 0;
  const found: FoundItem[] = [];
  const reach = (tool.maxDepth + 0.5);
  while (time > 0 && x < loc.width - 3) {
    const step = 0.1;
    x += step;
    const dt = step / (BALANCE.player.speed * BALANCE.player.detectSpeed * 0.62); // humans dither
    time -= dt; clock += dt; stamina = Math.min(100, stamina + dt * BALANCE.stamina.regen);
    const read = (at: number) => sense(at, terrain.heightAt(at), dep.buried, dep.hotRocks, { detector: det, mineralization: loc.mineralization, discriminate: det.canDiscriminate, mineralScanner: has(p, 'mineralScanner'), time: clock });
    const r = read(x);
    if (r.strength < 0.36 || r.flaggedFalse) continue;
    // Sweep around for the peak.
    let best = 0, bx = x;
    for (let o = -0.4; o < 2; o += 0.1) { const s = read(x + o).strength; clock += 0.09; time -= 0.09; if (s > best) { best = s; bx = x + o; } }
    holes++;
    let got = false, start = terrain.depthAt(bx);
    for (let k = 0; k < 90 && time > 0; k++) {
      const st = digStroke(terrain, dep.buried, bx + rng.range(-0.12, 0.12), tool, () => rng.next());
      for (let i = 0; i < 4; i++) terrain.settle(4);
      dropUndermined(terrain, dep.buried, 1);
      const cost = strokeDuration(tool, stamina);
      stamina = Math.max(0, stamina - tool.stamina * (has(p, 'gloves') ? 0.6 : 1)); time -= cost + 0.06; clock += cost;
      const hit = dep.buried.find((b) => !b.collected && Math.abs(b.x - bx) < 1.4 && exposure(terrain, b) > COLLECT_EXPOSURE);
      if (hit) {
        hit.collected = true; got = true; time -= 1.6;
        if (slotsUsed(found) + hit.def.slots > capacity(p)) { time -= (x * 2) / BALANCE.player.speed / 4; }
        found.push(hit.item);
        break;
      }
      if (st.depth - start > reach || (st.tooDeep && k > 25)) break;
    }
    if (!got) dry++;
    x = Math.max(x, bx) + 0.7;
  }
  return { found, dry, holes, timeLeft: time, x };
}
