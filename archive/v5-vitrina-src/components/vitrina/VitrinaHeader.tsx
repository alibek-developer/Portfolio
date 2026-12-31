import { vitrina } from "@/data/vitrina";
import { localePath, type Lang } from "@/lib/i18n";
import { DesignSwitch } from "@/components/layout/DesignSwitch";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";

export function VitrinaHeader({ lang, path, home }: { lang: Lang; path: string; home?: boolean }) {
  const d = vitrina[lang], to = (id: string) => (home ? `#${id}` : `${localePath(lang, "/vitrina")}#${id}`);
  return (
    <header className="v-header">
      <a href={home ? "#top" : localePath(lang, "/vitrina")} className="v-logo">Alibek</a>
      <DesignSwitch lang={lang} current="vitrina" />
      <nav aria-label={lang === "uz" ? "Asosiy" : "Main"} className="v-nav">
        <a href={to("work")}>{d.nav.work}</a>
        <a href={to("services")} className="v-wide">{d.nav.services}</a>
        <a href={to("contact")}>{d.nav.contact}</a>
        <LanguageSwitcher lang={lang} path={path} label={lang === "uz" ? "Til" : "Language"} />
      </nav>
    </header>
  );
}
