"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowDown } from "lucide-react";
import { prefersReducedMotion, registerGsap, scrollToId } from "@/lib/animations";
import { onIntroDone } from "@/lib/intro";
import { personal } from "@/data/personal";
import type { Dictionary } from "@/data/translations";
import { TextReveal } from "@/components/animations/TextReveal";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/MagneticLink";
import { SceneFallback } from "@/components/three/SceneFallback";

registerGsap();

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false, loading: () => <SceneFallback /> });

export function Hero({ dict }: { dict: Dictionary }) {
  const root = useRef<HTMLElement>(null);
  const h = dict.hero;

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const items = gsap.utils.toArray<HTMLElement>("[data-hero-item]");
      gsap.set(items, { autoAlpha: 0, y: 24 });
      const off = onIntroDone(() => gsap.to(items, { autoAlpha: 1, y: 0, duration: 1.1, ease: "expo.out", stagger: 0.08, delay: 0.5 }));

      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to("[data-hero-scene]", { scale: 0.72, opacity: 0.25, ease: "none", scrollTrigger: st });
      gsap.to("[data-hero-copy]", { yPercent: -18, ease: "none", scrollTrigger: st });
      return off;
    },
    { scope: root, dependencies: [] },
  );

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToId(id);
  };

  return (
    <section ref={root} id="home" className="relative flex min-h-svh flex-col justify-between overflow-hidden pb-8 pt-24 md:pb-10 md:pt-28">
      <div data-hero-scene className="absolute inset-0 will-change-transform">
        <div aria-hidden className="glow right-[-12vw] top-[48%] size-[80vw] -translate-y-1/2 md:right-[-8vw] md:size-[62vw]" />
        <HeroScene />
      </div>

      <div className="container-x relative z-10 flex w-full items-start justify-between gap-6 text-xs uppercase tracking-[0.14em] text-fg-2">
        <p data-hero-item>{h.role}</p>
        <p data-hero-item className="hidden sm:block">{h.experience}</p>
        <p data-hero-item>{h.location}</p>
      </div>

      <div data-hero-copy className="container-x relative z-10 w-full">
        <h1 className="max-w-[16ch] text-[clamp(2.25rem,6vw,6.75rem)] font-normal leading-[0.98] tracking-[-0.035em] md:max-w-[15ch]">
          <TextReveal text={h.headline[0]} as="span" mode="chars" waitForIntro className="block" />
          <TextReveal text={h.headline[1]} as="span" mode="chars" waitForIntro delay={0.15} className="block" />
        </h1>

        <div className="mt-8 flex flex-col gap-8 md:mt-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-md">
            <p data-hero-item className="text-base text-fg-2 md:text-lg">{h.support}</p>
            <div data-hero-item className="mt-6 flex flex-wrap gap-3">
              <Magnetic>
                <Button label={h.ctaPrimary} href="#work" onClick={go("work")} />
              </Magnetic>
              <Magnetic>
                <Button label={h.ctaSecondary} href="#contact" onClick={go("contact")} variant="ghost" />
              </Magnetic>
            </div>
          </div>

          <div data-hero-item className="flex items-center gap-8 text-sm text-fg-2">
            <a href={personal.github} target="_blank" rel="noopener noreferrer" className="py-2 transition-colors hover:text-fg">GitHub</a>
            <a href={`mailto:${personal.email}`} className="py-2 transition-colors hover:text-fg">Email</a>
            <span className="hidden items-center gap-2 text-xs uppercase tracking-[0.14em] md:flex">
              {h.scroll}
              <ArrowDown aria-hidden className="size-3.5 animate-bounce [animation-duration:2.2s]" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
