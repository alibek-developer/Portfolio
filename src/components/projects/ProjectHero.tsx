import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Project } from "@/data/projects";
import { localePath, type Lang } from "@/lib/i18n";
import type { Dictionary } from "@/data/translations";
import { TextReveal } from "@/components/animations/TextReveal";
import { DeviceMockup } from "./DeviceMockup";

export function ProjectHero({ project, lang, dict }: { project: Project; lang: Lang; dict: Dictionary }) {
  return (
    <section className="relative overflow-hidden pb-20 pt-32 md:pb-32 md:pt-44">
      <div className="container-x">
        <Link href={localePath(lang, "/#work")} className="group inline-flex items-center gap-2 py-2 text-sm text-fg-2 transition-colors hover:text-fg">
          <ArrowLeft aria-hidden className="size-4 transition-transform duration-500 group-hover:-translate-x-1" />
          {dict.project.backToWork}
        </Link>
        <div className="mt-10 grid items-center gap-14 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="label">{project.category[lang]}</p>
            <TextReveal as="h1" text={project.name} mode="chars" className="display mt-5" />
            <p className="mt-8 max-w-xl text-fg-2 md:text-xl">{project.description[lang]}</p>
          </div>
          {project.mockup === "device" && (
            <div className="flex justify-center md:col-span-5">
              <DeviceMockup caption={dict.work.illustrative} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
