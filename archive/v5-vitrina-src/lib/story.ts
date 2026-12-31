import { tiling, type Tile } from "@/lib/girih";

/**
 * The home page is one scene driven by story time `t`, one unit per chapter:
 * 0 cover, 1 understand, 2 plan, 3 build, 4 check, 5… one per project, then the last chapter (about and contact).
 * World units are tile sides; the first star sits at the origin.
 */
const SQ3 = Math.sqrt(3);
export const PITCH = 3 + SQ3;
const ROW = (PITCH * SQ3) / 2;
export const FIRST_PROJECT = 5;

/** The place left for the next project, and the star with the misplaced piece. */
export const EMPTY = { x: 1.5 * PITCH, y: -ROW };
export const FLAW = { x: 1.5 * PITCH, y: ROW };

export type StoryTile = Tile & { r: number; role: "first" | "tool" | "joint" | "empty" | "flaw" | "wall"; tool: number };

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const smooth = (v: number) => {
  const c = clamp(v);
  return c * c * (3 - 2 * c);
};
/** 0 before `a`, 1 after `b`, eased between. */
export const between = (t: number, a: number, b: number) => smooth((t - a) / (b - a));

const near = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y) < 0.01;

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
      else if (near({ x, y }, EMPTY)) role = "empty";
      else if (near({ x, y }, FLAW)) role = "flaw";
      return { ...tile, x, y, r, role, tool };
    })
    .sort((a, b) => a.r - b.r || a.x - b.x || a.y - b.y);
}

/** One star per project. Adding a project only adds a star; earlier ones keep their place. */
export function projectSpots(tiles: StoryTile[], count: number): { x: number; y: number }[] {
  const free = tiles.filter((t) => t.role === "wall" && t.n === 12 && t.r < 6 * PITCH);
  return Array.from({ length: count }, (_, i) => free[(i * 3) % free.length]).map(({ x, y }) => ({ x, y }));
}

/** Height (0..1) of the line that ties the text to the drawing. Mirrored by `--rule` in globals.css. */
export const ruleAt = (w: number, h: number) => (w < 768 && h < 636 ? 0.41 : 0.5);

/** That line for story time `t`: which chapter it belongs to, how far it has grown, how visible it is. */
export function tie(t: number, projects: number): { chapter: number; grow: number; alpha: number } {
  const chapter = Math.floor(t);
  if (chapter < 1 || chapter >= FIRST_PROJECT + projects) return { chapter, grow: 0, alpha: 0 };
  const u = t - chapter;
  // gone before the next chapter's text passes over it
  const leave = chapter < FIRST_PROJECT ? 0.63 : 0.53;
  return { chapter, grow: between(u, 0.02, 0.24), alpha: 1 - between(u, leave, leave + 0.1) };
}

export type Camera = { zoom: number; /** screen position (0..1) of the world point */ ax: number; ay: number; x: number; y: number };
type Key = Camera & { t: number };

export function cameraKeys(w: number, h: number, spots: { x: number; y: number }[]): Key[] {
  const narrow = w < 768;
  const rule = ruleAt(w, h);
  const u = narrow ? w * 0.064 : clamp(w * 0.03, 26, 84);
  const at = { ax: narrow ? 0.5 : 0.72, ay: narrow ? rule * 0.5 : 0.5 };
  const fit = (radius: number, share: number) => Math.min(w * (narrow ? 0.46 : 0.25), h * share) / radius;
  const star = fit(1.95, narrow ? rule * 0.4 : 0.4);
  const cluster = fit(PITCH + 1.95, narrow ? rule * 0.46 : 0.46);
  const close = star * 0.62;
  // the outline of the empty place stays in view around the closing text
  const inside = narrow ? Math.max(h / 4.1, 190) : Math.max(w / 4.6, 200);
  const home = { ...at, x: 0, y: 0 };
  const hole = { ax: 0.5, ay: 0.5, ...EMPTY };
  const last = FIRST_PROJECT + spots.length;
  return [
    { t: 0, zoom: u, ...home },
    { t: 0.3, zoom: u, ...home },
    { t: 1, zoom: star, ...home },
    { t: 2.7, zoom: star, ...home },
    { t: 3.1, zoom: cluster, ...home },
    { t: 3.62, zoom: cluster, ...home },
    { t: 3.95, zoom: u, ...at, x: FLAW.x / 2, y: FLAW.y / 2 },
    { t: 4.18, zoom: close, ...at, ...FLAW },
    { t: 4.68, zoom: close, ...at, ...FLAW },
    ...spots.flatMap((s, i) => [
      { t: FIRST_PROJECT + i, zoom: close, ...at, ...s },
      { t: FIRST_PROJECT + i + 0.55, zoom: close * 1.08, ...at, ...s },
    ]),
    { t: last + 0.12, zoom: u, ...hole },
    { t: last + 0.22, zoom: u, ...hole },
    { t: last + 0.55, zoom: inside, ...hole },
    { t: last + 1, zoom: inside, ...hole },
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

/** How much of a tile's line is drawn (0..1). */
export function drawn(tile: StoryTile, t: number): number {
  if (t < 1) {
    const from = tile.role === "first" ? 0.58 : 0.06 + (1 - Math.min(tile.r / 26, 1)) * 0.3 + tile.seed * 0.08;
    return 1 - between(t, from, from + (tile.role === "first" ? 0.32 : 0.16));
  }
  switch (tile.role) {
    case "first":
      return between(t, 2.3, 2.56);
    case "tool":
      return between(t, 3.04 + tile.tool * 0.06, 3.18 + tile.tool * 0.06);
    case "joint":
      return between(t, 3.46 + tile.seed * 0.06, 3.58 + tile.seed * 0.06);
    case "empty":
      return 0;
    default: {
      const from = 3.62 + Math.min(tile.r / 30, 1) * 0.18 + tile.seed * 0.05;
      return between(t, from, from + 0.12);
    }
  }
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
