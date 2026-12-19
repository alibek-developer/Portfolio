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
import { LocalTime } from "@/components/ui/LocalTime";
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
      const off = onIntroDone(() => gsap.to(items, { autoAlpha: 1, y: 0, duration: 1.1, ease: "expo.out", stagger: 0.08, delay: 0.55 }));
      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to("[data-hero-scene]", { scale: 0.7, opacity: 0.2, ease: "none", scrollTrigger: st });
      gsap.to("[data-hero-copy]", { yPercent: -14, ease: "none", scrollTrigger: st });
      gsap.to("[data-hero-word]", { yPercent: 12, ease: "none", scrollTrigger: st });
      return off;
    },
    { scope: root },
  );

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToId(id);
  };

  return (
    <section ref={root} id="home" className="relative flex min-h-svh flex-col overflow-hidden pt-24 md:pt-28">
      <div data-hero-scene className="absolute inset-0 will-change-transform">
        <HeroScene />
      </div>

      <div className="container-x label relative z-10 flex w-full items-start justify-between gap-6">
        <p data-hero-item>{h.role}</p>
        <p data-hero-item className="hidden sm:block">{h.experience}</p>
        <p data-hero-item><span className="lg:hidden"><LocalTime label={h.time} /> · </span>{h.location}</p>
      </div>

      <div data-hero-copy className="container-x relative z-10 mt-8 w-full md:mt-14">
        <h1 className="max-w-[17ch] font-serif text-[clamp(2.4rem,5.4vw,6rem)] leading-[0.96] tracking-[-0.03em]">
          <TextReveal text={h.headline[0]} as="span" mode="chars" waitForIntro className="block" />
          <TextReveal text={h.headline[1]} as="span" mode="chars" waitForIntro delay={0.15} className="block" />
        </h1>
      </div>

      <div className="container-x relative z-10 mt-auto flex w-full flex-col gap-8 pb-3 pt-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-sm">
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
        <div data-hero-item className="flex items-center gap-6 text-sm md:pb-3">
          <a href={personal.github} target="_blank" rel="noopener noreferrer" className="py-2 underline underline-offset-4">GitHub</a>
          <a href={`mailto:${personal.email}`} className="py-2 underline underline-offset-4">Email</a>
          <span className="label hidden items-center gap-2 md:flex">
            {h.scroll}
            <ArrowDown aria-hidden className="size-3.5 animate-bounce [animation-duration:2.2s]" />
          </span>
        </div>
      </div>

      <div data-hero-word aria-hidden className="relative z-10 -mb-[1.6vw] select-none whitespace-nowrap text-center font-serif text-[clamp(5rem,23vw,26rem)] leading-[0.76] tracking-[-0.05em]">
        <TextReveal text="Alibek" as="span" mode="chars" waitForIntro delay={0.3} className="block" />
      </div>
    </section>
  );
}
