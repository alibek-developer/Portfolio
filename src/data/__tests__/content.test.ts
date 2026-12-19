import { describe, expect, it } from "vitest";
import { getDictionary } from "@/lib/i18n";
import { getProject, getPublishedProjects, projects } from "@/data/projects";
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

describe("projects", () => {
  it("publishes only hdp-academy", () => {
    expect(getPublishedProjects().map((p) => p.slug)).toEqual(["hdp-academy"]);
  });
  it("draft slugs resolve to undefined", () => {
    expect(getProject("project-two")).toBeUndefined();
    expect(getProject("project-three")).toBeUndefined();
    expect(getProject("nope")).toBeUndefined();
  });
  it("hides the broken HDP live link", () => {
    const hdp = getProject("hdp-academy")!;
    expect(hdp.showLive).toBe(false);
    expect(hdp.github).toBe("https://github.com/alibek-developer/HDP-App");
  });
  it("published projects have complete required fields in both languages", () => {
    for (const p of getPublishedProjects()) {
      for (const l of ["en", "uz"] as const) {
        expect(p.category[l].trim()).not.toBe("");
        expect(p.description[l].trim()).not.toBe("");
      }
      expect(p.technologies.length).toBeGreaterThan(0);
    }
  });
  it("slugs are unique", () => {
    const s = projects.map((p) => p.slug);
    expect(new Set(s).size).toBe(s.length);
  });
});
