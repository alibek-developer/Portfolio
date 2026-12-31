import Image from "next/image";
import type { Project } from "@/data/projects";
import type { Lang } from "@/lib/i18n";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

/** Renders only when the project has real screenshots. */
export function ProjectGallery({ project, lang }: { project: Project; lang: Lang }) {
  if (!project.gallery?.length) return null;
  return (
    <section className="container-x pb-24">
      <div className="grid gap-6 md:grid-cols-2">
        {project.gallery.map((g, i) => (
          <ScrollReveal key={g.src} delay={(i % 2) * 0.1}>
            <Image src={g.src} alt={g.alt[lang]} width={1200} height={900} className="h-auto w-full rounded-2xl border border-line" />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
