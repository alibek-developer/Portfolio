"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { finishIntro } from "@/lib/intro";

const SEEN_KEY = "alibek-intro-seen";

/** Ink curtain with a big serif counter. Skipped for reduced motion and repeat visits; always self-releases after 4s. */
export function Preloader() {
  const [visible, setVisible] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {}

    const release = () => {
      document.documentElement.style.overflow = "";
      finishIntro();
      setVisible(false);
    };
    if (reduced || seen || !rootRef.current) {
      release();
      return;
    }

    document.documentElement.style.overflow = "hidden";
    const failsafe = window.setTimeout(release, 4000);
    const state = { p: 0 };
    const root = rootRef.current;
    const tl = gsap.timeline();
    tl.fromTo(root.querySelectorAll("[data-fade]"), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: "expo.out", stagger: 0.08 }, 0)
      .to(state, {
        p: 100,
        duration: 1.4,
        ease: "power2.inOut",
        onUpdate: () => {
          if (pctRef.current) pctRef.current.textContent = String(Math.round(state.p));
          if (barRef.current) barRef.current.style.transform = `scaleX(${state.p / 100})`;
        },
      }, 0)
      .add(() => {
        try {
          sessionStorage.setItem(SEEN_KEY, "1");
        } catch {}
        finishIntro();
      }, 1.75)
      .to(root, { yPercent: -100, duration: 0.95, ease: "expo.inOut" }, 1.65)
      .add(() => {
        window.clearTimeout(failsafe);
        release();
      });

    return () => {
      window.clearTimeout(failsafe);
      tl.kill();
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (!visible) return null;
  return (
    <>
      <noscript>
        <style>{".preloader{display:none!important}"}</style>
      </noscript>
      <div ref={rootRef} className="preloader theme-ink fixed inset-0 z-[100] flex flex-col justify-between bg-bg p-[var(--gutter)] text-fg" role="status" aria-label="Loading">
        <div data-fade aria-hidden className="label flex justify-between">
          <span>Alibek®</span>
          <span>Software Engineer</span>
        </div>
        <div aria-hidden>
          <div data-fade className="flex items-end gap-3 font-serif leading-[0.8]">
            <span ref={pctRef} className="text-[clamp(7rem,30vw,28rem)] tabular-nums tracking-[-0.04em]">0</span>
            <span className="pb-[2vw] text-[clamp(1.5rem,5vw,4rem)] text-accent">%</span>
          </div>
          <span className="relative mt-6 block h-px w-full bg-line">
            <span ref={barRef} className="absolute inset-0 origin-left scale-x-0 bg-accent" />
          </span>
        </div>
      </div>
    </>
  );
}
