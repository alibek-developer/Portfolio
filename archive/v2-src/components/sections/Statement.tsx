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
      gsap.fromTo("[data-drift]", { xPercent: 4 }, { xPercent: -30, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="statement" aria-label="Statement" className="theme-ink overflow-hidden py-28 md:py-44">
      <div className="container-x">
        {dict.statement.lines.map((line, i) => (
          <TextReveal key={i} as="p" mode="scrub" text={line} className="font-serif text-[clamp(2rem,6.2vw,6.8rem)] leading-[1.02] tracking-[-0.025em]" />
        ))}
      </div>
      <div aria-hidden className="mt-20 select-none whitespace-nowrap md:mt-32">
        <div data-drift className="flex gap-12 font-serif text-[clamp(4rem,13vw,14rem)] leading-none tracking-[-0.03em] text-transparent [-webkit-text-stroke:1px_var(--fg-3)]">
          {[0, 1, 2].map((i) => (
            <span key={i}>Alibek ✦ {dict.footer.role} ✦</span>
          ))}
        </div>
      </div>
    </section>
  );
}
