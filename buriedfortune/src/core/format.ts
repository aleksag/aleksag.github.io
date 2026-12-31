export const money = (n: number) => `${n < 0 ? '-' : ''}$${Math.abs(Math.round(n)).toLocaleString('en-US')}`;
export const compact = (n: number) => (Math.abs(n) >= 1e6 ? `$${(n / 1e6).toFixed(2)}M` : Math.abs(n) >= 1e5 ? `$${Math.round(n / 1e3)}k` : money(n));
export const clock = (s: number) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.floor(Math.max(0, s) % 60)).padStart(2, '0')}`;
export const conditionName = (c: number) => (c > 0.9 ? 'Pristine' : c > 0.72 ? 'Fine' : c > 0.52 ? 'Worn' : c > 0.33 ? 'Poor' : 'Battered');
export const range = ([a, b]: [number, number]) => (a === b ? money(a) : `${money(a)}–${money(b)}`);
