import Link from "next/link";
import { LANGS, localePath, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Both languages share one page structure, so the scroll position is kept on switch. */
export function LanguageSwitcher({ lang, path, label }: { lang: Lang; path: string; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex items-center">
      {LANGS.map((l) => (
        <Link
          key={l}
          href={localePath(l, path)}
          scroll={false}
          hrefLang={l}
          lang={l}
          aria-current={l === lang ? "true" : undefined}
          className={cn("px-1.5 py-3 uppercase transition-colors", l === lang ? "text-fg underline decoration-brass decoration-2 underline-offset-[6px]" : "text-fg-2 hover:text-fg")}
        >
          {l}
        </Link>
      ))}
    </div>
  );
}
