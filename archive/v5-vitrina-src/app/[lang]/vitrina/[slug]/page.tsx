import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { getProject, getPublishedProjects } from "@/data/projects";
import { vitrina } from "@/data/vitrina";
import { LANGS, isLang, localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { ScreenArt } from "@/components/vitrina/ScreenArt";
import { VitrinaHeader } from "@/components/vitrina/VitrinaHeader";

type Params = Promise<{ lang: string; slug: string }>;
export const dynamicParams = false;
export const generateStaticParams = () => LANGS.flatMap((lang) => getPublishedProjects().map((p) => ({ lang, slug: p.slug })));

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = getProject(slug);
  return p && isLang(lang) ? { ...pageMetadata(lang, `/vitrina/${slug}`, `${p.name} | Alibek`, p.description[lang]), robots: { index: false } } : {};
}

export default async function VitrinaProject({ params }: { params: Params }) {
  const { lang, slug } = await params;
  const p = getProject(slug);
  if (!isLang(lang) || !p) notFound();
  const d = vitrina[lang], all = getPublishedProjects(), next = all[(all.indexOf(p) + 1) % all.length];
  return (
    <>
      <VitrinaHeader lang={lang} path={`/vitrina/${slug}`} />
      <main id="main" className="v-case">
        <h1 className="v-title v-title-xl">{p.name}</h1>
        <p className="v-kind">{p.category[lang]}{p.year ? `, ${p.year}` : ""}</p>
        <p className="v-lead">{p.description[lang]}</p>
        <figure style={{ boxShadow: `0 0 9rem -1rem ${p.color}55` }}>
          <ScreenArt slug={p.slug} name={p.name} color={p.color} className="v-art" />
        </figure>
        <p className="v-note">{d.drawing}</p>
        <dl>
          {p.story && ([["task", p.story.task], ["solution", p.story.solution], ["result", p.story.result]] as const).map(([k, v]) => (
            <div key={k}><dt>{d.page[k]}</dt><dd>{v[lang]}</dd></div>
          ))}
          <div><dt>{d.page.stack}</dt><dd><ul className="v-stack">{p.technologies.map((n) => <li key={n}><BrandIcon name={n} />{n}</li>)}</ul></dd></div>
        </dl>
        <div className="v-actions">
          <Link href={`${localePath(lang, "/vitrina")}#work`} className="v-btn v-btn-quiet"><ArrowLeft size={22} weight="light" />{d.page.back}</Link>
          {next !== p && <Link href={localePath(lang, `/vitrina/${next.slug}`)} className="v-btn">{d.page.next}: {next.name}<ArrowRight size={22} weight="light" /></Link>}
        </div>
      </main>
    </>
  );
}
