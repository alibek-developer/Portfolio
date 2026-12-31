"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { INK, BRASS, corners, star } from "@/lib/girih";
import { between, cameraAt, cameraKeys, clamp, presence, storyTiles, storyTime, type StoryTile } from "@/lib/story";
import { TileBatch, drawTile } from "./drawTile";

const REST = 1.1;
const TAU = Math.PI * 2;
/** Where each chapter rests when motion is reduced. */
const STILL = [0, 1.62, 2.8, 3.4, 4.6, 6];

/** Compass construction of the first star: point, circle, rays, polygon, star, glaze. `c` runs 0..1. */
function drawFirstStar(ctx: CanvasRenderingContext2D, t: StoryTile, c: number, angleAt: (x: number, y: number) => number, px: number) {
  const R = t.apothem / Math.cos(Math.PI / 12);
  const fade = 1 - between(c, 0.82, 1);
  ctx.lineCap = "round";

  ctx.strokeStyle = "#a3afa8";
  ctx.lineWidth = 1.25 * px;
  ctx.globalAlpha = 0.7 * fade;
  const arc = between(c, 0.04, 0.3);
  if (arc > 0) {
    ctx.beginPath();
    ctx.arc(0, 0, R, -Math.PI / 2, -Math.PI / 2 + TAU * arc);
    ctx.stroke();
    // the compass arm
    if (arc < 1) {
      const a = -Math.PI / 2 + TAU * arc;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(R * Math.cos(a), R * Math.sin(a));
      ctx.stroke();
    }
  }
  for (let i = 0; i < 12; i++) {
    const k = between(c, 0.24 + i * 0.012, 0.38 + i * 0.012);
    if (!k) continue;
    const a = (i * TAU) / 12;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(R * 1.12 * k * Math.cos(a), R * 1.12 * k * Math.sin(a));
    ctx.stroke();
  }

  const walk = (pts: [number, number][], k: number) => {
    const n = pts.length * k;
    ctx.beginPath();
    ctx.moveTo(...pts[0]);
    for (let i = 0; i < n; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % pts.length];
      const f = Math.min(1, n - i);
      ctx.lineTo(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f);
    }
    ctx.stroke();
  };
  const poly = between(c, 0.42, 0.6);
  if (poly) walk(corners(t), poly);
  const line = between(c, 0.54, 0.8);
  if (line) {
    ctx.globalAlpha = fade;
    ctx.strokeStyle = BRASS;
    ctx.lineWidth = 3 * px;
    walk(star(t, angleAt), line);
  }
  const glaze = between(c, 0.76, 1);
  if (glaze) drawTile(ctx, t, angleAt, { alpha: glaze, scale: 1, grout: 2 * px });
  // the point it all starts from
  ctx.globalAlpha = 1 - between(c, 0.8, 0.95);
  ctx.fillStyle = BRASS;
  ctx.beginPath();
  ctx.arc(0, 0, 9 * px, 0, TAU);
  ctx.fill();
  ctx.globalAlpha = 1;
}

/**
 * One pinned canvas behind all chapters, driven by scroll. Also gives each `[data-chapter]`
 * its own progress as CSS variables: `--p` (0..1 while pinned) and `--x` (0..1 while leaving).
 */
export function StoryStage({ tools, children }: { tools: string[]; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const names = tools.join("|");

  useEffect(() => {
    const el = root.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!el || !canvas || !ctx) return;
    const labels = names.split("|");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const chapters = Array.from(el.querySelectorAll<HTMLElement>("[data-chapter]"));
    const tiles = storyTiles();
    const font = getComputedStyle(document.body).fontFamily;
    let w = 1;
    let h = 1;
    let dpr = 1;
    let tops: number[] = [];
    let heights: number[] = [];
    let end = 1;
    let keys = cameraKeys(w, h);
    let scroll = 0;
    let raf = 0;
    let visible = true;
    let last = 0;
    const written = new Map<string, string>();
    /** Writes a CSS variable only when it changed, to avoid needless style work. */
    const put = (c: HTMLElement, i: number, name: string, value: string) => {
      if (written.get(name + i) === value) return;
      written.set(name + i, value);
      c.style.setProperty(name, value);
    };
    /** when the visitor copied the email; their star then fills the empty place */
    let filledAt = -Infinity;
    const ptr = { x: 0, y: 0, tx: 0, ty: 0, on: 0, target: 0 };

    const target = () => 64 - el.getBoundingClientRect().top;

    const measure = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const top = el.getBoundingClientRect().top;
      tops = chapters.map((c) => c.getBoundingClientRect().top - top);
      heights = chapters.map((c) => c.offsetHeight);
      end = el.offsetHeight - h;
      keys = cameraKeys(w, h);
      scroll = target();
    };

    const draw = (now: number) => {
      const still = motion.matches;
      const dt = Math.min(0.25, (now - last) / 1000);
      last = now;
      const ease = (rate: number) => 1 - Math.exp(-dt * rate);
      const goal = target();
      scroll = still || Math.abs(goal - scroll) < 0.3 ? goal : scroll + (goal - scroll) * ease(9);
      let t = storyTime(scroll, tops, end);
      if (still) t = STILL[Math.min(STILL.length - 1, Math.floor(storyTime(scroll + h * 0.5, tops, end + h * 0.5)))];

      // camera steps back, the visitor's star lands, camera returns
      const since = still || t < 5.9 ? Infinity : (now - filledAt) / 1000;
      const back = between(since, 0.6, 1.8) * (1 - between(since, 4.4, 5.6));
      const guest = between(since, 1.5, 2.5) * (1 - between(since, 4.2, 4.9));
      t -= 0.8 * back;

      chapters.forEach((c, i) => {
        const run = heights[i] - h;
        const p = run > 1 ? clamp((scroll - tops[i]) / run) : 1;
        const x = i === chapters.length - 1 ? between(back, 0.3, 0.6) : clamp((scroll - tops[i] - run) / h);
        put(c, i, "--p", still ? "1" : p.toFixed(3));
        put(c, i, "--x", still ? "0" : x.toFixed(3));
        if (c.dataset.step !== undefined) {
          const step = String(Math.min(3, Math.floor(p * 4)));
          if (c.dataset.step !== step) c.dataset.step = step;
        }
      });
      if (bar.current) bar.current.style.transform = `scaleX(${clamp(scroll / end)})`;

      const cam = cameraAt(keys, t);
      const px = 1 / cam.zoom;
      const time = still ? 0 : now / 1000;
      ptr.x += (ptr.tx - ptr.x) * ease(8);
      ptr.y += (ptr.ty - ptr.y) * ease(8);
      ptr.on += (ptr.target - ptr.on) * ease(4);
      const ox = cam.ax * w - cam.x * cam.zoom;
      const oy = cam.ay * h - cam.y * cam.zoom;
      const mx = (ptr.x - ox) * px;
      const my = (ptr.y - oy) * px;
      const radius = Math.max(110, Math.min(w, 1400) * 0.15) * px;
      const angleAt = (x: number, y: number) =>
        still ? REST : REST + Math.sin(x * 0.22 + y * 0.13 + time * 0.3) * 0.04 + ptr.on * 0.2 * Math.exp(-((x - mx) ** 2 + (y - my) ** 2) / (2 * radius * radius));

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = 1;
      ctx.fillStyle = INK;
      ctx.fillRect(0, 0, w, h);
      ctx.translate(ox, oy);
      ctx.scale(cam.zoom, cam.zoom);

      // the pattern steps back while the phone is on stage
      const dim = 1 - 0.62 * between(t, 2.75, 3) * (1 - between(t, 3.75, 4.05));
      const margin = 3.2 * cam.zoom;
      const batch = new TileBatch();
      const loose: (() => void)[] = [];
      for (const tile of tiles) {
        const sx = tile.x * cam.zoom + ox;
        const sy = tile.y * cam.zoom + oy;
        if (tile.role !== "first" && (sx < -margin || sy < -margin || sx > w + margin || sy > h + margin)) continue;
        if (tile.role === "first") {
          if (t < 1) {
            const k = 1 - between(t, 0.62, 0.95);
            if (k > 0.02) drawTile(ctx, tile, angleAt, { alpha: 1, scale: k, grout: 2 * px });
            ctx.fillStyle = BRASS;
            ctx.globalAlpha = 1 - k;
            ctx.beginPath();
            ctx.arc(0, 0, 9 * px, 0, TAU);
            ctx.fill();
            ctx.globalAlpha = 1;
          } else {
            const c = clamp((t - 1) / 0.54);
            if (c < 1) drawFirstStar(ctx, tile, c, angleAt, px);
            else drawTile(ctx, tile, angleAt, { alpha: dim, scale: 1, grout: 2 * px });
          }
          continue;
        }
        if (tile.role === "empty" && guest > 0) {
          loose.push(() => drawTile(ctx, { ...tile, tone: 3 }, angleAt, { alpha: guest, scale: 0.9 + 0.1 * guest, grout: 2 * px }));
          continue;
        }
        const k = presence(tile, t, sx / w, sy / h, w < 768);
        if (k <= 0) continue;
        const plain = tile.role === "tool" && t > 1 && t < 3.1;
        if (k >= 0.999) {
          batch.tile(tile, angleAt, plain);
          continue;
        }
        // tiles part from the centre and settle back, without tumbling
        const away = 1 - k;
        const reach = (tile.role === "tool" ? 1.6 : 0.5) * away;
        loose.push(() => drawTile(
          ctx,
          tile,
          angleAt,
          { alpha: k * dim, scale: 0.9 + 0.1 * k, dx: (tile.x / tile.r) * reach, dy: (tile.y / tile.r) * reach, grout: 2 * px },
          plain,
        ));
      }

      batch.paint(ctx, dim, 2 * px);
      loose.forEach((paint) => paint());

      // keep the text side calm while the zoomed-in pattern would run under it
      const veil = between(t, 2.72, 2.98) * (1 - between(t, 3.78, 3.98));
      if (veil > 0) {
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const g = w < 768 ? ctx.createLinearGradient(0, h * 0.34, 0, h * 0.44) : ctx.createLinearGradient(w * 0.56, 0, w * 0.42, 0);
        g.addColorStop(0, "rgba(12, 19, 17, 0)");
        g.addColorStop(1, INK);
        ctx.globalAlpha = veil;
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      }

      // tool names on the six stars
      const named = between(t, 2.1, 2.25) * (1 - between(t, 2.75, 2.95));
      if (named > 0) {
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const size = Math.max(11.5 * px, 0.42);
        ctx.font = `600 ${size}px ${font}`;
        for (const tile of tiles) {
          if (tile.role !== "tool") continue;
          const k = presence(tile, t, 1, 0, false);
          ctx.globalAlpha = named * between(k, 0.8, 1);
          ctx.fillStyle = "#f0f2ec";
          const lines = labels[tile.tool]?.split(" ") ?? [];
          lines.forEach((s, i) => ctx.fillText(s, tile.x, tile.y + (i - (lines.length - 1) / 2) * size * 1.05));
        }
        ctx.globalAlpha = 1;
      }
    };

    const loop = (now: number) => {
      draw(now);
      raf = visible && !motion.matches ? requestAnimationFrame(loop) : 0;
    };
    const wake = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    };
    const onScroll = () => {
      if (!raf || motion.matches) wake();
    };
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      ptr.tx = e.clientX - r.left;
      ptr.ty = e.clientY - r.top;
      if (ptr.on < 0.02) {
        ptr.x = ptr.tx;
        ptr.y = ptr.ty;
      }
      ptr.target = 1;
    };
    const leave = () => (ptr.target = 0);
    const fill = () => {
      filledAt = performance.now();
      wake();
    };

    const ro = new ResizeObserver(() => {
      measure();
      wake();
    });
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) wake();
    });
    ro.observe(el);
    ro.observe(canvas);
    io.observe(el);
    motion.addEventListener("change", wake);
    window.addEventListener("story:fill", fill);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerup", leave, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      motion.removeEventListener("change", wake);
      window.removeEventListener("story:fill", fill);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", leave);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [names]);

  return (
    <div ref={root} className="relative">
      <div aria-hidden className="stage pointer-events-none sticky top-16 z-0">
        <canvas ref={canvasRef} className="block h-full w-full" />
        <div ref={bar} className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-brass" />
      </div>
      <div className="stage-pull relative z-10">{children}</div>
    </div>
  );
}
