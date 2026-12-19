import type { Dictionary } from "@/data/translations";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextReveal } from "@/components/animations/TextReveal";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export function About({ dict }: { dict: Dictionary }) {
  const a = dict.about;
  return (
    <section id="about" className="relative overflow-hidden py-24 md:py-36">
      <div aria-hidden className="glow -right-[10vw] top-0 size-[55vw]" />
      <span aria-hidden className="pointer-events-none absolute -right-[4vw] top-10 select-none text-[clamp(14rem,34vw,40rem)] font-medium leading-none tracking-tighter text-transparent [-webkit-text-stroke:1px_var(--line)]">
        01
      </span>
      <div className="container-x relative">
        <SectionLabel>{a.label}</SectionLabel>
        <TextReveal as="h2" text={a.headline} mode="chars" className="h2 mt-8 max-w-[14ch] md:max-w-[16ch]" />

        <div className="mt-16 grid gap-12 md:mt-28 md:grid-cols-12">
          <div className="md:col-span-7">
            <TextReveal as="p" mode="scrub" text={a.paragraphs[0]} className="lead" />
            <div className="mt-8 max-w-xl space-y-5 text-fg-2 md:text-lg">
              {a.paragraphs.slice(1).map((p, i) => (
                <ScrollReveal key={i} delay={i * 0.08} y={24}>
                  <p>{p}</p>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <ScrollReveal className="md:col-span-4 md:col-start-9">
            <dl className="border-t border-line">
              {a.facts.map((f) => (
                <div key={f.k} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-5">
                  <dt className="label self-start pt-1">{f.k}</dt>
                  <dd>{f.v}</dd>
                </div>
              ))}
            </dl>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
