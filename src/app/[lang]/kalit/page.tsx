import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Onest } from "next/font/google";
import { ArrowRight, Browser, DeviceMobile, TelegramLogo } from "@phosphor-icons/react/dist/ssr";
import { DesignSwitch } from "@/components/layout/DesignSwitch";
import { KalitEnd } from "@/components/kalit/KalitEnd";
import { KalitStory } from "@/components/kalit/KalitStory";
import { kalit } from "@/data/kalit";
import { personal } from "@/data/personal";
import { getPublishedProjects } from "@/data/projects";
import { isLang, localePath } from "@/lib/i18n";
import { cutsFor, keyPath } from "@/lib/kalit";
import { pageMetadata } from "@/lib/seo";
import "./kalit.css";

const onest = Onest({ subsets: ["latin", "latin-ext"], variable: "--k-font", display: "swap" });
const ICONS = [Browser, DeviceMobile, TelegramLogo];

type Params = Promise<{ lang: string }>;
export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };
export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  // hidden from search while the designs are being compared
  return isLang(lang) ? { ...pageMetadata(lang, "/kalit", kalit[lang].title, kalit[lang].description), robots: { index: false } } : {};
}
const quotes = (s: string) => s.replace(/([oOgG])'/g, "$1‘").replaceAll("'", "’");

export default async function Kalit({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = kalit[lang];
  return (
    <div id="top" className={`kalit ${onest.variable}`}>
      <header className="k-head">
        <a href="#top" className="k-logo">Alibek</a>
        <DesignSwitch lang={lang} current="kalit" />
        <nav aria-label={lang === "uz" ? "Asosiy" : "Main"}>
          <a href="#ishlar">{d.nav.work}</a>
          <a href="#aloqa">{d.nav.write}</a>
          <span><Link href="/kalit" hrefLang="en" aria-current={lang === "en" || undefined}>EN</Link><Link href="/uz/kalit" hrefLang="uz" aria-current={lang === "uz" || undefined}>UZ</Link></span>
        </nav>
      </header>
      <main id="main">
        <KalitStory pins={d.pins}>
          <section data-chapter>
            <h1 className="k-title">{d.cover.title}</h1>
            <div>
              <p className="k-text">{d.cover.text}</p>
              <p className="k-actions"><a href="#aloqa" className="k-btn">{d.cover.cta}<ArrowRight size={22} aria-hidden /></a><a href="#ishlar" className="k-link">{d.cover.work}</a></p>
            </div>
          </section>
          {d.steps.map((s, i) => (
            <section key={s.title} data-chapter>
              <h2 className="k-title">{s.title}</h2>
              <div>
                <p className="k-text">{s.text}</p>
                {i === 0 && <ul className="k-questions">{d.pins.map((p) => <li key={p}>{p}</li>)}</ul>}
              </div>
            </section>
          ))}
        </KalitStory>

        <section id="ishlar" className="k-work">
          <div className="k-work-head"><h2 className="k-title">{d.work.title}</h2><p className="k-text">{d.work.text}</p></div>
          <ul>
            {getPublishedProjects().map((p) => (
              <li key={p.slug}>
                <Link href={localePath(lang, `/work/${p.slug}`)}>
                  <svg viewBox="-4.7 -3.2 14.8 4.4" aria-hidden><path d={keyPath(cutsFor(p.name))} transform="scale(1 -1)" fillRule="evenodd" /></svg>
                  <span><b>{p.name}</b><small>{quotes(p.category[lang])}</small></span>
                  <ArrowRight size={34} weight="light" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
          <ul className="k-make">{d.make.map(([name, text], i) => { const Icon = ICONS[i]; return <li key={name}><Icon size={34} weight="light" aria-hidden /><b>{name}</b><span>{text}</span></li>; })}</ul>
        </section>
        <KalitEnd d={d} email={personal.email} />
      </main>
      <footer className="k-foot"><span>© {new Date().getFullYear()} Alibek</span><a href="#top">{d.top}</a></footer>
    </div>
  );
}
