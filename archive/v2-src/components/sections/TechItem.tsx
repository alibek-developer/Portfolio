"use client";

import { useRef } from "react";
import gsap from "gsap";
import { prefersReducedMotion, registerGsap } from "@/lib/animations";

registerGsap();

/** Skill row: fills with ink on hover and scrambles its label back into place. */
export function TechItem({ label }: { label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const scramble = () => {
    if (!ref.current || prefersReducedMotion()) return;
    gsap.to(ref.current, { duration: 0.7, scrambleText: { text: label, chars: "01", speed: 0.7 }, overwrite: true });
  };
  return (
    <li onPointerEnter={scramble} onFocus={scramble} className="group -mx-4 flex items-center justify-between border-b border-line px-4 py-4 transition-colors duration-500 hover:bg-fg hover:text-bg md:py-5">
      <span ref={ref} className="font-serif text-4xl leading-none tracking-[-0.02em] md:text-6xl">
        {label}
      </span>
      <span aria-hidden className="size-2.5 rounded-full bg-accent transition-transform duration-500 group-hover:scale-[2]" />
    </li>
  );
}
