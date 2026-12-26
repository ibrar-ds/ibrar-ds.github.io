import { expect, test } from "vitest";
import { findRoute, paths } from "@/lib/routes";
test("A* agrees with an exhaustive shortest path check for all 32 closure combinations", () => {
  for (let mask = 0; mask < 32; mask++) {
    const closed = paths.flatMap((_, i) => (mask & (1 << i) ? [i] : []));
    const costs = [
      [0, 1],
      [2, 3],
      [0, 4, 3],
      [2, 4, 1],
    ]
      .filter((p) => p.every((i) => !closed.includes(i)))
      .map((p) => p.reduce((n, i) => n + paths[i].cost, 0));
    expect(findRoute(closed)?.cost ?? Infinity).toBe(Math.min(...costs));
  }
});
