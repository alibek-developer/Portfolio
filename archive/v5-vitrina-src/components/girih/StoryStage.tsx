"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { brand } from "@/data/brands";
import { corners, star } from "@/lib/girih";
import { FIRST_PROJECT, PITCH, between, cameraAt, cameraKeys, clamp, drawn, projectSpots, ruleAt, storyTiles, storyTime, tie, type Camera, type StoryTile } from "@/lib/story";
import { Lines, inner, trace, whiteStar } from "./lines";
import { StoryProgress, type ChapterLink, type ProgressHandle } from "./StoryProgress";

const REST = 1.1;
const TAU = Math.PI * 2;
/** Radius of the circle around a twelve-sided tile. */
const RIM = 1.932;
type AngleAt = (x: number, y: number) => number;

/** Steps one and two: a point, the circle that sets the limits, its divisions, the guides, the polygon. */
function drawConstruction(ctx: CanvasRenderingContext2D, t: number, first: StoryTile, px: number) {
  const fade = 1 - between(t, 2.6, 2.95);
  if (t < 0.85 || fade <= 0) return;
  const top = -Math.PI / 2;
  ctx.strokeStyle = "#fff";
  ctx.lineCap = "round";
  ctx.lineWidth = 1.35 * px;
  ctx.globalAlpha = fade;

  const arc = between(t, 1.04, 1.42);
  if (arc > 0) {
    ctx.beginPath();
    ctx.arc(0, 0, RIM, top, top + TAU * arc);
    if (arc < 1) {
      ctx.moveTo(0, 0);
      ctx.lineTo(RIM * Math.cos(top + TAU * arc), RIM * Math.sin(top + TAU * arc));
    }
    ctx.stroke();
  }
  // divisions on the circle
  ctx.beginPath();
  for (let i = 0; i < 24; i++) {
    const k = between(t, 1.4 + i * 0.005, 1.46 + i * 0.005);
    if (!k) continue;
    const a = top + (i * TAU) / 24;
    const len = (i % 2 ? 0.07 : 0.14) * k;
    ctx.moveTo(RIM * Math.cos(a), RIM * Math.sin(a));
    ctx.lineTo((RIM + len) * Math.cos(a), (RIM + len) * Math.sin(a));
  }
  ctx.stroke();

  ctx.lineWidth = px;
  ctx.globalAlpha = 0.45 * fade;
  ctx.beginPath();
  for (let i = 0; i < 12; i++) {
    const k = between(t, 2.03 + i * 0.008, 2.14 + i * 0.008);
    if (!k) continue;
    const a = top + (i * TAU) / 12;
    ctx.moveTo(0, 0);
    ctx.lineTo(RIM * k * Math.cos(a), RIM * k * Math.sin(a));
  }
  ctx.stroke();
  const edge = between(t, 2.16, 2.34);
  if (edge) {
    const path = new Path2D();
    trace(path, corners(first), edge);
    ctx.stroke(path);
  }

  ctx.globalAlpha = between(t, 0.85, 0.95) * (1 - between(t, 2.45, 2.6));
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.arc(0, 0, 6 * px, 0, TAU);
  ctx.fill();
  ctx.globalAlpha = 1;
}

/** The drawing's real numbers: the compass angle, the division, the angle between rays, and the live contact angle of one point. */
function drawMeasures(ctx: CanvasRenderingContext2D, t: number, cam: Camera, w: number, h: number, font: string, angleAt: AngleAt) {
  const out = 1 - between(t, 2.6, 2.75);
  if (t < 1.04 || out <= 0) return;
  const cx = cam.ax * w;
  const cy = cam.ay * h;
  const z = cam.zoom;
  ctx.font = `500 ${w < 768 ? 13 : 16}px ${font}`;
  ctx.fillStyle = "#c4c4c4";
  ctx.strokeStyle = "#c4c4c4";
  ctx.lineWidth = 1;
  ctx.textBaseline = "middle";
  const at = (a: number, r: number): [number, number] => [cx + Math.cos(a) * r * z, cy + Math.sin(a) * r * z];

  const turn = between(t, 1.04, 1.42);
  ctx.textAlign = "center";
  ctx.globalAlpha = between(t, 1.05, 1.1) * (1 - between(t, 1.92, 2.02));
  if (ctx.globalAlpha) ctx.fillText(`${Math.round(360 * turn)}°`, cx - Math.cos(TAU * turn - Math.PI / 2) * 30, cy - Math.sin(TAU * turn - Math.PI / 2) * 28); // opposite the hand

  ctx.textAlign = "left";
  ctx.globalAlpha = between(t, 1.5, 1.58) * out;
  if (ctx.globalAlpha) ctx.fillText("12 × 30°", ...at(-Math.PI / 3, RIM + 0.26));

  const a = between(t, 2.14, 2.22) * (1 - between(t, 2.36, 2.42));
  if (a) {
    ctx.globalAlpha = a;
    ctx.beginPath();
    ctx.arc(cx, cy, 0.95 * z, -Math.PI / 2, -Math.PI / 3);
    ctx.stroke();
    ctx.textAlign = "center";
    ctx.fillText("30°", ...at((-5 * Math.PI) / 12, 1.22));
  }

  // the angle the whole pattern is built from; it follows the pointer
  ctx.globalAlpha = between(t, 2.44, 2.52) * out;
  if (ctx.globalAlpha) {
    const dir = Math.PI / 3;
    const theta = angleAt(1.866 * Math.cos(dir), 1.866 * Math.sin(dir));
    ctx.beginPath();
    ctx.moveTo(...at(dir, 1.9));
    ctx.lineTo(...at(dir, 2.2));
    ctx.stroke();
    ctx.textAlign = "left";
    const [x, y] = at(dir, 2.28);
    ctx.fillText(`θ = ${((theta * 180) / Math.PI).toFixed(1)}°`, x, y + 2);
  }
  ctx.globalAlpha = 1;
}

/** Screen-space lines that carry the drawing over to the text: one between title and sentence, two marking the drawing's height. */
function drawTie(ctx: CanvasRenderingContext2D, t: number, projects: number, w: number, h: number, left: number, cam: Camera) {
  const { chapter, grow, alpha } = tie(t, projects);
  if (grow <= 0 || alpha <= 0) return;
  const y = ruleAt(w, h) * h;
  const cx = cam.ax * w;
  const cy = cam.ay * h;
  const reach = (chapter < 3 ? RIM : chapter === 3 ? PITCH + 1.866 : 1.866) * cam.zoom;
  ctx.lineWidth = 1.35;
  ctx.strokeStyle = "#fff";
  ctx.globalAlpha = alpha * 0.85;
  ctx.beginPath();
  if (w < 768) {
    ctx.moveTo(left, y);
    ctx.lineTo(left + (w - 2 * left) * grow, y);
    const up = clamp(grow * 2 - 1);
    if (up && chapter !== 3 && chapter !== 4) {
      ctx.moveTo(cx, y);
      ctx.lineTo(cx, y + (cy + reach - y) * up);
    }
    ctx.stroke();
  } else {
    // while checking, the line runs into the pattern instead of ending on a star
    const right = chapter === 4 ? w * 0.52 : cx - reach;
    if (chapter === 4) {
      const g = ctx.createLinearGradient(w * 0.4, 0, right, 0);
      g.addColorStop(0, "#fff");
      g.addColorStop(1, "rgb(255 255 255 / 0)");
      ctx.strokeStyle = g;
    }
    ctx.moveTo(left, y);
    ctx.lineTo(left + (right - left) * grow, y);
    ctx.stroke();
    if (chapter < 4) {
      const half = chapter === 3 ? ((PITCH * Math.sqrt(3)) / 2 + 1.866) * cam.zoom : reach;
      const end = chapter === 3 ? cx - (PITCH / 2) * cam.zoom : cx;
      ctx.lineWidth = 1;
      ctx.globalAlpha = alpha * 0.26;
      ctx.beginPath();
      for (const s of [-1, 1]) {
        ctx.moveTo(left, cy + s * half);
        ctx.lineTo(left + (end - left) * grow, cy + s * half);
      }
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
}

/** Step four: one piece of a star is out of place, gets marked, and moves back. */
function drawFlaw(ctx: CanvasRenderingContext2D, tile: StoryTile, t: number, k: number, angleAt: AngleAt, px: number, lines: Lines) {
  const pts = star(tile, angleAt);
  const fixed = between(t, 4.4, 4.54);
  if (k < 1 || fixed >= 1) lines.tile(tile, angleAt, k);
  else {
    const from = 13;
    const to = 19;
    lines.main.moveTo(...pts[to]);
    for (let i = to + 1; i <= from + pts.length; i++) lines.main.lineTo(...pts[i % pts.length]);
    const off = 1 - fixed;
    const move = ([x, y]: [number, number]): [number, number] => [x - 0.42 * off, y + 0.3 * off];
    lines.main.moveTo(...move(pts[from]));
    for (let i = from + 1; i <= to; i++) lines.main.lineTo(...move(pts[i]));
    trace(lines.fine, inner(tile, pts, 0.42));
  }
  const ring = between(t, 4.2, 4.36);
  const gone = between(t, 4.56, 4.66);
  if (ring > 0 && gone < 1) {
    ctx.globalAlpha = 1 - gone;
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2.5 * px;
    ctx.beginPath();
    ctx.arc((pts[16][0] + tile.x) / 2 - 0.55, (pts[16][1] + tile.y) / 2 + 0.05, 1.05, -Math.PI / 2, -Math.PI / 2 + TAU * ring);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

/**
 * One pinned canvas behind all chapters, driven by scroll. Also gives each `[data-chapter]`
 * its own progress as CSS variables: `--p` (0..1 while pinned) and `--x` (0..1 while leaving).
 */
type Props = { tools: string[]; /** one colour per project */ colors: string[]; chapters: ChapterLink[]; progressLabel: string; children: ReactNode };

export function StoryStage({ tools, colors, chapters: links, progressLabel, children }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progress = useRef<ProgressHandle>(null);
  const names = tools.join("|");
  const palette = colors.join("|");

  useEffect(() => {
    const el = root.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!el || !canvas || !ctx) return;
    const labels = names.split("|");
    const logos = labels.map((n) => {
      const b = brand(n);
      return b && { color: b.color, path: new Path2D(b.path) };
    });
    const hues = palette ? palette.split("|") : [];
    const projects = hues.length;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const chapters = Array.from(el.querySelectorAll<HTMLElement>("[data-chapter]"));
    const tiles = storyTiles();
    const spots = projectSpots(tiles, projects);
    const stars = spots.map((s) => tiles.find((t) => t.x === s.x && t.y === s.y)!);
    const finale = FIRST_PROJECT + projects;
    /** Where each chapter rests when motion is reduced. */
    const rest = [0, 1.62, 2.57, 3.6, 4.34, ...spots.map((_, i) => FIRST_PROJECT + i + 0.4), finale + 1];
    const font = getComputedStyle(document.body).fontFamily;
    let w = 1;
    let h = 1;
    let dpr = 1;
    let tops: number[] = [];
    let heights: number[] = [];
    let end = 1;
    let left = 0;
    let keys = cameraKeys(w, h, spots);
    let scroll = 0;
    let raf = 0;
    let visible = true;
    let last = 0;
    /** when the visitor copied the email; their star then fills the empty place */
    let filledAt = -Infinity;
    const ptr = { x: 0, y: 0, tx: 0, ty: 0, on: 0, target: 0 };
    const written = new Map<string, string>();
    /** Writes a CSS variable only when it changed, to avoid needless style work. */
    const put = (c: HTMLElement, i: number, name: string, value: string) => {
      if (written.get(name + i) === value) return;
      written.set(name + i, value);
      c.style.setProperty(name, value);
    };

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
      const text = el.querySelector(".chapter-text");
      left = text ? text.getBoundingClientRect().left + parseFloat(getComputedStyle(text).paddingLeft) : 0;
      keys = cameraKeys(w, h, spots);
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
      if (still) t = rest[Math.min(rest.length - 1, Math.round(clamp(scroll / h, 0, rest.length)))];

      // camera steps back, the visitor's star lands, camera returns
      const since = still || t < finale + 0.9 ? Infinity : (now - filledAt) / 1000;
      const back = between(since, 0.6, 1.8) * (1 - between(since, 4.4, 5.6));
      const guest = between(since, 1.5, 2.5) * (1 - between(since, 4.2, 4.9));
      t -= 0.82 * back;

      chapters.forEach((c, i) => {
        const run = heights[i] - h;
        const p = run > 1 ? clamp((scroll - tops[i]) / run) : 1;
        const x = i === chapters.length - 1 ? between(back, 0.3, 0.6) : clamp((scroll - tops[i] - run) / h);
        put(c, i, "--p", still ? "1" : p.toFixed(3));
        put(c, i, "--x", still ? "0" : x.toFixed(3));
      });

      progress.current?.set(clamp(t / (finale + 1)), Math.min(finale, Math.floor(t + 0.02)));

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
      const angleAt: AngleAt = (x, y) =>
        still ? REST : REST + Math.sin(x * 0.22 + y * 0.13 + time * 0.3) * 0.04 + ptr.on * 0.2 * Math.exp(-((x - mx) ** 2 + (y - my) ** 2) / (2 * radius * radius));

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, w, h);
      ctx.translate(ox, oy);
      ctx.scale(cam.zoom, cam.zoom);

      const lines = new Lines();
      const margin = 2.2 * cam.zoom;
      const naming = t > 1 && t < 3.72;
      for (const tile of tiles) {
        const sx = tile.x * cam.zoom + ox;
        const sy = tile.y * cam.zoom + oy;
        if (sx < -margin || sy < -margin || sx > w + margin || sy > h + margin) continue;
        const k = drawn(tile, t);
        if (k <= 0) continue;
        if (tile.role === "flaw" && t > 1) drawFlaw(ctx, tile, t, k, angleAt, px, lines);
        else lines.tile(tile, angleAt, k, tile.role === "tool" && naming);
      }
      lines.paint(ctx, px);
      drawConstruction(ctx, t, tiles[0], px);

      stars.forEach((tile, i) => {
        const k = between(t, FIRST_PROJECT + i - 0.16, FIRST_PROJECT + i + 0.06);
        if (k > 0) whiteStar(ctx, tile, angleAt, k, hues[i], between(t, FIRST_PROJECT + i + 0.08, FIRST_PROJECT + i + 0.24));
      });
      if (guest > 0) whiteStar(ctx, tiles.find((q) => q.role === "empty")!, angleAt, guest);

      const named = between(t, 3.08, 3.2) * (1 - between(t, 3.62, 3.72));
      if (named > 0) {
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#fff";
        const size = Math.max(11 * px, 0.33);
        const tight = size > 0.5; // tiny screens: the logo alone, names would touch the lines
        ctx.font = `600 ${size}px ${font}`;
        for (const tile of tiles) {
          if (tile.role !== "tool") continue;
          const shown = named * between(drawn(tile, t), 0.7, 1);
          const logo = logos[tile.tool];
          if (logo) {
            // white first; its own colour comes on the moment the star closes
            const lit = still ? 1 : between(t, 3.18 + tile.tool * 0.06, 3.25 + tile.tool * 0.06);
            const side = tight ? 1.4 : 1.02;
            ctx.save();
            ctx.translate(tile.x - side / 2, tile.y - (tight ? 0 : 0.36) - side / 2);
            ctx.scale(side / 24, side / 24);
            ctx.fillStyle = "#fff";
            ctx.globalAlpha = shown * (1 - lit);
            if (lit < 1) ctx.fill(logo.path);
            ctx.fillStyle = logo.color;
            ctx.globalAlpha = shown * lit;
            if (lit > 0) ctx.fill(logo.path);
            ctx.restore();
          }
          if (tight && logo) continue;
          ctx.globalAlpha = shown;
          const words = labels[tile.tool]?.split(" ") ?? [];
          words.forEach((s, i) => ctx.fillText(s, tile.x, tile.y + (logos[tile.tool] ? 0.5 : 0) + i * size * 1.05));
        }
        ctx.globalAlpha = 1;
      }

      // behind the text the pattern goes on, very faint
      const veil = t < 2 ? 1 - between(t, 0.8, 1) : between(t, 3.6, 3.72) * (1 - between(t, finale - 0.12, finale + 0.12));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (veil > 0) {
        const low = ruleAt(w, h);
        const g = w < 768 ? ctx.createLinearGradient(0, h * (low - 0.07), 0, h * (low + 0.01)) : ctx.createLinearGradient(w * 0.56, 0, w * 0.44, 0);
        g.addColorStop(0, "rgb(0 0 0 / 0)");
        g.addColorStop(1, "rgb(0 0 0 / 0.87)");
        ctx.globalAlpha = veil;
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.globalAlpha = 1;
      }
      drawTie(ctx, t, projects, w, h, left, cam);
      drawMeasures(ctx, t, cam, w, h, font, angleAt);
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
  }, [names, palette]);

  return (
    <div ref={root} className="relative">
      {/* first, so its negative margin does not collapse with the one that pulls the chapters up */}
      <StoryProgress ref={progress} label={progressLabel} chapters={links} />
      <div aria-hidden className="stage pointer-events-none sticky top-16 z-0">
        <canvas ref={canvasRef} className="block h-full w-full" />
      </div>
      <div className="stage-pull relative z-10">{children}</div>
    </div>
  );
}
