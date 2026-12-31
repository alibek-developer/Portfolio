import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { LANGS, getDictionary, isLang, localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { getProject, getPublishedProjects } from "@/data/projects";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FlowScreens } from "@/components/projects/FlowScreens";
import { Girih } from "@/components/girih/Girih";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Button } from "@/components/ui/Button";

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
  const next = published.length > 1 ? published[(published.indexOf(project) + 1) % published.length] : undefined;
  const story = project.story && ([[d.task, project.story.task], [d.solution, project.story.solution], [d.result, project.story.result]] as const);

  return (
    <>
      <Navbar lang={lang} dict={dict} path={`/work/${slug}`} />
      <main id="main">
        <section className="container-x py-16 md:py-28">
          <h1 className="h1">{project.name}</h1>
          <p className="mt-4 text-fg-2">{project.category[lang]}{project.year ? `, ${project.year}` : ""}</p>
          <p className="lead mt-10 max-w-[30em]">{project.description[lang]}</p>
          {(project.showGithub || project.showLive) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.showGithub && project.github && <Button label="GitHub" href={project.github} external />}
              {project.showLive && project.liveUrl && <Button label={dict.work.live} href={project.liveUrl} external variant="outline" />}
            </div>
          )}
        </section>
        <Girih className="h-[26vh] min-h-48" />
        {project.flow && (
          <section className="bg-surface py-16 md:py-28">
            <div className="container-x">
              <FlowScreens steps={project.flow[lang]} caption={dict.work.illustrative} />
            </div>
          </section>
        )}
        <section className="container-x py-16 md:py-28">
          <dl>
            {story?.map(([title, text]) => (
              <div key={title} className="grid gap-3 border-t border-line py-9 md:grid-cols-12">
                <dt className="h3 md:col-span-4">{title}</dt>
                <dd className="max-w-[38em] md:col-span-8">{text[lang]}</dd>
              </div>
            ))}
            <div className="grid gap-3 border-y border-line py-9 md:grid-cols-12">
              <dt className="h3 md:col-span-4">{d.stack}</dt>
              <dd className="md:col-span-8">
                <ul className="flex flex-wrap gap-x-9 gap-y-4">
                  {project.technologies.map((n) => <li key={n} className="flex items-center gap-3"><BrandIcon name={n} />{n}</li>)}
                </ul>
              </dd>
            </div>
          </dl>
          {!!project.gallery?.length && (
            <div className="mt-16 grid gap-6 md:grid-cols-2">
              {project.gallery.map((g) => (
                <Image key={g.src} src={g.src} alt={g.alt[lang]} width={1200} height={900} className="h-auto w-full rounded-2xl" />
              ))}
            </div>
          )}
          <div className="mt-14 flex flex-wrap gap-3">
            <Button label={d.backToWork} href={localePath(lang, "/#work")} />
            {next && <Button label={`${d.nextProject}: ${next.name}`} href={localePath(lang, `/work/${next.slug}`)} variant="outline" />}
          </div>
        </section>
      </main>
      <Footer lang={lang} dict={dict} />
    </>
  );
}
