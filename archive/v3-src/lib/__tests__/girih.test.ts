import { describe, expect, it } from "vitest";
import { MAX_ANGLE, MIN_ANGLE, corners, star, tiling } from "@/lib/girih";

const dist = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1]);

describe("girih tiling", () => {
  const tiles = tiling(600, 400, 40);

  it("tiles meet edge to edge: every inner edge midpoint is shared by exactly two tiles", () => {
    const count = new Map<string, number>();
    for (const t of tiles)
      star(t, () => 1.1).forEach(([x, y], i) => {
        if (i % 2 || x < 5 || y < 5 || x > 595 || y > 395) return;
        const key = `${Math.round(x)},${Math.round(y)}`;
        count.set(key, (count.get(key) ?? 0) + 1);
      });
    expect(count.size).toBeGreaterThan(50);
    expect([...count.values()].every((c) => c === 2)).toBe(true);
  });

  it("all tiles have the same side length", () => {
    for (const t of tiles) {
      const c = corners(t);
      expect(dist(c[0], c[1])).toBeCloseTo(40, 5);
    }
  });

  it("stars stay finite and inside their tile at any requested angle", () => {
    for (const angle of [0, MIN_ANGLE, 1.1, MAX_ANGLE, Math.PI])
      for (const t of tiles)
        for (const [x, y] of star(t, () => angle)) expect(Math.hypot(x - t.x, y - t.y)).toBeLessThanOrEqual(t.apothem + 1e-6);
  });

  it("neighbouring twelve-pointed stars never share a colour", () => {
    const big = tiles.filter((t) => t.n === 12);
    const pitch = 40 * (3 + Math.sqrt(3));
    for (const a of big) for (const b of big) if (a !== b && Math.hypot(a.x - b.x, a.y - b.y) < pitch * 1.01) expect(a.tone).not.toBe(b.tone);
  });

  it("an empty box produces no tiles", () => {
    expect(tiling(0, 0, 40)).toEqual([]);
    expect(tiling(100, 100, 0)).toEqual([]);
  });
});
