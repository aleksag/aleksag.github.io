import { setTouch } from './device';

/** Keyboard, mouse and touch state. Game code reads it; UI code never needs it. */
export class Input {
  readonly keys = new Set<string>();
  /** `tapped` stays set until the game reads it, so clicks shorter than a frame still count. */
  mouse = { x: 0, y: 0, down: false, /** The right button. */ back: false, tapped: false, inside: false, /** The pointer is a finger, which is only somewhere while it touches. */ finger: false };
  /** The tilt lever on a touch screen: -1 leaned back, 0 level, 1 fully tipped. */
  lever = 0;
  private fingers = new Map<number, { x: number; y: number }>(); private spread = 0;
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
    addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && (e.movementX || e.movementY)) setTouch(false); });
    this.listenToFingers(canvas);
    addEventListener('mousemove', (e) => { this.mouse.finger = false; this.mouse.x = e.clientX; this.mouse.y = e.clientY; this.mouse.inside = e.target === canvas; });
    canvas.addEventListener('mousedown', (e) => {
      if (!this.enabled) return; if (e.button === 2 || (e.button === 0 && e.ctrlKey)) { this.mouse.x = e.clientX; this.mouse.y = e.clientY; this.mouse.back = this.mouse.inside = true; return; } if (e.button !== 0) return;
      (document.activeElement as HTMLElement | null)?.blur?.();
      this.mouse.x = e.clientX; this.mouse.y = e.clientY; this.mouse.down = this.mouse.tapped = this.mouse.inside = true;
    });
    addEventListener('mouseup', (e) => { if (e.button === 2) this.mouse.back = false; else this.mouse.down = this.mouse.back = false; });
    canvas.addEventListener('wheel', (e) => { e.preventDefault(); this.onWheel(Math.sign(e.deltaY) * Math.min(0.12, Math.abs(e.deltaY) * 0.002)); }, { passive: false });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  }
  /** One finger on the scene points and presses. Two fingers pinch to zoom. */
  private listenToFingers(canvas: HTMLCanvasElement) {
    const m = this.mouse, F = this.fingers, apart = () => { const [a, b] = [...F.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
    canvas.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse') return; setTouch(true); if (!this.enabled) return;
      F.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (F.size === 1) { m.x = e.clientX; m.y = e.clientY; m.finger = m.down = m.tapped = m.inside = true; } else { m.down = m.tapped = m.inside = false; this.spread = F.size === 2 ? apart() : 0; }
    });
    addEventListener('pointermove', (e) => {
      const f = F.get(e.pointerId); if (!f) return; f.x = e.clientX; f.y = e.clientY;
      if (F.size === 1) { if (m.down) { m.x = f.x; m.y = f.y; } } else if (F.size === 2 && this.spread) { const d = apart(); this.onWheel(Math.max(-0.12, Math.min(0.12, this.spread / Math.max(20, d) - 1))); this.spread = d; }
    });
    const up = (e: PointerEvent) => { if (F.delete(e.pointerId)) { m.down = m.inside = false; this.spread = 0; } };
    addEventListener('pointerup', up); addEventListener('pointercancel', up);
    // Without this a tap is followed by a made-up mouse click in the same place.
    canvas.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
    addEventListener('gesturestart', (e) => e.preventDefault());
  }
  /** A button on screen standing in for a key. */
  press(code: string) { this.onKey(code); if (this.enabled) this.keys.add(code); }
  release(code: string) { this.keys.delete(code); }
  reset() { this.fingers.clear(); this.lever = 0; if (this.mouse.finger) this.mouse.inside = false; this.keys.clear(); this.mouse.down = this.mouse.back = this.mouse.tapped = false; }
  get axis() {
    const l = this.keys.has('KeyA') || this.keys.has('ArrowLeft'), r = this.keys.has('KeyD') || this.keys.has('ArrowRight');
    return (r ? 1 : 0) - (l ? 1 : 0);
  }
  get sweep() { return this.keys.has('Space'); }
}
