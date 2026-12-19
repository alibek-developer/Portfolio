"use client";

import { useRef } from "react";
import gsap from "gsap";
import { registerGsap } from "@/lib/animations";

registerGsap();

/** Skill label that scrambles back into place on hover (skipped for reduced motion). */
export function TechItem({ label }: { label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const scramble = () => {
    if (!ref.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.to(ref.current, { duration: 0.7, scrambleText: { text: label, chars: "01", speed: 0.7 }, overwrite: true });
  };
  return (
    <li onPointerEnter={scramble} onFocus={scramble} className="group flex items-center justify-between border-b border-line py-5 text-2xl tracking-tight transition-colors hover:text-fg md:text-4xl">
      <span ref={ref} className="text-fg-2 transition-colors group-hover:text-fg">
        {label}
      </span>
      <span aria-hidden className="size-2 rounded-full bg-fg-3 transition-all duration-500 group-hover:scale-150 group-hover:bg-fg" />
    </li>
  );
}
