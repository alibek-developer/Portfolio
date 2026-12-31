/**
 * The "Vitrina" story: a dark shop lights up and lets the customer in.
 * Story time `t` rests on whole numbers: 0 cover, 1 passed by, 2 noticed, 3 convinced, 4 inside,
 * then one stop per project, then services, then contact. World: street is z > 0, shop is z < 0.
 */
export const FIRST = 5;
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const between = (t: number, a: number, b: number) => {
  const k = clamp((t - a) / (b - a));
  return k * k * (3 - 2 * k);
};

export const lastStop = (projects: number) => FIRST + projects + 1;
/** The shop is as long as the work it shows. */
export const depth = (projects: number) => 9 + projects * 4.2;

export type Panel = { x: number; z: number; turn: number };
export const panelAt = (i: number): Panel => ({ x: i % 2 ? 3.3 : -3.3, z: -5.4 - i * 4.2, turn: i % 2 ? -0.72 : 0.72 });

type V3 = [number, number, number];
export type Shot = { eye: V3; look: V3; /** how far the scene moves aside for the text */ aside: number };

export function shots(projects: number, narrow: boolean): { t: number; shot: Shot }[] {
  const back = narrow ? 1.45 : 1;
  const end = -depth(projects);
  const hold = (t: number, a: Shot, b: Shot = a) => [{ t: t - 0.16, shot: a }, { t: t + 0.3, shot: b }];
  const s = (eye: V3, look: V3, aside = 0.6): Shot => ({ eye, look, aside });
  return [
    { t: 0, shot: s([-3.4, 1.5, 14.5 * back], [0, 2.9, 0]) },
    ...hold(1, s([3.6, 1.55, 11.5 * back], [0.4, 2.3, 0]), s([2.4, 1.55, 11 * back], [0.3, 2.3, 0])),
    ...hold(2, s([-0.6, 1.6, 10.4 * back], [0, 2.7, 0]), s([-1, 1.6, 9.8 * back], [0, 2.6, 0])),
    ...hold(3, s([-1.6, 1.6, 6.6 * back], [-2.4, 1.9, -1.5]), s([-1.2, 1.6, 6 * back], [-2, 1.9, -1.5])),
    { t: 3.66, shot: s([0, 1.62, 3.6], [0, 1.75, -6], 0) },
    ...hold(4, s([0, 1.65, -0.5], [0, 1.75, -9], 0.35), s([0, 1.65, -1.4], [0, 1.75, -10], 0.35)),
    ...Array.from({ length: projects }, (_, i) => {
      const p = panelAt(i);
      const at = (d: number): Shot => s([p.x + Math.sin(p.turn) * d, 1.72, p.z + Math.cos(p.turn) * d], [p.x, 1.82, p.z], 1);
      const d = narrow ? 6.5 : 5.2;
      return hold(FIRST + i, at(d), at(d * 0.95));
    }).flat(),
    ...hold(FIRST + projects, s([0, 1.7, end + 9.8], [0, 1.9, end], 1), s([0, 1.7, end + 9.3], [0, 1.9, end], 1)),
    { t: lastStop(projects) - 0.12, shot: s([0, 1.7, end + 7.8], [0, 2, end], 1.1) },
    { t: lastStop(projects), shot: s([0, 1.7, end + 7.6], [0, 2, end], 1.1) },
  ];
}

export function shotAt(list: ReturnType<typeof shots>, t: number): Shot {
  const i = clamp(list.findLastIndex((k) => k.t <= t), 0, list.length - 2);
  const a = list[i];
  const b = list[i + 1];
  const k = between(t, a.t, b.t);
  const v = (p: V3, q: V3): V3 => [mix(p[0], q[0], k), mix(p[1], q[1], k), mix(p[2], q[2], k)];
  return { eye: v(a.shot.eye, b.shot.eye), look: v(a.shot.look, b.shot.look), aside: mix(a.shot.aside, b.shot.aside, k) };
}

/** What is switched on at time t, all 0..1. */
export function lights(t: number, projects: number) {
  const f = FIRST + projects;
  return {
    sign: between(t, 1.5, 1.86),
    windows: between(t, 2.45, 2.85),
    open: between(t, 3.05, 3.25),
    ceiling: (row: number) => between(t, 3.15 + row * 0.07, 3.35 + row * 0.07),
    panel: (i: number) => between(t, FIRST + i - 0.55, FIRST + i - 0.12) * (1 - 0.45 * between(t, FIRST + i + 0.4, FIRST + i + 0.8)),
    niche: between(t, f - 0.5, f),
  };
}
