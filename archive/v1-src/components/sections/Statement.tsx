"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { prefersReducedMotion, registerGsap } from "@/lib/animations";
import type { Dictionary } from "@/data/translations";
import { TextReveal } from "@/components/animations/TextReveal";

registerGsap();

export function Statement({ dict }: { dict: Dictionary }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo("[data-drift]", { xPercent: 4 }, { xPercent: -28, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
    },
    { scope: root, dependencies: [] },
  );

  return (
    <section ref={root} id="statement" aria-label="Statement" className="overflow-hidden py-24 md:py-40">
      <div className="container-x">
        {dict.statement.lines.map((line, i) => (
          <TextReveal key={i} as="p" mode="scrub" text={line} className="text-[clamp(1.75rem,5vw,5.75rem)] font-normal leading-[1.1] tracking-[-0.03em]" />
        ))}
      </div>
      <div aria-hidden className="mt-20 select-none whitespace-nowrap md:mt-32">
        <div data-drift className="flex gap-12 text-[clamp(3.5rem,11vw,12rem)] font-medium leading-none tracking-tighter text-transparent [-webkit-text-stroke:1px_var(--line)]">
          {[0, 1, 2].map((i) => (
            <span key={i}>ALIBEK — {dict.footer.role.toUpperCase()} —</span>
          ))}
        </div>
      </div>
    </section>
  );
}
