"use client";

import { useRef, type ElementType } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { EASE, prefersReducedMotion, registerGsap } from "@/lib/animations";
import { onIntroDone } from "@/lib/intro";
import { parseRich } from "@/lib/rich";
import { cn } from "@/lib/utils";

registerGsap();

type Props = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "div" | "span";
  /** chars: letters rise from a mask. words: same, by word. scrub: words brighten as you scroll. */
  mode?: "chars" | "words" | "scrub";
  className?: string;
  delay?: number;
  /** Hold the animation until the preloader has finished (hero only). */
  waitForIntro?: boolean;
};

/** Text with `*accent*` markers; content is fully visible without JS or under reduced motion. */
export function TextReveal({ text, as = "div", mode = "chars", className, delay = 0, waitForIntro = false }: Props) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as as ElementType;

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;
      let unsubscribe: (() => void) | undefined;

      const split = SplitText.create(el, {
        type: mode === "chars" ? "lines,chars" : "lines,words",
        mask: mode === "scrub" ? undefined : "lines",
        linesClass: "split-line",
        autoSplit: true,
        aria: "auto",
        onSplit(self) {
          const targets = mode === "chars" ? self.chars : self.words;
          if (mode === "scrub") {
            gsap.set(targets, { opacity: 0.16 });
            return gsap.to(targets, {
              opacity: 1,
              ease: "none",
              stagger: 0.1,
              scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 55%", scrub: true },
            });
          }
          const tween = gsap.from(targets, {
            yPercent: 110,
            duration: 1.1,
            ease: EASE,
            delay,
            stagger: mode === "chars" ? 0.025 : 0.06,
            paused: waitForIntro,
            scrollTrigger: waitForIntro ? undefined : { trigger: el, start: "top 88%", once: true },
          });
          if (waitForIntro) unsubscribe = onIntroDone(() => tween.play());
          return tween;
        },
      });

      return () => {
        unsubscribe?.();
        split.revert();
      };
    },
    { scope: ref, dependencies: [text, mode, waitForIntro, delay] },
  );

  return (
    <Tag ref={ref} className={cn(className)}>
      {parseRich(text).map((s, i) =>
        s.accent ? (
          <span key={i} className="accent">
            {s.text}
          </span>
        ) : (
          <span key={i}>{s.text}</span>
        ),
      )}
    </Tag>
  );
}
