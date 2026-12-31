import type { Expedition } from '../game/Expedition';

const k = (s: string) => `<kbd>${s}</kbd>`;
const STEPS: { html: string; done: (e: Expedition) => boolean; at?: number }[] = [
  { html: `Walk right with ${k('D')} or ${k('→')}`, done: (e) => e.tutorial.moved > 2.2 },
  { html: `Hold ${k('Space')} while you walk to sweep the detector`, done: (e) => e.tutorial.swept > 1.8 },
  { html: 'Keep sweeping. The beeps speed up as you get closer to metal', done: (e) => e.tutorial.heard },
  { html: 'Stop where the beeps are fastest. <b>Hold the left mouse button</b> on the ground to dig', done: (e) => e.tutorial.dug >= 4 },
  { html: 'Keep digging. If a metre down is empty, sweep again and adjust', done: (e) => !!e.nearest || e.tutorial.collected > 0 },
  { html: `Press ${k('E')} to pick it up`, done: (e) => e.tutorial.collected > 0 },
  { html: `You have until sunset. ${k('F')} plants a flag, ${k('Tab')} opens your backpack`, done: (e) => e.tutorial.collected > 1 },
  { html: `To finish, press ${k('E')} at the truck, or ${k('Esc')} to drive home from anywhere`, done: (e) => e.tutorial.collected > 3 },
];

/** First-expedition coach. Each step completes when the player actually does the thing. */
export class Tutorial {
  readonly root = document.createElement('div');
  private i = -1; private ex: Expedition | null = null; private wait = 0;
  constructor(private onStep: () => void) { this.root.className = 'coach'; this.root.hidden = true; }
  start(ex: Expedition) { this.ex = ex; this.i = 0; this.wait = 0; this.show(); }
  stop() { this.ex = null; this.root.hidden = true; }
  private show() { const s = STEPS[this.i]; this.root.hidden = !s; if (s) { this.root.innerHTML = `<span>${this.i + 1} of ${STEPS.length}</span><p>${s.html}</p>`; this.root.classList.remove('pop'); void this.root.offsetWidth; this.root.classList.add('pop'); } }
  update(dt: number) {
    if (!this.ex || this.i >= STEPS.length) return;
    if (this.wait > 0) { this.wait -= dt; if (this.wait <= 0) { this.i++; this.root.classList.remove('done'); this.show(); if (!STEPS[this.i]) this.stop(); } return; }
    if (STEPS[this.i].done(this.ex)) { this.wait = 0.55; this.root.classList.add('done'); this.onStep(); }
  }
}
