import { describe, expect, it } from "vitest";
import { EMPTY, FIRST_PROJECT, cameraAt, cameraKeys, drawn, projectSpots, storyTiles, storyTime, tie } from "@/lib/story";

const tiles = storyTiles();
const lines = (role: string, t: number) => tiles.filter((x) => x.role === role).map((x) => drawn(x, t));

describe("story", () => {
  it("has one first star, six distinct tools, one empty place and one flaw", () => {
    for (const role of ["first", "empty", "flaw"]) expect(tiles.filter((t) => t.role === role)).toHaveLength(1);
    expect(tiles.filter((t) => t.role === "tool").map((t) => t.tool).sort()).toEqual([0, 1, 2, 3, 4, 5]);
  });

  it("the cover pattern is complete, then every line is gone before the first step", () => {
    expect(Math.min(...tiles.map((t) => drawn(t, 0)))).toBe(1);
    expect(Math.max(...tiles.map((t) => drawn(t, 0.99)))).toBe(0);
  });

  it("planning draws only the first star; building completes everything but the empty place", () => {
    expect(lines("first", 2.6)).toEqual([1]);
    expect(Math.max(...lines("tool", 2.9), ...lines("wall", 2.9))).toBe(0);
    expect(Math.min(...lines("tool", 3.6))).toBe(1);
    expect(Math.min(...lines("wall", 4), ...lines("joint", 4), ...lines("flaw", 4))).toBe(1);
    expect(lines("empty", 6)).toEqual([0]);
  });

  it("gives every project its own star, and adding one keeps the others in place", () => {
    const many = projectSpots(tiles, 12);
    expect(new Set(many.map((s) => `${s.x},${s.y}`)).size).toBe(12);
    expect(projectSpots(tiles, 3)).toEqual(many.slice(0, 3));
  });

  it("works for no, one and many projects: ends inside the empty place and never jumps", () => {
    for (const n of [0, 1, 7])
      for (const [w, h] of [[320, 536], [390, 780], [1440, 836], [2560, 1300]]) {
        const keys = cameraKeys(w, h, projectSpots(tiles, n));
        const end = FIRST_PROJECT + n + 1;
        const c = cameraAt(keys, end);
        expect([c.x, c.y]).toEqual([EMPTY.x, EMPTY.y]);
        // wider than the closing text (70% of the width on large screens)
        expect(c.zoom * 1.866).toBeGreaterThan(w * 0.38);
        expect(c.zoom).toBeGreaterThan(cameraAt(keys, end - 0.85).zoom);
        for (let i = 1; i < keys.length; i++) expect(keys[i].t).toBeGreaterThan(keys[i - 1].t);
        for (let t = 0; t < end; t += 0.01) expect(Math.abs(Math.log(cameraAt(keys, t + 0.01).zoom / cameraAt(keys, t).zoom))).toBeLessThan(0.2);
      }
  });

  it("ties text to drawing in every step and project, never on the cover, the ending or between chapters", () => {
    for (let c = 1; c < FIRST_PROJECT + 2; c++) {
      expect(tie(c + 0.4, 2)).toEqual({ chapter: c, grow: 1, alpha: 1 });
      expect(tie(c, 2).grow).toBe(0);
      expect(tie(c + 0.99, 2).alpha).toBe(0);
    }
    for (const t of [0, 0.5, FIRST_PROJECT + 2, FIRST_PROJECT + 2.5]) expect(tie(t, 2).alpha).toBe(0);
  });

  it("maps scroll to story time and survives odd input", () => {
    expect(storyTime(-50, [0, 100, 300], 500)).toBe(0);
    expect(storyTime(200, [0, 100, 300], 500)).toBe(1.5);
    expect(storyTime(9999, [0, 100, 300], 500)).toBe(3);
    expect(storyTime(10, [], 0)).toBe(0);
  });
});
