import Link from "next/link";
import type { CSSProperties } from "react";
import { personal } from "@/data/personal";
import { getPublishedProjects } from "@/data/projects";
import type { Dictionary } from "@/data/translations";
import { localePath, type Lang } from "@/lib/i18n";
import { StoryStage } from "@/components/girih/StoryStage";
import { SCREENS } from "@/components/projects/FlowScreens";
import { Button } from "@/components/ui/Button";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Chapter, Words } from "./Chapter";

const at = (v: number) => ({ "--at": v }) as CSSProperties;

export function Story({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const s = dict.story;
  const [project, ...rest] = getPublishedProjects();
  return (
    <StoryStage tools={s.tools.names}>
      <Chapter id="top" length={1.8}>
        <div className="chapter-text">
          <h1 className="name -ml-[0.04em]">Alibek</h1>
          <p className="lead mt-6 max-w-[24ch] md:mt-10">{s.cover.text}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button label={s.cover.start} href="#start" />
            <Button label={s.cover.contact} href="#contact" variant="outline" />
          </div>
        </div>
      </Chapter>

      <Chapter id="start" anchor={0.05} length={2.8}>
        <div className="chapter-text">
          <h2 className="name">{s.first.year}</h2>
          <Words text={s.first.text} className="lead mt-6 max-w-[22em] md:mt-10 md:max-w-[17em]" />
        </div>
      </Chapter>

      <Chapter id="tools" anchor={0.05} length={2.8}>
        <div className="chapter-text">
          <h2 className="h1 max-w-[9ch]">{s.tools.title}</h2>
          <Words text={s.tools.text} className="lead mt-6 max-w-[22em] md:mt-8 md:max-w-[17em]" />
          <ul className="sr-only">{s.tools.names.map((n) => <li key={n}>{n}</li>)}</ul>
        </div>
      </Chapter>

      {project && (
        <Chapter id="work" anchor={0.04} length={4.4} steps>
          <div aria-hidden className="phone">
            {SCREENS.map((screen, i) => <div key={i} data-screen={i} className="phone-screen">{screen}</div>)}
          </div>
          <div className="chapter-text">
            <p className="font-display text-2xl leading-none text-brass md:text-4xl">{project.year}</p>
            <h2 className="h1 mt-1 md:mt-2">{project.name}</h2>
            <p className="mt-3 max-w-[32em] max-md:text-base md:mt-6">{project.description[lang]}</p>
            {project.flow && (
              <ol className="steps mt-4 md:mt-8">
                {project.flow[lang].map((step, i) => <li key={step} data-screen={i}>{step}</li>)}
              </ol>
            )}
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 md:mt-8">
              <Button label={s.work.read} href={localePath(lang, `/work/${project.slug}`)} />
              <p className="text-sm text-fg-2">{dict.work.illustrative}</p>
            </div>
          </div>
        </Chapter>
      )}

      <Chapter id="about" anchor={0.45} length={2.8}>
        <div className="chapter-text">
          <h2 className="h1 max-w-[10ch]">{s.today.title}</h2>
          <Words text={s.today.text} className="lead mt-6 max-w-[24em] md:mt-8 md:max-w-[18em]" />
          {rest.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-x-6">
              {rest.map((p) => (
                <li key={p.slug}><Link href={localePath(lang, `/work/${p.slug}`)} className="py-2 underline decoration-brass underline-offset-4">{p.name}</Link></li>
              ))}
            </ul>
          )}
        </div>
      </Chapter>

      <Chapter id="contact" anchor={1} length={3}>
        <div className="container-x m-auto flex flex-col items-center text-center">
          <h2 className="h1 arrive max-w-[13ch]" style={at(0.62)}>{s.empty.title}</h2>
          <p className="lead arrive mt-6 max-w-[26em]" style={at(0.7)}>{s.empty.text}</p>
          <div className="arrive" style={at(0.78)}>
            <CopyEmail email={personal.email} copy={dict.contact.copy} copied={dict.contact.copied} fallback={dict.contact.copyFallback} />
          </div>
        </div>
      </Chapter>
    </StoryStage>
  );
}
