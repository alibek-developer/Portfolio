"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { finishIntro } from "@/lib/intro";
import { cn } from "@/lib/utils";

const WORD = "ALIBEK".split("");
const SEEN_KEY = "alibek-intro-seen";

/** Short wordmark preloader. Skipped for reduced motion and repeat visits; always self-releases after 4s. */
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
    const letters = rootRef.current.querySelectorAll("[data-letter]");

    const tl = gsap.timeline();
    tl.fromTo(letters, { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: "expo.out", stagger: 0.06 }, 0)
      .to(state, {
        p: 100,
        duration: 1.3,
        ease: "power2.inOut",
        onUpdate: () => {
          const v = Math.round(state.p);
          if (pctRef.current) pctRef.current.textContent = String(v).padStart(3, "0");
          if (barRef.current) barRef.current.style.transform = `scaleX(${state.p / 100})`;
        },
      }, 0)
      .to(letters, { yPercent: -110, duration: 0.6, ease: "expo.in", stagger: 0.03 }, 1.45)
      .add(() => {
        try {
          sessionStorage.setItem(SEEN_KEY, "1");
        } catch {}
        finishIntro();
      }, 1.75)
      .to(rootRef.current, { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, 1.7)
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
      <div ref={rootRef} className={cn("preloader fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg")} role="status" aria-label="Loading">
        <div aria-hidden className="flex overflow-hidden text-[clamp(2.5rem,9vw,7rem)] font-medium leading-none tracking-[0.18em]">
          {WORD.map((c, i) => (
            <span key={i} data-letter className="inline-block">
              {c}
            </span>
          ))}
        </div>
        <div aria-hidden className="absolute inset-x-[var(--gutter)] bottom-10 flex items-end justify-between gap-6 text-xs tracking-widest text-fg-2">
          <span ref={pctRef} className="tabular-nums">000</span>
          <span className="relative h-px flex-1 bg-line">
            <span ref={barRef} className="absolute inset-0 origin-left scale-x-0 bg-fg" />
          </span>
          <span>100</span>
        </div>
      </div>
    </>
  );
}
