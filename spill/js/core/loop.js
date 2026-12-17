// Fixed-timestep loop: update at 60 Hz, draw once per animation frame.
export function createLoop(update, draw) {
  const STEP = 1 / 60;
  let raf = 0, last = 0, acc = 0, on = false;
  function frame(t) {
    if (!on) return;
    raf = requestAnimationFrame(frame);
    let dt = (t - last) / 1000;
    last = t;
    if (dt > 0.25) dt = 0.25;
    acc += dt;
    while (acc >= STEP) { update(STEP); acc -= STEP; }
    draw();
  }
  return {
    start() { if (on) return; on = true; last = performance.now(); acc = 0; raf = requestAnimationFrame(frame); },
    stop() { on = false; cancelAnimationFrame(raf); },
    get running() { return on; },
  };
}
