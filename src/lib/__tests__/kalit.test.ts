import { describe, expect, it } from "vitest";
import { PINS, READY_MADE, RIGHT, SHEAR, cutsFor, edge, keyPath, pinFoot, pinLength } from "@/lib/kalit";
import { kalit, mailLink } from "@/data/kalit";
import { getPublishedProjects } from "@/data/projects";

const tops = (cuts: typeof RIGHT) => PINS.map((_, i) => pinFoot(i, cuts, 0) + pinLength(i));

describe("kalit", () => {
  it("only the key made for this lock lines every pin up", () => {
    for (const y of tops(RIGHT)) expect(y).toBeCloseTo(SHEAR, 5);
    for (const y of tops(READY_MADE)) expect(Math.abs(y - SHEAR)).toBeGreaterThan(0.1);
  });
  it("pins ride on the key and never jump while it slides in", () => {
    for (let i = 0; i < 5; i++)
      for (let s = -12; s < 0; s += 0.02) expect(Math.abs(pinFoot(i, RIGHT, s + 0.02) - pinFoot(i, RIGHT, s))).toBeLessThan(0.05);
  });
  it("gives each name its own key and copes with odd input", () => {
    const keys = [...getPublishedProjects().map((p) => p.name), "Nur Dental", "Oq Marvarid"].map((n) => keyPath(cutsFor(n)));
    expect(new Set(keys).size).toBe(keys.length);
    expect(cutsFor("  ?!")).toEqual([]);
    expect(cutsFor("a")).toHaveLength(1);
    for (const c of cutsFor("Самарқанд Ўзбегим 2027 🙂")) expect(edge(c.x, [c])).toBeGreaterThan(0.4);
  });
  it("has matching copy in both languages and a safe mail link", () => {
    expect(kalit.uz.pins).toHaveLength(PINS.length);
    expect(kalit.en.pins).toHaveLength(PINS.length);
    expect(kalit.en.steps.length).toBe(kalit.uz.steps.length);
    expect(new URL(mailLink("a@b.uz", "Ali & Co?", kalit.uz.mail)).searchParams.get("body")).toContain("Ali & Co?");
  });
});
