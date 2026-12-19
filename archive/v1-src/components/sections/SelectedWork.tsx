"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { registerGsap } from "@/lib/animations";
import { localePath, type Lang } from "@/lib/i18n";
import { getPublishedProjects } from "@/data/projects";
import type { Dictionary } from "@/data/translations";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { TextReveal } from "@/components/animations/TextReveal";
import { DeviceMockup } from "@/components/projects/DeviceMockup";
import { ProjectCard } from "@/components/projects/ProjectCard";

registerGsap();

export function SelectedWork({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [featured, ...rest] = getPublishedProjects();
  const w = dict.work;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // The only pinned section on the site: the mockup grows, then the details arrive.
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: stage.current, start: "top top", end: "+=130%", pin: true, scrub: 0.6, anticipatePin: 1 } });
        tl.fromTo("[data-device]", { scale: 0.56 }, { scale: 1, ease: "power2.inOut", duration: 0.7 }, 0).fromTo("[data-info]", { autoAlpha: 0, y: 48 }, { autoAlpha: 1, y: 0, ease: "power2.out", duration: 0.3 }, 0.6);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  if (!featured) return null;
  const hasLive = featured.showLive && featured.liveUrl;

  return (
    <section ref={root} id="work" className="relative pt-24 md:pt-36">
      <div aria-hidden className="glow -left-[15vw] top-[30rem] size-[60vw]" />
      <div className="container-x relative">
        <SectionLabel>{w.label}</SectionLabel>
        <TextReveal as="h2" text={w.headline} mode="chars" className="h2 mt-8" />
      </div>

      <div ref={stage} className="mt-16 flex items-center md:mt-10 md:h-svh">
        <div className="container-x grid w-full items-center gap-14 md:grid-cols-12">
          <div data-info className="md:col-span-5">
            <p className="label">01 · {featured.category[lang]}</p>
            <h3 className="mt-4 text-[clamp(2.25rem,4.8vw,5rem)] font-normal leading-[1] tracking-[-0.035em]">{featured.name}</h3>
            <p className="mt-6 max-w-md text-fg-2 md:text-lg">{featured.description[lang]}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {featured.technologies.map((t) => (
                <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-fg-2">
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button label={w.viewCase} href={localePath(lang, `/work/${featured.slug}`)} />
              {featured.github && <Button label={w.github} href={featured.github} external variant="ghost" />}
              {hasLive && <Button label={w.live} href={featured.liveUrl!} external variant="ghost" />}
            </div>
          </div>
          <div className="flex justify-center md:col-span-7">
            <DeviceMockup caption={w.illustrative} />
          </div>
        </div>
      </div>

      {rest.length > 0 && (
        <div className="container-x mt-24 pb-10">
          {rest.map((p) => (
            <ProjectCard key={p.slug} project={p} lang={lang} cta={w.viewCase} />
          ))}
        </div>
      )}
    </section>
  );
}
