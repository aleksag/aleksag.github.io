/** Whether the player is using fingers right now. Follows the last thing used, so a tablet with a mouse works either way. */
export const device = { touch: matchMedia('(pointer: coarse)').matches, onChange: [] as (() => void)[] };
export function setTouch(v: boolean) { if (device.touch === v) return; device.touch = v; apply(); device.onChange.forEach((f) => f()); }
const apply = () => document.documentElement.classList.toggle('touch', device.touch);
apply();
