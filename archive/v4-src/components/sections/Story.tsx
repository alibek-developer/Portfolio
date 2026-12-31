import type { CSSProperties } from "react";
import { personal } from "@/data/personal";
import { getPublishedProjects } from "@/data/projects";
import type { Dictionary } from "@/data/translations";
import { localePath, type Lang } from "@/lib/i18n";
import { StoryStage } from "@/components/girih/StoryStage";
import { Button } from "@/components/ui/Button";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Chapter, Words } from "./Chapter";

const at = (v: number) => ({ "--at": v }) as CSSProperties;

export function Story({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const s = dict.story;
  const projects = getPublishedProjects();
  const chapters = [
    { id: "top", label: "Alibek" },
    ...s.steps.map((step, i) => ({ id: i === 0 ? "process" : `step-${i + 1}`, label: `${i + 1}. ${step.title}` })),
    ...projects.map((p, i) => ({ id: i === 0 ? "work" : p.slug, label: p.name })),
    { id: "contact", label: dict.nav.contact },
  ];
  return (
    <StoryStage tools={s.tools} colors={projects.map((p) => p.color)} chapters={chapters} progressLabel={dict.a11y.story}>
      <Chapter id="top" length={1.8}>
        <div className="chapter-text">
          <h1 className="name -ml-[0.04em]">Alibek</h1>
          <p className="lead mt-6 max-w-[24em] md:mt-9">{s.cover.text}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button label={s.cover.start} href="#process" />
            <Button label={s.cover.contact} href="#contact" variant="outline" />
          </div>
        </div>
      </Chapter>

      {s.steps.map((step, i) => (
        <Chapter key={step.title} id={i === 0 ? "process" : `step-${i + 1}`} anchor={0.04} length={2.7}>
          <div className="chapter-text tied">
            <h2 className="tied-title"><span className="tied-note">{i + 1}</span> {step.title}</h2>
            <div className="tied-body">
              <Words text={step.text} className="tied-line" />
              {i === 2 && <ul className="sr-only">{s.tools.map((n) => <li key={n}>{n}</li>)}</ul>}
            </div>
          </div>
        </Chapter>
      ))}

      {projects.map((p, i) => (
        <Chapter key={p.slug} id={i === 0 ? "work" : p.slug} anchor={0.1} length={2.1}>
          <div className="chapter-text tied">
            <div className="tied-title">
              <p className="tied-note">{p.category[lang]}{p.year ? `, ${p.year}` : ""}</p>
              <h2>{p.name}</h2>
            </div>
            <div className="tied-body">
              <p className="tied-line tied-line-long">{p.description[lang]}</p>
              <div className="mt-5 md:mt-8">
                <Button label={s.read} href={localePath(lang, `/work/${p.slug}`)} />
              </div>
            </div>
          </div>
        </Chapter>
      ))}

      <Chapter id="contact" anchor={1} also={{ id: "about", anchor: 0.74 }} length={3.4}>
        <div className="closing">
          <div className="arrive" style={at(0.58)}>
            <h2 className="h2">{s.about.title}</h2>
            <div aria-hidden className="closing-rule" style={at(0.6)} />
            <p className="closing-text">{s.about.text}</p>
          </div>
          <div className="arrive" style={at(0.78)}>
            <h2 className="h2">{s.next.title}</h2>
            <div aria-hidden className="closing-rule" style={at(0.8)} />
            <p className="closing-text">{s.next.text}</p>
            <CopyEmail email={personal.email} copy={dict.contact.copy} copied={dict.contact.copied} fallback={dict.contact.copyFallback} />
          </div>
        </div>
      </Chapter>
    </StoryStage>
  );
}
