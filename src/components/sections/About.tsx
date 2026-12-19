import type { Dictionary } from "@/data/translations";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextReveal } from "@/components/animations/TextReveal";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export function About({ dict }: { dict: Dictionary }) {
  const a = dict.about;
  return (
    <section id="about" className="relative py-24 md:py-40">
      <div className="container-x">
        <SectionLabel>{a.label}</SectionLabel>
        <TextReveal as="h2" text={a.headline} mode="chars" className="h2 mt-8 max-w-[15ch]" />

        <TextReveal as="p" mode="scrub" text={a.paragraphs[0]} className="lead mt-16 max-w-[26em] md:mt-28" />

        <div className="mt-16 grid gap-14 md:mt-24 md:grid-cols-12">
          <div className="max-w-md space-y-5 text-fg-2 md:col-span-4 md:text-lg">
            {a.paragraphs.slice(1).map((p, i) => (
              <ScrollReveal key={i} delay={i * 0.08} y={24}>
                <p>{p}</p>
              </ScrollReveal>
            ))}
          </div>
          <dl className="grid gap-px md:col-span-7 md:col-start-6 md:grid-cols-3">
            {a.facts.map((f, i) => (
              <ScrollReveal key={f.k} delay={i * 0.1}>
                <div className="border-t border-line pt-5">
                  <dt className="font-serif text-[clamp(3.5rem,7vw,7rem)] leading-none tracking-[-0.03em]">{f.k}</dt>
                  <dd className="label mt-4">{f.v}</dd>
                </div>
              </ScrollReveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
