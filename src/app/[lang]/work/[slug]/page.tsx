import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { LANGS, getDictionary, isLang, localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { getProject, getPublishedProjects } from "@/data/projects";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProjectHero } from "@/components/projects/ProjectHero";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

type Params = Promise<{ lang: string; slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.flatMap((lang) => getPublishedProjects().map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = isLang(lang) ? getProject(slug) : undefined;
  if (!project || !isLang(lang)) return {};
  return pageMetadata(lang, `/work/${slug}`, `${project.name} — Alibek`, project.description[lang]);
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const project = getProject(slug);
  if (!project) notFound();

  const dict = getDictionary(lang);
  const d = dict.project;
  const published = getPublishedProjects();
  const next = published.length > 1 ? published[(published.findIndex((p) => p.slug === slug) + 1) % published.length] : undefined;
  const path = `/work/${slug}`;
  const hasLive = project.showLive && project.liveUrl;

  return (
    <>
      <Navbar lang={lang} dict={dict} path={path} />
      <main id="main">
        <ProjectHero project={project} lang={lang} dict={dict} />

        <section className="border-t border-line py-20 md:py-32">
          <div className="container-x grid gap-16 md:grid-cols-12">
            <ScrollReveal className="md:col-span-5">
              <h2 className="label">{d.overview}</h2>
              <p className="lead mt-6">{project.description[lang]}</p>
            </ScrollReveal>

            <div className="space-y-14 md:col-span-6 md:col-start-7">
              {project.features && (
                <ScrollReveal>
                  <h2 className="label">{d.features}</h2>
                  <ul className="mt-4 border-t border-line">
                    {project.features[lang].map((f) => (
                      <li key={f} className="border-b border-line py-5 text-lg">
                        {f}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs text-fg-3">{d.fromReadme}</p>
                </ScrollReveal>
              )}

              <ScrollReveal>
                <h2 className="label">{d.stack}</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((t) => (
                    <li key={t} className="rounded-full border border-line px-4 py-2 text-sm text-fg-2">
                      {t}
                    </li>
                  ))}
                </ul>
              </ScrollReveal>

              <ScrollReveal>
                <h2 className="label">{d.links}</h2>
                <div className="mt-4 flex flex-wrap gap-3">
                  {project.github && <Button label={dict.work.github} href={project.github} external />}
                  {hasLive && <Button label={dict.work.live} href={project.liveUrl!} external variant="ghost" />}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <ProjectGallery project={project} lang={lang} />

        <section className="border-t border-line py-16 md:py-24">
          <div className="container-x flex flex-wrap items-center justify-between gap-8">
            <Button label={d.backToWork} href={localePath(lang, "/#work")} variant="ghost" />
            {next && (
              <Link href={localePath(lang, `/work/${next.slug}`)} className="group flex items-center gap-4 text-3xl font-medium tracking-tight md:text-5xl">
                <span>
                  <span className="label block">{d.nextProject}</span>
                  {next.name}
                </span>
                <ArrowUpRight aria-hidden className="size-8 transition-transform duration-500 group-hover:rotate-45" />
              </Link>
            )}
          </div>
        </section>
      </main>
      <Footer lang={lang} dict={dict} path={path} />
    </>
  );
}
