import type { Metadata } from "next";
import { LANGS, localePath, type Lang } from "@/lib/i18n";

const LOCALES: Record<Lang, string> = { en: "en_US", uz: "uz_UZ" };

/** Canonical, hreflang alternates, Open Graph and Twitter metadata for one page. `path` is language-neutral ("/" or "/work/slug"). */
export function pageMetadata(lang: Lang, path: string, title: string, description: string): Metadata {
  const url = localePath(lang, path);
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { ...Object.fromEntries(LANGS.map((l) => [l, localePath(l, path)])), "x-default": localePath("en", path) },
    },
    openGraph: { type: "website", url, title, description, siteName: "Alibek", locale: LOCALES[lang], images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  };
}
