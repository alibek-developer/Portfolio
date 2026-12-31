/**
 * "Kalit": the visitor's business is behind a lock, and the key has to be cut for that lock.
 * Units: the blade runs from x = 0 (shoulder) to x = 10 (tip) and is 2 high. y points up.
 */
export const BLADE = 10;
export const FULL = 2;
/** Where the lock can turn: every yellow pin has to end exactly here. */
export const SHEAR = 3.1;
const REST = 0.5;

export type Cut = { x: number; h: number };
export const PINS = [2, 3.6, 5.2, 6.8, 8.4];
const row = (hs: number[]): Cut[] => hs.map((h, i) => ({ x: PINS[i], h }));
export const RIGHT = row([1.45, 0.75, 1.2, 0.6, 1.35]);
export const READY_MADE = row([1.05, 1.05, 1.05, 1.05, 1.05]);

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const between = (t: number, a: number, b: number) => {
  const k = clamp((t - a) / (b - a));
  return k * k * (3 - 2 * k);
};

/** Height of the blade's top edge at x. */
export function edge(x: number, cuts: Cut[]): number {
  let y = Math.min(FULL, REST + (BLADE - x) * 1.25);
  for (const c of cuts) y = Math.min(y, c.h + Math.max(0, Math.abs(x - c.x) - 0.2) * 1.25);
  return y;
}

/** The key as an SVG path. Left of `from` the blade is still uncut. */
export function keyPath(cuts: Cut[], from = 0): string {
  let d = "M-.55-.35H0V0H9.45L10 .5";
  for (let x = BLADE; x > 0.001; x -= 0.05) d += `L${x.toFixed(2)} ${(x >= from ? edge(x, cuts) : edge(x, [])).toFixed(3)}`;
  // shoulder, round head and its hole
  return `${d}L0 2V2.35H-.55A2.15 2.15 0 1 1-.55-.35ZM-2.95 1A.5 .5 0 1 0-3.95 1A.5 .5 0 1 0-2.95 1Z`;
}
export const edgePath = (cuts: Cut[]) => Array.from({ length: 201 }, (_, i) => `${i ? "L" : "M"}${(i / 20).toFixed(2)} ${edge(i / 20, cuts).toFixed(3)}`).join("");

export const pinLength = (i: number) => SHEAR - RIGHT[i].h;
/** Where pin i stands when a key has been pushed to `shift` (0 = fully in, negative = still outside). */
export function pinFoot(i: number, cuts: Cut[], shift: number): number {
  const x = PINS[i] - shift;
  return x > BLADE ? REST : Math.max(REST, edge(x, cuts));
}

/** Every name cuts its own key: one tooth per letter up to eight, later letters change the earlier teeth. */
export function cutsFor(name: string): Cut[] {
  const letters = Array.from(name.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")), sums: number[] = [];
  letters.forEach((c, i) => (sums[i % 8] = (sums[i % 8] ?? 0) * 3 + c.codePointAt(0)! + i));
  return sums.map((s, i) => ({ x: 1.35 + i * 1.03, h: 0.55 + (s % 6) * 0.21 }));
}
