"use client";

import { useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { personal } from "@/data/personal";
import type { Dictionary } from "@/data/translations";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/MagneticLink";
import { TextReveal } from "@/components/animations/TextReveal";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

type CopyState = "idle" | "copied" | "fallback";

export function Contact({ dict }: { dict: Dictionary }) {
  const c = dict.contact;
  const emailRef = useRef<HTMLAnchorElement>(null);
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<number | undefined>(undefined);

  const flash = (s: CopyState) => {
    setState(s);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2600);
  };

  const copy = async () => {
    try {
      if (!navigator.clipboard) throw new Error("clipboard unavailable");
      await navigator.clipboard.writeText(personal.email);
      flash("copied");
    } catch {
      // Select the address so the visitor can copy it manually.
      const el = emailRef.current;
      if (el) {
        const range = document.createRange();
        range.selectNodeContents(el);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      }
      flash("fallback");
    }
  };

  return (
    <section id="contact" className="theme-ink relative overflow-hidden pb-24 pt-8 md:pb-36">
      <div className="container-x relative">
        <SectionLabel>{c.label}</SectionLabel>
        <TextReveal as="h2" text={c.headline} mode="chars" className="display mt-8 max-w-[13ch]" />

        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12">
          <ScrollReveal className="md:col-span-5">
            <p className="max-w-md text-fg-2 md:text-lg">{c.text}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <Button label={c.cta} href={`mailto:${personal.email}`} />
              </Magnetic>
              <button
                type="button"
                onClick={copy}
                className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 text-sm text-fg-2 transition-colors hover:text-fg"
              >
                {state === "copied" ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
                {state === "copied" ? c.copied : c.copy}
              </button>
            </div>
            <p role="status" aria-live="polite" className="mt-3 min-h-5 text-sm text-fg-2">
              {state === "copied" ? c.copied : state === "fallback" ? c.copyFallback : ""}
            </p>
          </ScrollReveal>

          <ScrollReveal className="md:col-span-7 md:col-start-6" delay={0.1}>
            <dl className="border-t border-line">
              <div className="border-b border-line py-6">
                <dt className="label">{c.email}</dt>
                <dd className="mt-3">
                  <a ref={emailRef} href={`mailto:${personal.email}`} data-cursor="Write" className="group relative inline-block break-all font-serif text-[clamp(1.6rem,4.2vw,4.4rem)] leading-none tracking-[-0.02em]">
                    {personal.email}
                    <span aria-hidden className="absolute -bottom-1 left-0 h-[3px] w-full origin-left scale-x-0 bg-accent transition-transform duration-700 [transition-timing-function:var(--ease)] group-hover:scale-x-100" />
                  </a>
                </dd>
              </div>
              <div className="border-b border-line py-6">
                <dt className="label">{c.github}</dt>
                <dd className="mt-3">
                  <a href={personal.github} target="_blank" rel="noopener noreferrer" data-cursor="Open" className="group relative inline-block break-all font-serif text-[clamp(1.6rem,4.2vw,4.4rem)] leading-none tracking-[-0.02em]">
                    github.com/alibek-developer
                    <span aria-hidden className="absolute -bottom-1 left-0 h-[3px] w-full origin-left scale-x-0 bg-accent transition-transform duration-700 [transition-timing-function:var(--ease)] group-hover:scale-x-100" />
                  </a>
                </dd>
              </div>
            </dl>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
