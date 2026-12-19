import { en, uz, type Dictionary } from "@/data/translations";

export const LANGS = ["en", "uz"] as const;
export type Lang = (typeof LANGS)[number];

export function isLang(value: unknown): value is Lang {
  return value === "en" || value === "uz";
}

export function getDictionary(lang: Lang): Dictionary {
  return lang === "uz" ? uz : en;
}

/** English lives at the site root, Uzbek under /uz. Accepts "/", "/#hash" and "/work/slug". */
export function localePath(lang: Lang, path: string): string {
  if (lang === "en") return path;
  const rest = path === "/" ? "" : path.startsWith("/#") ? path.slice(1) : path;
  return `/uz${rest}`;
}
