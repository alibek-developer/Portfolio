import { localePath, type Lang } from "@/lib/i18n";
import type { Dictionary } from "@/data/translations";
import { DesignSwitch } from "./DesignSwitch";
import { LanguageSwitcher } from "./LanguageSwitcher";

/** `path` is language-neutral: "/" on the home page, "/work/slug" on case studies. */
export function Navbar({ lang, dict, path }: { lang: Lang; dict: Dictionary; path: string }) {
  const href = (id: string) => (path === "/" ? `#${id}` : localePath(lang, `/#${id}`));
  const link = "py-3 transition-colors text-fg-2 hover:text-fg";
  return (
    <header className="sticky top-0 z-50 bg-bg">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-10 focus:rounded-[2px] focus:bg-fg focus:px-4 focus:py-2 focus:text-bg">
        {dict.a11y.skip}
      </a>
      <div className="container-x flex h-16 items-center justify-between text-base">
        <a href={path === "/" ? "#main" : localePath(lang, "/")} className="py-3 font-display text-xl leading-none">Alibek</a>
        <DesignSwitch lang={lang} current="naqsh" />
        <nav aria-label={dict.a11y.mainNav} className="flex items-center gap-5 sm:gap-9">
          <a href={href("work")} className={link}>{dict.nav.work}</a>
          <a href={href("about")} className={`${link} hidden sm:block`}>{dict.nav.about}</a>
          <a href={href("contact")} className={link}>{dict.nav.contact}</a>
          <LanguageSwitcher lang={lang} path={path} label={dict.a11y.language} />
        </nav>
      </div>
    </header>
  );
}
