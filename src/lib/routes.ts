export const stops = [
  { name: "Gate", x: 36, y: 112 },
  { name: "Library", x: 170, y: 40 },
  { name: "Garden", x: 170, y: 184 },
  { name: "Lab", x: 304, y: 112 },
];
export const paths = [
  { from: 0, to: 1, cost: 3 },
  { from: 1, to: 3, cost: 3 },
  { from: 0, to: 2, cost: 4 },
  { from: 2, to: 3, cost: 5 },
  { from: 1, to: 2, cost: 3 },
];
// Every edge costs at least its straight-line distance divided by 60.
function estimate(node: number) {
  const point = stops[node],
    goal = stops[3];
  return Math.hypot(point.x - goal.x, point.y - goal.y) / 60;
}
export function findRoute(closed: number[]) {
  const queue = [{ node: 0, cost: 0, edges: [] as number[] }];
  const best = stops.map((_, i) => (i === 0 ? 0 : Infinity));
  while (queue.length) {
    queue.sort((a, b) => a.cost + estimate(a.node) - b.cost - estimate(b.node));
    const current = queue.shift()!;
    if (current.node === 3) return current;
    paths.forEach(({ from, to, cost }, index) => {
      if (closed.includes(index)) return;
      const next = from === current.node ? to : to === current.node ? from : -1;
      if (next < 0) return;
      const total = current.cost + cost;
      if (total >= best[next]) return;
      best[next] = total;
      queue.push({ node: next, cost: total, edges: [...current.edges, index] });
    });
  }
  return null;
}
