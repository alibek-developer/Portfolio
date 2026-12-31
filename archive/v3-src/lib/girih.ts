/**
 * Girih geometry: Hankin's "polygons in contact" method on the 4.6.12 tiling.
 * Every tile edge emits two rays from its midpoint at a contact angle; where rays of
 * neighbouring edges meet, they form a star. Changing the angle reshapes the whole pattern.
 */
export type Tile = { x: number; y: number; n: 4 | 6 | 12; rot: number; apothem: number; /** stable 0..1 value used to stagger tiles */ seed: number; /** 0..2 for twelve-sided tiles, arranged so that neighbours always differ */ tone: number };

const TAU = Math.PI * 2;
const SQ3 = Math.sqrt(3);

export const MIN_ANGLE = (50 * Math.PI) / 180;
export const MAX_ANGLE = (80 * Math.PI) / 180;

function seedOf(i: number, j: number, k: number): number {
  const v = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453;
  return v - Math.floor(v);
}

/** All tiles needed to cover a w × h box, for tile side `s`. */
export function tiling(w: number, h: number, s: number): Tile[] {
  if (!(w > 0 && h > 0 && s > 0)) return [];
  const d = s * (3 + SQ3);
  const row = (d * SQ3) / 2;
  const out: Tile[] = [];
  for (let j = -1; j * row <= h + d; j++) {
    for (let i = -1; i * d <= w + d; i++) {
      const cx = (i + (j & 1) / 2) * d;
      const cy = j * row;
      const q = i - (j - (j & 1)) / 2;
      const tone = (((q - j) % 3) + 3) % 3;
      out.push({ x: cx, y: cy, n: 12, rot: 0, apothem: (s * (2 + SQ3)) / 2, seed: seedOf(i, j, 0), tone });
      for (const [k, a] of [0, TAU / 6, TAU / 3].entries()) {
        out.push({ x: cx + (Math.cos(a) * d) / 2, y: cy + (Math.sin(a) * d) / 2, n: 4, rot: a, apothem: s / 2, seed: seedOf(i, j, k + 1), tone: 0 });
      }
      for (const [k, a] of [TAU / 12, TAU / 4].entries()) {
        out.push({ x: cx + (Math.cos(a) * d) / SQ3, y: cy + (Math.sin(a) * d) / SQ3, n: 6, rot: TAU / 12, apothem: (s * SQ3) / 2, seed: seedOf(i, j, k + 4), tone: 0 });
      }
    }
  }
  return out;
}

/** Corner points of the tile, as [x, y] pairs. */
export function corners(t: Tile): [number, number][] {
  const r = t.apothem / Math.cos(Math.PI / t.n);
  return Array.from({ length: t.n }, (_, i) => {
    const a = t.rot + ((i + 0.5) * TAU) / t.n;
    return [t.x + r * Math.cos(a), t.y + r * Math.sin(a)];
  });
}

/** Star outline inside the tile: edge midpoint, inner point, edge midpoint, … `angleAt` gives the contact angle at an edge midpoint. */
export function star(t: Tile, angleAt: (x: number, y: number) => number): [number, number][] {
  const edges = Array.from({ length: t.n }, (_, i) => {
    const a = t.rot + (i * TAU) / t.n;
    const nx = Math.cos(a);
    const ny = Math.sin(a);
    const x = t.x + t.apothem * nx;
    const y = t.y + t.apothem * ny;
    const c = Math.min(MAX_ANGLE, Math.max(MIN_ANGLE, angleAt(x, y)));
    return { x, y, nx, ny, cos: Math.cos(c), sin: Math.sin(c) };
  });
  const out: [number, number][] = [];
  edges.forEach((p, i) => {
    const q = edges[(i + 1) % t.n];
    // tangent of an edge with normal (nx, ny) is (-ny, nx)
    const px = -p.ny * p.cos - p.nx * p.sin;
    const py = p.nx * p.cos - p.ny * p.sin;
    const qx = q.ny * q.cos - q.nx * q.sin;
    const qy = -q.nx * q.cos - q.ny * q.sin;
    const k = ((q.x - p.x) * qy - (q.y - p.y) * qx) / (px * qy - py * qx);
    out.push([p.x, p.y], [p.x + px * k, p.y + py * k]);
  });
  return out;
}

/** Cut stone: three depths of malachite, grey stone between, brass only at some centres. Tone 3 is the place kept for the visitor. */
export const INK = "#0c1311";
export const GROUND = "#14271f";
export const BRASS = "#c9a55c";
const STONE = "#cfd6cd";
const STARS = ["#2b6552", "#1d4a3c", "#3b7763", STONE];
const CORES = [BRASS, "#7f998c", STONE, "#1d4a3c"];

export function starColor(t: Tile): string {
  return t.n === 12 ? STARS[t.tone] : t.n === 6 ? "#7f998c" : STONE;
}
export function coreColor(t: Tile): string {
  return CORES[t.tone];
}

/** The finished pattern as a standalone SVG (used for the social image). */
export function patternSvg(w: number, h: number, s: number, angle = 1.12): string {
  const pts = (p: [number, number][]) => p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const body = tiling(w, h, s)
    .map((t) => `<polygon points="${pts(corners(t))}" fill="${GROUND}"/><polygon points="${pts(star(t, () => angle))}" fill="${starColor(t)}" stroke="${INK}" stroke-width="2"/>`)
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;
}
