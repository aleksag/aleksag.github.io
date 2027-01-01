import { device } from '../core/device';
import type { Expedition } from '../game/Expedition';
import type { PanningTrip } from '../game/PanningTrip';

const k = (s: string) => `<kbd>${s}</kbd>`;
const b = (s: string) => `<b>${s}</b>`;
export interface Step<T> { html: string; /** The same step for fingers, where it differs. */ touch?: string; done: (e: T) => boolean }
export const DIGGING_STEPS: Step<Expedition>[] = [
  { html: `Walk right with ${k('D')} or ${k('→')}`, touch: 'Hold the right arrow to walk', done: (e) => e.tutorial.moved > 2.2 },
  { html: `Hold ${k('Space')} while you walk to sweep the detector`, touch: `Hold ${b('Sweep')} while you walk to sweep the detector`, done: (e) => e.tutorial.swept > 1.8 },
  { html: 'Keep sweeping. The beeps speed up as you get closer to metal', done: (e) => e.tutorial.heard },
  { html: 'Stop where the beeps are fastest. <b>Hold the left mouse button</b> on the ground to dig', touch: `Stop where the beeps are fastest. ${b('Touch and hold the ground')} to dig`, done: (e) => e.tutorial.dug >= 4 },
  { html: 'Keep digging. If a metre down is empty, sweep again and adjust', done: (e) => !!e.nearest || e.tutorial.collected > 0 },
  { html: `Press ${k('E')} to pick it up`, touch: `Tap ${b('Pick up')}`, done: (e) => e.tutorial.collected > 0 },
  { html: `You have until sunset. ${k('F')} plants a flag, ${k('Tab')} opens your backpack`, touch: `You have until sunset. ${b('Flag')} marks a spot, ${b('Backpack')} shows your finds`, done: (e) => e.tutorial.collected > 1 },
  { html: `To finish, press ${k('E')} at the truck, or ${k('Esc')} to drive home from anywhere`, touch: `To finish, tap ${b('Drive home')} at the truck, or pause to drive home from anywhere`, done: (e) => e.tutorial.collected > 3 },
];
export const PANNING_STEPS: Step<PanningTrip>[] = [
  { html: `Wade in with ${k('D')}. Gold drops where boulders slow the river, just downstream of them`, touch: 'Wade in with the right arrow. Gold drops where boulders slow the river, just downstream of them', done: (t) => t.flags.scoops > 0 || t.river.rocks.some((r) => t.player.x - r.x > 0.8 && t.player.x - r.x < 4) },
  { html: `Press ${k('E')} to fill your pan with gravel`, touch: 'Tap the label over your head to fill your pan with gravel', done: (t) => t.flags.scoops > 0 },
  { html: '<b>Swirl.</b> Move the mouse in steady circles, about half as wide as the pan, until the clay lets go. Click big stones to lift them out', touch: `${b('Swirl.')} Put a finger on the pan and move it in steady circles until the clay lets go. Tap big stones to lift them out`, done: (t) => t.flags.swirled > 1.6 || t.flags.pans > 0 },
  { html: '<b>Shake.</b> Move the mouse from side to side. Short, quick strokes sink the gold under the sand. A click on the pan taps the rim and settles it further', touch: `${b('Shake.')} Move your finger from side to side. Short, quick strokes sink the gold. A tap on the pan settles it further`, done: (t) => t.flags.strokes > 1.2 || t.flags.pans > 0 },
  { html: '<b>Push.</b> Hold the left mouse button to tip the pan, and move gently away and back so the river takes the top layer', touch: `${b('Push.')} Hold the lever down to tip the pan, and with your other hand move the pan gently up and down the screen`, done: (t) => t.flags.tipped > 0.25 || t.flags.pans > 0 },
  { html: 'Let go and shake again before you reach the bottom layer. Gold that lies open washes out', done: (t) => t.flags.tipped > 0.6 || t.flags.pans > 0 },
  { html: '<b>Fan.</b> When little sand is left, hold the right mouse button to lean the pan back, and rock it. The sand spreads and the gold stays', touch: `${b('Fan.')} When little sand is left, push the lever up to lean the pan back, and rock it. The sand spreads and the gold stays`, done: (t) => t.flags.fanned > 1.2 || t.flags.pans > 0 },
  { html: `Hold still and point at the gold, or press ${k('E')} to pick out all that lies open`, touch: `Hold still and tap the gold, or tap ${b('Pick out gold')}`, done: (t) => t.flags.pans > 0 },
  { html: 'Each spot holds three pans, and the deepest is the richest. Black sand is a good sign', done: (t) => t.flags.pans > 2 },
];

/** First-trip coach. Each step completes when the player actually does the thing. */
export class Tutorial {
  readonly root = document.createElement('div');
  private i = -1; private steps: { html: string; touch?: string; done: () => boolean }[] = []; private wait = 0;
  constructor(private onStep: () => void) { this.root.className = 'coach'; this.root.hidden = true; device.onChange.push(() => { if (!this.root.hidden) this.show(); }); }
  start<T>(trip: T, steps: Step<T>[]) { this.steps = steps.map((s) => ({ html: s.html, touch: s.touch, done: () => s.done(trip) })); this.i = 0; this.wait = 0; this.root.classList.remove('done'); this.show(); }
  stop() { this.steps = []; this.root.hidden = true; }
  private show() { const s = this.steps[this.i]; this.root.hidden = !s; if (s) { this.root.innerHTML = `<span>${this.i + 1} of ${this.steps.length}</span><p>${(device.touch && s.touch) || s.html}</p>`; this.root.classList.remove('pop'); void this.root.offsetWidth; this.root.classList.add('pop'); } }
  update(dt: number) {
    if (!this.steps[this.i]) return;
    if (this.wait > 0) { this.wait -= dt; if (this.wait <= 0) { this.i++; this.root.classList.remove('done'); this.show(); if (!this.steps[this.i]) this.stop(); } return; }
    if (this.steps[this.i].done()) { this.wait = 0.55; this.root.classList.add('done'); this.onStep(); }
  }
}
