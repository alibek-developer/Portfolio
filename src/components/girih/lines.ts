import { star, type Tile } from "@/lib/girih";

export type Point = [number, number];
type AngleAt = (x: number, y: number) => number;

/** Adds a closed outline to `path`, or only its first part when `k` < 1, as if a pen were drawing it. */
export function trace(path: Path2D, pts: Point[], k = 1) {
  path.moveTo(...pts[0]);
  const n = pts.length * k;
  for (let i = 0; i < n; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    const f = Math.min(1, n - i);
    path.lineTo(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f);
  }
  if (k >= 1) path.closePath();
}

export function inner(t: Tile, pts: Point[], k: number): Point[] {
  return pts.map(([x, y]) => [t.x + (x - t.x) * k, t.y + (y - t.y) * k]);
}

/** Lines of many tiles in two paths: the pattern itself and the quieter stars inside the big ones. */
export class Lines {
  main = new Path2D();
  fine = new Path2D();

  tile(t: Tile, angleAt: AngleAt, k = 1, plain = false) {
    const pts = star(t, angleAt);
    trace(this.main, pts, k);
    if (t.n === 12 && !plain) trace(this.fine, inner(t, pts, 0.42), k);
  }

  paint(ctx: CanvasRenderingContext2D, px: number) {
    ctx.lineJoin = "round";
    ctx.lineWidth = px;
    ctx.strokeStyle = "rgb(255 255 255 / 0.4)";
    ctx.stroke(this.fine);
    ctx.lineWidth = 1.35 * px;
    ctx.strokeStyle = "rgb(255 255 255 / 0.85)";
    ctx.stroke(this.main);
  }
}

/** A star filled with white: used only where attention belongs. `color` lights up its centre by `lit`. */
export function whiteStar(ctx: CanvasRenderingContext2D, t: Tile, angleAt: AngleAt, k: number, color = "", lit = 0) {
  const pts = star(t, angleAt);
  const shape = new Path2D();
  trace(shape, inner(t, pts, 0.85 + 0.15 * k));
  const core = new Path2D();
  trace(core, inner(t, pts, 0.42));
  ctx.globalAlpha = k;
  ctx.fillStyle = "#fff";
  ctx.fill(shape);
  ctx.fillStyle = "#000";
  ctx.fill(core);
  if (color && lit > 0) {
    const heart = new Path2D();
    trace(heart, inner(t, pts, 0.31 * lit));
    ctx.fillStyle = color;
    ctx.fill(heart);
  }
  ctx.globalAlpha = 1;
}

