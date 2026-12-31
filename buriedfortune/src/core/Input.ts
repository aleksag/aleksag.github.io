/** Keyboard and pointer state. Game code reads it; UI code never needs it. */
export class Input {
  readonly keys = new Set<string>();
  /** `tapped` stays set until the game reads it, so clicks shorter than a frame still count. */
  mouse = { x: 0, y: 0, down: false, tapped: false, inside: false };
  enabled = false;
  onKey: (code: string) => void = () => {};
  onWheel: (delta: number) => void = () => {};

  constructor(canvas: HTMLCanvasElement) {
    addEventListener('keydown', (e) => {
      if ((e.target as HTMLElement).matches?.('input, textarea, select')) return;
      const wasEnabled = this.enabled;
      if (!e.repeat) this.onKey(e.code);
      // Checked on both sides: the Tab that closes the backpack must not also move focus out of the page.
      if ((wasEnabled || this.enabled) && ['Space', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Tab'].includes(e.code)) e.preventDefault();
      if (this.enabled) this.keys.add(e.code);
    });
    addEventListener('keyup', (e) => {
      // A focused HUD button must not also be "clicked" by the detector key.
      if (this.enabled && e.code === 'Space') e.preventDefault();
      this.keys.delete(e.code);
    });
    addEventListener('blur', () => this.reset());
    addEventListener('mousemove', (e) => { this.mouse.x = e.clientX; this.mouse.y = e.clientY; this.mouse.inside = e.target === canvas; });
    canvas.addEventListener('mousedown', (e) => {
      if (e.button !== 0 || !this.enabled) return;
      (document.activeElement as HTMLElement | null)?.blur?.();
      this.mouse.x = e.clientX; this.mouse.y = e.clientY; this.mouse.down = this.mouse.tapped = this.mouse.inside = true;
    });
    addEventListener('mouseup', () => { this.mouse.down = false; });
    canvas.addEventListener('wheel', (e) => { e.preventDefault(); this.onWheel(Math.sign(e.deltaY) * Math.min(0.12, Math.abs(e.deltaY) * 0.002)); }, { passive: false });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  }
  reset() { this.keys.clear(); this.mouse.down = this.mouse.tapped = false; }
  get axis() {
    const l = this.keys.has('KeyA') || this.keys.has('ArrowLeft'), r = this.keys.has('KeyD') || this.keys.has('ArrowRight');
    return (r ? 1 : 0) - (l ? 1 : 0);
  }
  get sweep() { return this.keys.has('Space'); }
}
