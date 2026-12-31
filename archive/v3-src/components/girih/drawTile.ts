import { GROUND, INK, coreColor, corners, star, starColor, type Tile } from "@/lib/girih";

function trace(ctx: CanvasRenderingContext2D, pts: [number, number][], t: Tile, k = 1) {
  ctx.beginPath();
  for (const [x, y] of pts) ctx.lineTo(t.x + (x - t.x) * k, t.y + (y - t.y) * k);
  ctx.closePath();
}

type Placement = { alpha: number; scale: number; dx?: number; dy?: number; turn?: number; grout: number };

export function drawTile(ctx: CanvasRenderingContext2D, t: Tile, angleAt: (x: number, y: number) => number, p: Placement, plain = false) {
  const outline = star(t, angleAt);
  ctx.save();
  ctx.globalAlpha = p.alpha;
  ctx.translate(t.x + (p.dx ?? 0), t.y + (p.dy ?? 0));
  ctx.rotate(p.turn ?? 0);
  ctx.scale(p.scale, p.scale);
  ctx.translate(-t.x, -t.y);
  trace(ctx, corners(t), t);
  ctx.fillStyle = GROUND;
  ctx.fill();
  trace(ctx, outline, t);
  ctx.fillStyle = starColor(t);
  ctx.fill();
  ctx.lineJoin = "round";
  ctx.strokeStyle = INK;
  ctx.lineWidth = p.grout;
  ctx.stroke();
  if (t.n === 12 && !plain) {
    trace(ctx, outline, t, 0.52);
    ctx.fillStyle = INK;
    ctx.fill();
    trace(ctx, outline, t, 0.3);
    ctx.fillStyle = coreColor(t);
    ctx.fill();
  }
  ctx.restore();
}

/** Collects tiles that are fully in place and paints them with a handful of calls, one per colour. */
export class TileBatch {
  private paths = new Map<string, Path2D>();
  private outlines = new Path2D();

  private add(color: string, pts: [number, number][], t: Tile, k = 1) {
    let path = this.paths.get(color);
    if (!path) this.paths.set(color, (path = new Path2D()));
    pts.forEach(([x, y], i) => path[i ? "lineTo" : "moveTo"](t.x + (x - t.x) * k, t.y + (y - t.y) * k));
    path.closePath();
  }

  tile(t: Tile, angleAt: (x: number, y: number) => number, plain = false) {
    const outline = star(t, angleAt);
    this.add("0" + GROUND, corners(t), t);
    this.add("1" + starColor(t), outline, t);
    outline.forEach(([x, y], i) => this.outlines[i ? "lineTo" : "moveTo"](x, y));
    this.outlines.closePath();
    if (t.n === 12 && !plain) {
      this.add("2" + INK, outline, t, 0.52);
      this.add("3" + coreColor(t), outline, t, 0.3);
    }
  }

  paint(ctx: CanvasRenderingContext2D, alpha: number, grout: number) {
    ctx.globalAlpha = alpha;
    // keys start with the layer number, so sorting gives paint order
    for (const key of [...this.paths.keys()].sort()) {
      ctx.fillStyle = key.slice(1);
      ctx.fill(this.paths.get(key)!);
    }
    ctx.lineJoin = "round";
    ctx.strokeStyle = INK;
    ctx.lineWidth = grout;
    ctx.stroke(this.outlines);
    ctx.globalAlpha = 1;
  }
}
