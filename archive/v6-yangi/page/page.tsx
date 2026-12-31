import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Manrope, Onest } from "next/font/google";
import { DesignSwitch } from "@/components/layout/DesignSwitch";
import { Namuna } from "@/components/namuna/Namuna";
import { mailLink, namuna } from "@/data/namuna";
import { personal } from "@/data/personal";
import { getPublishedProjects } from "@/data/projects";
import { isLang, localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import "./namuna.css";

const onest = Onest({ subsets: ["latin", "latin-ext"], variable: "--n-font", display: "swap" });
const manrope = Manrope({ subsets: ["latin", "latin-ext"], variable: "--n-mock", display: "swap" });

type Params = Promise<{ lang: string }>;
export const viewport: Viewport = { themeColor: "#dfe4e7", colorScheme: "light" };
export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  // hidden from search while the designs are being compared
  return isLang(lang) ? { ...pageMetadata(lang, "/yangi", namuna[lang].title, namuna[lang].description), robots: { index: false } } : {};
}

export default async function Yangi({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = namuna[lang];
  return (
    <div className={`namuna ${onest.variable} ${manrope.variable}`}>
      <div aria-hidden className="n-wall"><div className="n-light" /><div className="n-leaf n-leaf-far" /><div className="n-leaf" /></div>
      <header className="n-head">
        <Link href={localePath(lang, "/yangi")} className="n-logo">Alibek</Link>
        <DesignSwitch lang={lang} current="yangi" />
        <div className="n-nav">
          <a href="#ishlar" className="n-wide">{d.nav.work}</a>
          <span className="n-lang"><Link href="/yangi" hrefLang="en" aria-current={lang === "en" || undefined}>EN</Link><Link href="/uz/yangi" hrefLang="uz" aria-current={lang === "uz" || undefined}>UZ</Link></span>
          <a href={mailLink(personal.email, "", d.cta)} className="n-black n-wide">{d.nav.write}</a>
        </div>
      </header>
      <main id="main">
        <Namuna d={d} email={personal.email} />
        <section id="ishlar" className="n-work">
          <h2>{d.work}</h2>
          <ul>{getPublishedProjects().map((p) => <li key={p.slug}><Link href={localePath(lang, `/work/${p.slug}`)}><b>{p.name}</b><span>{p.category[lang].replace(/([oOgG])'/g, "$1‘").replaceAll("'", "’")}</span></Link></li>)}</ul>
        </section>
      </main>
    </div>
  );
}
