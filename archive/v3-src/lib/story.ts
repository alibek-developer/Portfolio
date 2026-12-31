import { tiling, type Tile } from "@/lib/girih";

/**
 * The home page is one scene driven by story time `t`:
 * 0 cover, 1 first star, 2 tools, 3 HDP Academy, 4 the wall today, 5 to 6 the empty place.
 * World units are tile sides; the first star sits at the origin.
 */
const SQ3 = Math.sqrt(3);
export const PITCH = 3 + SQ3;
const ROW = (PITCH * SQ3) / 2;

export const EMPTY = { x: 1.5 * PITCH, y: -ROW };

export type StoryTile = Tile & { r: number; role: "first" | "tool" | "joint" | "empty" | "wall"; tool: number };

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const smooth = (v: number) => {
  const c = clamp(v);
  return c * c * (3 - 2 * c);
};
/** 0 before `a`, 1 after `b`, eased between. */
export const between = (t: number, a: number, b: number) => smooth((t - a) / (b - a));

export function storyTiles(): StoryTile[] {
  const cols = 9;
  const rows = 12;
  return tiling(2 * cols * PITCH, 2 * rows * ROW, 1)
    .map((tile) => {
      const x = tile.x - cols * PITCH;
      const y = tile.y - rows * ROW;
      const r = Math.hypot(x, y);
      let role: StoryTile["role"] = "wall";
      let tool = -1;
      if (r < 0.01) role = "first";
      else if (tile.n === 12 && Math.abs(r - PITCH) < 0.01) {
        role = "tool";
        tool = (Math.round(Math.atan2(y, x) / (Math.PI / 3)) + 8) % 6; // clockwise from the upper left
      } else if (tile.n !== 12 && r < PITCH) role = "joint";
      else if (Math.hypot(x - EMPTY.x, y - EMPTY.y) < 0.01) role = "empty";
      return { ...tile, x, y, r, role, tool };
    })
    .sort((a, b) => a.r - b.r);
}

export type Camera = { zoom: number; /** screen position (0..1) of the world point */ ax: number; ay: number; x: number; y: number };
type Key = Camera & { t: number };

export function cameraKeys(w: number, h: number): Key[] {
  const narrow = w < 768;
  const u = narrow ? w * 0.064 : clamp(w * 0.03, 26, 84);
  const ax = narrow ? 0.5 : 0.72;
  const ay = narrow ? 0.29 : 0.5;
  const fit = (radius: number, share: number) => Math.min(w * (narrow ? 0.48 : 0.25), h * share) / radius;
  const star = fit(1.95, narrow ? 0.25 : 0.4);
  const cluster = fit(PITCH + 1.95, narrow ? 0.27 : 0.47);
  const inside = Math.hypot(w, h) / 2 / 1.7;
  const home = { ax, ay, x: 0, y: 0 };
  const hole = { ax: 0.5, ay: 0.5, x: EMPTY.x, y: EMPTY.y };
  return [
    { t: 0, zoom: u, ...home },
    { t: 0.3, zoom: u, ...home },
    { t: 1, zoom: star, ...home },
    { t: 1.65, zoom: star, ...home },
    { t: 2.1, zoom: cluster, ...home },
    { t: 2.65, zoom: cluster, ...home },
    { t: 3, zoom: cluster * 1.75, ...home },
    { t: 3.75, zoom: cluster * 1.95, ...home },
    { t: 4.35, zoom: u, ...home },
    { t: 4.8, zoom: u * 0.92, ...home },
    { t: 5.15, zoom: u * 1.2, ...hole },
    { t: 5.7, zoom: inside, ...hole },
    { t: 6, zoom: inside, ...hole },
  ];
}

export function cameraAt(keys: Key[], t: number): Camera {
  const i = Math.max(0, keys.findLastIndex((k) => k.t <= t));
  const a = keys[i];
  const b = keys[Math.min(i + 1, keys.length - 1)];
  const k = b.t > a.t ? smooth((t - a.t) / (b.t - a.t)) : 0;
  const mix = (p: number, q: number) => p + (q - p) * k;
  // zoom is multiplied, not added, so it feels even
  return { zoom: a.zoom * Math.pow(b.zoom / a.zoom, k), ax: mix(a.ax, b.ax), ay: mix(a.ay, b.ay), x: mix(a.x, b.x), y: mix(a.y, b.y) };
}

/** How much of a tile is in place (0..1). `u`, `v` are its position on screen, 0..1; text areas are kept clear. */
export function presence(tile: StoryTile, t: number, u: number, v: number, narrow: boolean): number {
  if (tile.role === "first") return 1;
  const clear = narrow ? (0.5 - v) * 1.6 : u - (0.5 + 0.14 * v);
  const open = clamp((clear + (tile.seed - 0.5) * 0.08) / 0.1);
  if (t < 1) {
    const gone = between(t, 0.04 + tile.seed * 0.3, 0.34 + tile.seed * 0.34);
    return open * (1 - gone);
  }
  if (tile.role === "empty") return 0;
  let k = 0;
  if (tile.role === "tool") k = between(t, 2.06 + tile.tool * 0.075, 2.2 + tile.tool * 0.075);
  if (tile.role === "joint") k = between(t, 2.5 + tile.seed * 0.12, 2.66 + tile.seed * 0.12);
  if (t > 3.7) {
    const d = Math.min(tile.r / 30, 1) * 0.45 + tile.seed * 0.1;
    const wall = between(t, 3.78 + d, 3.95 + d);
    const everywhere = between(t, 4.82 + tile.seed * 0.12, 4.98 + tile.seed * 0.12);
    k = Math.max(k, wall * Math.max(open, everywhere));
  }
  return k;
}

/** Story time from a scroll position. `tops` are chapter starts, `end` is the last scroll position of the story. */
export function storyTime(scroll: number, tops: number[], end: number): number {
  if (!tops.length || scroll <= tops[0]) return 0;
  for (let i = tops.length - 1; i >= 0; i--) {
    if (scroll < tops[i]) continue;
    const next = i + 1 < tops.length ? tops[i + 1] : Math.max(end, tops[i] + 1);
    return i + clamp((scroll - tops[i]) / (next - tops[i]));
  }
  return 0;
}
