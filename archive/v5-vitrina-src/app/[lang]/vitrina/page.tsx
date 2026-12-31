import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Browser, DeviceMobile, TelegramLogo } from "@phosphor-icons/react/dist/ssr";
import { personal } from "@/data/personal";
import { getPublishedProjects } from "@/data/projects";
import { vitrina } from "@/data/vitrina";
import { isLang, localePath } from "@/lib/i18n";
import { FIRST, lastStop } from "@/lib/vitrina";
import { pageMetadata } from "@/lib/seo";
import { VitrinaHeader } from "@/components/vitrina/VitrinaHeader";
import { VitrinaMail } from "@/components/vitrina/VitrinaMail";
import { VitrinaStage } from "@/components/vitrina/VitrinaStage";

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  // hidden from search while the designs are being compared
  return isLang(lang) ? { ...pageMetadata(lang, "/vitrina", vitrina[lang].title, vitrina[lang].description), robots: { index: false } } : {};
}

const ICONS = [Browser, DeviceMobile, TelegramLogo];

export default async function VitrinaHome({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = vitrina[lang], projects = getPublishedProjects(), last = lastStop(projects.length);
  const anchor = (id: string, i: number) => <span id={id} aria-hidden className="v-anchor" style={{ "--i": i } as CSSProperties} />;
  return (
    <>
      <VitrinaHeader lang={lang} path="/vitrina" home />
      <main id="main" style={{ "--last": last } as CSSProperties}>
        <VitrinaStage screens={projects.map(({ slug, name, color }) => ({ slug, name, color }))} open={d.open} anchors={<>{anchor("top", 0)}{anchor("work", FIRST)}{anchor("services", last - 1)}{anchor("contact", last)}</>}>
          <div className="v-text">
            <section data-chapter className="v-chapter">
              <h1 className="v-title v-title-xl">{d.cover.title}</h1>
              <p className="v-lead">{d.cover.text}</p>
              <div className="v-actions">
                <a href="#contact" className="v-btn">{d.cover.cta}<ArrowRight size={22} weight="light" /></a>
                <a href="#work" className="v-btn v-btn-quiet">{d.cover.work}</a>
              </div>
            </section>
            {d.steps.map((s) => (
              <section key={s.title} data-chapter className="v-chapter">
                <h2 className="v-title">{s.title}</h2>
                <p className="v-lead">{s.text}</p>
              </section>
            ))}
            {projects.map((p) => (
              <section key={p.slug} data-chapter className="v-chapter v-project">
                <h2 className="v-title">{p.name}</h2>
                <p className="v-kind">{p.category[lang]}{p.year ? `, ${p.year}` : ""}</p>
                <p className="v-lead">{p.description[lang]}</p>
                <div className="v-actions">
                  <Link href={localePath(lang, `/vitrina/${p.slug}`)} className="v-btn">{d.read}<ArrowRight size={22} weight="light" /></Link>
                </div>
                <p className="v-note">{d.drawing}</p>
              </section>
            ))}
            <section data-chapter className="v-chapter">
              <h2 className="v-title">{d.services.title}</h2>
              <ul className="v-services">
                {d.services.items.map(([name, text], i) => {
                  const Icon = ICONS[i];
                  return (
                    <li key={name}>
                      <Icon size={38} weight="thin" />
                      <div><h3>{name}</h3><p>{text}</p></div>
                    </li>
                  );
                })}
              </ul>
            </section>
            <section data-chapter className="v-chapter">
              <h2 className="v-title">{d.contact.title}</h2>
              <p className="v-lead">{d.contact.text}</p>
              <VitrinaMail email={personal.email} copy={d.contact} />
            </section>
          </div>
        </VitrinaStage>
      </main>
      <footer className="v-footer"><p>© {new Date().getFullYear()} Alibek</p><a href="#top">{lang === "uz" ? "Boshiga qaytish" : "Back to top"}</a></footer>
    </>
  );
}
