import type { MetadataRoute } from "next";
import { personal } from "@/data/personal";
import { getPublishedProjects } from "@/data/projects";
import { LANGS, localePath } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...getPublishedProjects().map((p) => `/work/${p.slug}`)];
  return paths.flatMap((path) =>
    LANGS.map((lang) => ({
      url: `${personal.siteUrl}${localePath(lang, path)}`,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.7,
      alternates: { languages: Object.fromEntries(LANGS.map((l) => [l, `${personal.siteUrl}${localePath(l, path)}`])) },
    })),
  );
}
