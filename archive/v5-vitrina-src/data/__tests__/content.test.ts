import { describe, expect, it } from "vitest";
import { getDictionary } from "@/lib/i18n";
import { getProject, getPublishedProjects, projects } from "@/data/projects";
import { brand } from "@/data/brands";
import { en, uz } from "@/data/translations";

function keys(value: unknown, prefix = ""): string[] {
  if (typeof value === "string") return [prefix];
  if (Array.isArray(value)) return value.flatMap((v, i) => keys(v, `${prefix}[${i}]`));
  return Object.entries(value as Record<string, unknown>).flatMap(([k, v]) => keys(v, prefix ? `${prefix}.${k}` : k));
}

describe("dictionaries", () => {
  it("en and uz have identical key sets", () => {
    expect(keys(uz).sort()).toEqual(keys(en).sort());
  });
  it("no dictionary value is empty", () => {
    for (const d of [en, uz]) for (const k of keys(d)) expect(k.length).toBeGreaterThan(0);
    const flat = (o: unknown): string[] =>
      typeof o === "string" ? [o] : Array.isArray(o) ? o.flatMap(flat) : Object.values(o as object).flatMap(flat);
    for (const d of [en, uz]) for (const s of flat(d)) expect(s.trim()).not.toBe("");
  });
  it("getDictionary returns the right language", () => {
    expect(getDictionary("en")).toBe(en);
    expect(getDictionary("uz")).toBe(uz);
  });
});

describe("brands", () => {
  it("every tool in the story has a logo and a colour; unknown names have none", () => {
    for (const n of en.story.tools) {
      expect(brand(n)?.path, n).toMatch(/^[Mm]/);
      expect(brand(n)?.color).toMatch(/^#[0-9A-F]{6}$/);
    }
    expect(brand("Zustand")).toBeUndefined();
  });
});

describe("projects", () => {
  it("publishes the four real projects, HDP first", () => {
    expect(getPublishedProjects().map((p) => p.slug)).toEqual(["hdp-academy", "al-khwarizmi", "exportyor-ai", "readscribe"]);
  });
  it("draft slugs resolve to undefined", () => {
    expect(getProject("project-two")).toBeUndefined();
    expect(getProject("project-three")).toBeUndefined();
    expect(getProject("nope")).toBeUndefined();
  });
  it("hides the broken live link and the compromised repo link", () => {
    const hdp = getProject("hdp-academy")!;
    expect(hdp.showLive).toBe(false);
    expect(hdp.showGithub).toBe(false);
  });
  it("published projects have complete required fields in both languages", () => {
    for (const p of getPublishedProjects()) {
      for (const l of ["en", "uz"] as const) {
        expect(p.category[l].trim()).not.toBe("");
        expect(p.description[l].trim()).not.toBe("");
      }
      expect(p.color).toMatch(/^#[0-9A-F]{6}$/);
      expect(p.technologies.length).toBeGreaterThan(0);
    }
  });
  it("slugs are unique", () => {
    const s = projects.map((p) => p.slug);
    expect(new Set(s).size).toBe(s.length);
  });
});
