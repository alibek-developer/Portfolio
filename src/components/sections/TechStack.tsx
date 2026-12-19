import { Code2, GitBranch, Sparkles, type LucideIcon } from "lucide-react";
import { skills, type SkillCategoryId } from "@/data/skills";
import type { Dictionary } from "@/data/translations";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextReveal } from "@/components/animations/TextReveal";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { TechItem } from "./TechItem";

const ICONS: Record<SkillCategoryId, LucideIcon> = { frontend: Code2, development: GitBranch, ai: Sparkles };

export function TechStack({ dict }: { dict: Dictionary }) {
  const t = dict.tech;
  return (
    <section id="tech" className="bg-surface py-24 md:py-36">
      <div className="container-x">
        <SectionLabel>{t.label}</SectionLabel>
        <TextReveal as="h2" text={t.headline} mode="chars" className="h2 mt-8" />
        <div className="mt-16 grid gap-14 md:mt-24 md:grid-cols-3 md:gap-10">
          {skills.map((cat, i) => {
            const Icon = ICONS[cat.id];
            return (
              <ScrollReveal key={cat.id} delay={i * 0.1}>
                <div className="flex items-center gap-3 text-fg-2">
                  <Icon aria-hidden className="size-4" strokeWidth={1.5} />
                  <h3 className="label">{t.categories[cat.id]}</h3>
                </div>
                <ul className="mt-4 border-t border-line">
                  {cat.items.map((item) => (
                    <TechItem key={item} label={item} />
                  ))}
                </ul>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
