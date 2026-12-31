"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { clamp, between } from "@/lib/vitrina";
import type { ScreenInfo, VitrinaScene } from "./scene";

/** Pins the 3D street behind the chapters and drives it with scroll. Without WebGL the text still tells the story. */
export function VitrinaStage({ screens, open, anchors, children }: { screens: ScreenInfo[]; open: string; /** link targets, placed along the scroll */ anchors: ReactNode; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const data = JSON.stringify(screens);

  useEffect(() => {
    const el = root.current, cv = canvas.current;
    if (!el || !cv) return;
    const chapters = Array.from(el.querySelectorAll<HTMLElement>("[data-chapter]"));
    const last = chapters.length - 1, motion = window.matchMedia("(prefers-reduced-motion: reduce)"), pointer = { x: 0, y: 0 };
    let scene: VitrinaScene | null = null, raf = 0, t = -1, then = 0, gone = false, seen = true, late = 0, count = 0;

    const goal = () => {
      const r = el.getBoundingClientRect();
      return clamp(-r.top / (r.height - window.innerHeight)) * last;
    };
    const loop = (now: number) => {
      raf = seen ? requestAnimationFrame(loop) : 0;
      const dt = Math.min(0.1, (now - then) / 1000), g = goal();
      if (scene && then) {
        // judge speed over a second at a time, ignoring tab switches
        count++;
        late += now - then < 200 ? now - then : 0;
        if (count === 45) {
          if (late / count > 27) scene.ease();
          count = late = 0;
        }
      }
      then = now;
      t = t < 0 || motion.matches ? (motion.matches ? Math.round(g) : g) : t + (g - t) * (1 - Math.exp(-dt * 6));
      chapters.forEach((c, i) => {
        const a = (i === 0 ? 1 : between(t, i - 0.36, i - 0.12)) * (i === last ? 1 : 1 - between(t, i + 0.32, i + 0.54));
        c.style.opacity = a.toFixed(3);
        c.style.transform = `translateY(${((i > t ? 1 : -1) * (1 - a) * 22).toFixed(1)}px)`;
        c.style.pointerEvents = a > 0.5 ? "auto" : "none";
      });
      scene?.render(t, now / 1000, dt, pointer, motion.matches);
    };
    raf = requestAnimationFrame(loop);

    const fit = new ResizeObserver(() => scene?.resize(cv.clientWidth, cv.clientHeight));
    fit.observe(cv);
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen && !raf) raf = requestAnimationFrame(loop);
    });
    io.observe(el);
    const move = (e: PointerEvent) => {
      pointer.x = e.clientX / window.innerWidth - 0.5;
      pointer.y = e.clientY / window.innerHeight - 0.5;
    };
    // a focused link brings its own chapter into view
    const focus = (e: FocusEvent) => {
      const i = chapters.findIndex((c) => c.contains(e.target as Node));
      if (i >= 0 && Math.abs(goal() - i) > 0.4) window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top + (i / last) * (el.offsetHeight - window.innerHeight) });
    };
    window.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("focusin", focus);

    Promise.all([import("./scene"), document.fonts.ready])
      .then(([m]) => {
        if (gone) return;
        scene = new m.VitrinaScene(cv, JSON.parse(data), open, getComputedStyle(cv).fontFamily);
        scene.resize(cv.clientWidth, cv.clientHeight);
        cv.dataset.ready = "";
      })
      .catch((e) => console.warn("3D scene unavailable:", e));

    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      fit.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", move);
      el.removeEventListener("focusin", focus);
      scene?.dispose();
    };
  }, [data, open]);

  return (
    <div ref={root} className="v-story">
      <div className="v-pin">
        <canvas ref={canvas} aria-hidden className="v-canvas" />
        <div aria-hidden className="v-shade" />
        {children}
      </div>
      {anchors}
    </div>
  );
}
