import { describe, expect, it } from "vitest";
import { EMPTY, cameraAt, cameraKeys, presence, storyTiles, storyTime } from "@/lib/story";

const tiles = storyTiles();
const placed = (role: string, t: number) => tiles.filter((x) => x.role === role).map((x) => presence(x, t, 0.9, 0.3, false));

describe("story", () => {
  it("has one first star, six distinct tools and one empty place", () => {
    expect(tiles.filter((t) => t.role === "first")).toHaveLength(1);
    expect(tiles.filter((t) => t.role === "tool").map((t) => t.tool).sort()).toEqual([0, 1, 2, 3, 4, 5]);
    expect(tiles.filter((t) => t.role === "empty")).toHaveLength(1);
  });

  it("the cover wall comes apart until only the first star is left", () => {
    expect(Math.min(...placed("wall", 0))).toBeGreaterThan(0.9);
    expect(Math.max(...placed("wall", 0.99), ...placed("tool", 0.99), ...placed("empty", 0.99))).toBe(0);
    expect(placed("first", 1)).toEqual([1]);
  });

  it("tools are all in place while their chapter is on screen, and the wall is complete except the empty place", () => {
    expect(Math.min(...placed("tool", 2.62))).toBe(1);
    expect(Math.min(...placed("wall", 5.2))).toBe(1);
    expect(placed("empty", 5.2)).toEqual([0]);
  });

  it("ends inside the empty place: its edges are off screen", () => {
    for (const [w, h] of [[320, 576], [390, 780], [1440, 836], [2560, 1300]]) {
      const c = cameraAt(cameraKeys(w, h), 6);
      expect([c.x, c.y]).toEqual([EMPTY.x, EMPTY.y]);
      expect(c.zoom * 1.866).toBeGreaterThan(Math.hypot(w, h) / 2);
    }
  });

  it("the camera never jumps", () => {
    const keys = cameraKeys(1440, 836);
    for (let t = 0; t < 6; t += 0.01) expect(Math.abs(Math.log(cameraAt(keys, t + 0.01).zoom / cameraAt(keys, t).zoom))).toBeLessThan(0.12);
  });

  it("maps scroll to story time and survives odd input", () => {
    expect(storyTime(-50, [0, 100, 300], 500)).toBe(0);
    expect(storyTime(200, [0, 100, 300], 500)).toBe(1.5);
    expect(storyTime(9999, [0, 100, 300], 500)).toBe(3);
    expect(storyTime(10, [], 0)).toBe(0);
  });
});
