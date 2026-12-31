import { localePath, type Lang } from "@/lib/i18n";
import { personal } from "@/data/personal";
import { BrandIcon } from "@/components/ui/BrandIcon";
import type { Dictionary } from "@/data/translations";

export function Footer({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const link = "py-2 hover:underline underline-offset-4";
  return (
    <footer className="relative border-t border-line bg-bg py-6 text-base text-fg">
      <div className="container-x flex flex-wrap items-center justify-between gap-x-10 gap-y-2">
        <p>© {new Date().getFullYear()} Alibek</p>
        <nav aria-label={dict.a11y.footerNav} className="flex flex-wrap gap-x-7">
          <a href={localePath(lang, "/#work")} className={link}>{dict.nav.work}</a>
          <a href={localePath(lang, "/#about")} className={link}>{dict.nav.about}</a>
          <a href={personal.github} target="_blank" rel="noopener noreferrer" className={`${link} inline-flex items-center gap-2`}><BrandIcon name="GitHub" mono className="size-5" />GitHub</a>
          <a href="#main" className={link}>{dict.a11y.backToTop}</a>
        </nav>
      </div>
    </footer>
  );
}
