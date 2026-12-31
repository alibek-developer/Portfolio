"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { prefersReducedMotion, registerGsap } from "@/lib/animations";
import type { Dictionary } from "@/data/translations";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextReveal } from "@/components/animations/TextReveal";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

registerGsap();

export function Experience({ dict }: { dict: Dictionary }) {
  const root = useRef<HTMLElement>(null);
  const e = dict.experience;

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo("[data-line]", { scaleY: 0 }, { scaleY: 1, ease: "none", transformOrigin: "top", scrollTrigger: { trigger: "[data-timeline]", start: "top 70%", end: "bottom 60%", scrub: true } });
    },
    { scope: root, dependencies: [] },
  );

  return (
    <section ref={root} id="experience" className="py-24 md:py-36">
      <div className="container-x grid gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <SectionLabel>{e.label}</SectionLabel>
          <TextReveal as="h2" text={e.headline} mode="chars" className="h2 mt-8" />
          <p className="mt-8 max-w-sm text-fg-2 md:text-lg">{e.intro}</p>
        </div>

        <ol data-timeline className="relative md:col-span-6 md:col-start-7">
          <span aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-line" />
          <span aria-hidden data-line className="absolute bottom-0 left-0 top-0 w-px origin-top bg-accent" />
          {e.items.map((item) => (
            <li key={item.year} className="relative pb-16 pl-8 last:pb-0 md:pl-12">
              <span aria-hidden className="absolute -left-[5px] top-4 size-2.5 rounded-full bg-accent" />
              <ScrollReveal y={30}>
                <p className="font-serif text-[clamp(3.5rem,7vw,7rem)] leading-none tracking-[-0.03em]">{item.year}</p>
                <h3 className="mt-4 text-xl font-medium">{item.title}</h3>
                <p className="mt-2 max-w-md text-fg-2">{item.text}</p>
              </ScrollReveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
