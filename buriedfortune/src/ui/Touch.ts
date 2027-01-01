import type { Input } from '../core/Input';
import { clamp } from '../core/rng';
import { setTouch } from '../core/device';

/**
 * On-screen controls. Any element with `data-key` acts as that key for as long as it is held, and `data-lever` is the
 * tilt lever of the pan, which springs back when let go. Each finger is followed on its own, so both thumbs work at once.
 */
export function touchControls(root: HTMLElement, input: Input) {
  const held = new Map<number, { el: HTMLElement; key?: string }>();
  const pull = (el: HTMLElement, y: number) => { const r = el.getBoundingClientRect(); input.lever = clamp((y - r.top - r.height / 2) / (r.height / 2 - 22), -1, 1); el.style.setProperty('--pull', String(input.lever)); };
  root.addEventListener('pointerdown', (e) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>('[data-key], [data-lever]'); if (!el || e.button > 0) return;
    e.preventDefault(); if (e.pointerType !== 'mouse') setTouch(true);
    el.classList.add('held'); const key = el.dataset.key; held.set(e.pointerId, { el, key });
    if (key) input.press(key); else pull(el, e.clientY);
  });
  addEventListener('pointermove', (e) => { const h = held.get(e.pointerId); if (h && !h.key) pull(h.el, e.clientY); });
  const up = (e: PointerEvent) => {
    const h = held.get(e.pointerId); if (!h) return; held.delete(e.pointerId); h.el.classList.remove('held');
    if (h.key) input.release(h.key); else { input.lever = 0; h.el.style.setProperty('--pull', '0'); }
  };
  addEventListener('pointerup', up); addEventListener('pointercancel', up);
}
