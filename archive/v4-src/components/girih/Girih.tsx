"use client";

import { useEffect, useRef } from "react";
import { tiling, type Tile } from "@/lib/girih";
import { clamp } from "@/lib/story";
import { cn } from "@/lib/utils";
import { Lines } from "./lines";

/** A band of girih that is laid as you scroll past it. Finished still image under reduced motion. Decorative. */
export function Girih({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let tiles: Tile[] = [];
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      tiles = tiling(w, h, w < 700 ? 27 : Math.min(52, 30 + w / 90));
    };
    const loop = (now: number) => {
      const still = motion.matches;
      const r = canvas.getBoundingClientRect();
      const progress = still ? 1 : clamp((window.innerHeight - r.top) / (window.innerHeight * 0.6 + r.height * 0.5));
      const angleAt = (x: number, y: number) => 1.1 + (still ? 0 : Math.sin(x * 0.005 + y * 0.003 + now / 2000) * 0.09 - 0.26 * (1 - progress));
      ctx.clearRect(0, 0, w, h);
      const lines = new Lines();
      for (const t of tiles) {
        const k = still ? 1 : clamp((progress * 1.7 - (t.x / w) * 0.75 - t.seed * 0.6) / 0.3);
        if (k > 0) lines.tile(t, angleAt, k);
      }
      lines.paint(ctx, 1);
      raf = visible && !still ? requestAnimationFrame(loop) : 0;
    };
    const wake = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    };
    const ro = new ResizeObserver(() => {
      resize();
      wake();
    });
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) wake();
    });
    ro.observe(canvas);
    io.observe(canvas);
    motion.addEventListener("change", wake);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      motion.removeEventListener("change", wake);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={cn("pointer-events-none block w-full", className)} />;
}
