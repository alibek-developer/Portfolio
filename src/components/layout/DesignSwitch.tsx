import Link from "next/link";
import { localePath, type Lang } from "@/lib/i18n";

/** Temporary: lets the owner compare designs. Remove it together with the designs that are not chosen. */
const DESIGNS = [
  { id: "kalit", name: { uz: "Kalit", en: "Key" }, path: "/kalit" },
  { id: "naqsh", name: { uz: "Naqsh", en: "Naqsh" }, path: "/" },
] as const;

export function DesignSwitch({ lang, current }: { lang: Lang; current: (typeof DESIGNS)[number]["id"] }) {
  return (
    <nav aria-label={lang === "uz" ? "Dizaynni tanlash" : "Choose a design"} className="design-switch">
      {DESIGNS.map((d, i) => (
        <Link key={d.id} href={localePath(lang, d.path)} aria-current={d.id === current ? "true" : undefined}>{i + 1}. {d.name[lang]}</Link>
      ))}
    </nav>
  );
}
