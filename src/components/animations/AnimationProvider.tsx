"use client";

import { useEffect, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { registerGsap, setLenis } from "@/lib/animations";

registerGsap();

/** One Lenis instance, driven by the GSAP ticker, kept in sync with ScrollTrigger. Skipped for reduced motion. */
export function AnimationProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let instance: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    if (!reduced) {
      instance = new Lenis({ autoRaf: false, lerp: 0.09, smoothWheel: true });
      setLenis(instance);
      instance.on("scroll", ScrollTrigger.update);
      tick = (time: number) => instance?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      if (tick) gsap.ticker.remove(tick);
      instance?.destroy();
      setLenis(null);
    };
  }, []);

  return <>{children}</>;
}
