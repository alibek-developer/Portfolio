"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/animations";

/** Small dot that follows the pointer and grows into a label over `[data-cursor]` elements. Fine pointers only; the native cursor stays. */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = dot.current;
    if (!el || prefersReducedMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    gsap.set(el, { xPercent: -50, yPercent: -50 });
    const x = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      el.style.opacity = "1";
      x(e.clientX);
      y(e.clientY);
      const target = (e.target as Element | null)?.closest?.("[data-cursor]") as HTMLElement | null;
      const label = target?.dataset.cursor ?? "";
      if (text.current) text.current.textContent = label;
      gsap.to(el, { width: label ? 84 : 12, height: label ? 84 : 12, duration: 0.4, ease: "expo.out", overwrite: "auto" });
    };
    const leave = () => (el.style.opacity = "0");
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={dot} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[95] flex size-3 items-center justify-center rounded-full bg-accent text-[0.7rem] font-medium uppercase tracking-wider text-[#14120f] opacity-0 transition-opacity [mix-blend-mode:normal]">
      <span ref={text} />
    </div>
  );
}
