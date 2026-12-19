import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { localePath, type Lang } from "@/lib/i18n";

/** Compact card for published projects after the featured one. */
export function ProjectCard({ project, lang, cta }: { project: Project; lang: Lang; cta: string }) {
  return (
    <Link href={localePath(lang, `/work/${project.slug}`)} className="group block border-t border-line py-8 transition-colors hover:border-fg">
      <p className="label">{project.category[lang]}</p>
      <h3 className="mt-3 flex items-center justify-between gap-4 text-4xl font-normal tracking-tight md:text-5xl">
        {project.name}
        <ArrowUpRight aria-hidden className="size-8 shrink-0 transition-transform duration-500 group-hover:rotate-45" />
      </h3>
      <p className="mt-4 max-w-xl text-fg-2">{project.description[lang]}</p>
      <span className="mt-6 inline-block text-sm underline-offset-4 group-hover:underline">{cta}</span>
    </Link>
  );
}
