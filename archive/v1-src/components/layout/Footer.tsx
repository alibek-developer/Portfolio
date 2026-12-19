"use client";

import { ArrowUp } from "lucide-react";
import { scrollToId, scrollToTop } from "@/lib/animations";
import { localePath, type Lang } from "@/lib/i18n";
import { personal } from "@/data/personal";
import type { Dictionary } from "@/data/translations";
import { TextReveal } from "@/components/animations/TextReveal";

const LINKS = [
  { id: "about", key: "about" },
  { id: "work", key: "work" },
  { id: "contact", key: "contact" },
] as const;

export function Footer({ lang, dict, path }: { lang: Lang; dict: Dictionary; path: string }) {
  const isHome = path === "/";
  return (
    <footer className="border-t border-line pb-8 pt-16 md:pt-24">
      <div className="container-x">
        <TextReveal as="p" text="ALIBEK" mode="chars" className="text-fg/90 text-[clamp(4rem,26vw,28rem)] font-medium leading-[0.8] tracking-[-0.04em]" />

        <div className="mt-14 flex flex-col gap-10 md:mt-20 md:flex-row md:items-end md:justify-between">
          <p className="text-sm text-fg-2">
            ALIBEK · {dict.footer.role}
          </p>

          <nav aria-label={dict.a11y.mainNav} className="flex flex-wrap gap-x-8 gap-y-1 text-sm">
            {LINKS.map((l) => (
              <a
                key={l.id}
                href={isHome ? `#${l.id}` : localePath(lang, `/#${l.id}`)}
                onClick={(e) => {
                  if (!isHome) return;
                  e.preventDefault();
                  scrollToId(l.id);
                }}
                className="py-2 text-fg-2 transition-colors hover:text-fg"
              >
                {dict.nav[l.key]}
              </a>
            ))}
            <a href={personal.github} target="_blank" rel="noopener noreferrer" className="py-2 text-fg-2 transition-colors hover:text-fg">GitHub</a>
            <a href={`mailto:${personal.email}`} className="py-2 text-fg-2 transition-colors hover:text-fg">Email</a>
          </nav>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label={dict.a11y.backToTop}
            className="group flex items-center gap-3 self-start text-sm text-fg-2 transition-colors hover:text-fg md:self-auto"
          >
            {dict.a11y.backToTop}
            <span className="grid size-11 place-items-center rounded-full border border-line transition-colors group-hover:border-fg group-hover:bg-fg group-hover:text-bg">
              <ArrowUp aria-hidden className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5" />
            </span>
          </button>
        </div>

        <p className="mt-12 text-xs text-fg-3">© {new Date().getFullYear()} Alibek</p>
      </div>
    </footer>
  );
}
