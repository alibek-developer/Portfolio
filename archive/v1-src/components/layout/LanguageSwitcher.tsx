"use client";

import { useRouter } from "next/navigation";
import { LANGS, localePath, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ lang, path, label }: { lang: Lang; path: string; label: string }) {
  const router = useRouter();
  return (
    <div role="group" aria-label={label} className="flex items-center gap-1 text-xs font-medium tracking-widest">
      {LANGS.map((l, i) => (
        <span key={l} className="flex items-center gap-1">
          {i > 0 && <span aria-hidden className="text-fg-3">/</span>}
          <a
            href={localePath(l, path)}
            hrefLang={l}
            lang={l}
            aria-current={l === lang ? "true" : undefined}
            onClick={(e) => {
              if (l === lang) return e.preventDefault();
              e.preventDefault();
              router.push(localePath(l, path) + window.location.hash);
            }}
            className={cn("rounded px-1 py-2 uppercase transition-colors", l === lang ? "text-fg" : "text-fg-3 hover:text-fg")}
          >
            {l}
          </a>
        </span>
      ))}
    </div>
  );
}
