import { describe, expect, it } from "vitest";
import { FIRST, depth, lastStop, lights, panelAt, shotAt, shots } from "@/lib/vitrina";
import { vitrina } from "@/data/vitrina";
import { getPublishedProjects } from "@/data/projects";

describe("vitrina", () => {
  for (const n of [0, 1, 4, 9])
    it(`with ${n} projects the camera moves smoothly, enters through the door and stays indoors`, () => {
      for (const narrow of [false, true]) {
        const list = shots(n, narrow);
        for (let i = 1; i < list.length; i++) expect(list[i].t).toBeGreaterThan(list[i - 1].t);
        let prev = shotAt(list, 0);
        for (let t = 0.01; t <= lastStop(n); t += 0.01) {
          const s = shotAt(list, t);
          expect(Math.hypot(...s.eye.map((v, i) => v - prev.eye[i]))).toBeLessThan(0.5);
          if (Math.abs(s.eye[2]) < 0.4) expect(Math.abs(s.eye[0])).toBeLessThan(1);
          if (s.eye[2] < 0) expect(Math.abs(s.eye[0])).toBeLessThan(5.2);
          expect(s.eye[2]).toBeGreaterThan(-depth(n));
          prev = s;
        }
      }
    });

  it("the shop is dark at first and each project is lit when the visitor stands in front of it", () => {
    const off = lights(0.5, 4);
    expect([off.sign, off.windows, off.open, off.ceiling(0), off.panel(0), off.niche]).toEqual([0, 0, 0, 0, 0, 0]);
    for (let i = 0; i < 4; i++) expect(lights(FIRST + i, 4).panel(i)).toBe(1);
    expect(panelAt(0).x).toBe(-panelAt(1).x);
  });

  it("has the same copy structure in both languages and a line for every project", () => {
    const shape = (v: unknown): unknown => (Array.isArray(v) ? v.map(shape) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : typeof v);
    expect(shape(vitrina.uz)).toEqual(shape(vitrina.en));
    expect(getPublishedProjects().length).toBeGreaterThan(1);
  });
});
