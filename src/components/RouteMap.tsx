import { paths, stops } from "@/lib/routes";
export default function RouteMap({
  active,
  closed = [],
}: {
  active: number[];
  closed?: number[];
}) {
  return (
    <svg
      viewBox="0 0 340 224"
      className="w-full max-w-md mx-auto"
      aria-hidden="true"
    >
      {paths.map(({ from, to, cost }, index) => {
        const a = stops[from],
          b = stops[to],
          selected = active.includes(index),
          blocked = closed.includes(index);
        return (
          <g key={index}>
            <line
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={selected ? "var(--accent)" : "var(--muted)"}
              strokeWidth={selected ? 6 : 2}
              strokeDasharray={blocked ? "6 7" : undefined}
            />
            <g
              transform={
                "translate(" + (a.x + b.x) / 2 + " " + (a.y + b.y) / 2 + ")"
              }
            >
              <circle r={14} fill="var(--card)" />
              <text textAnchor="middle" y={6} fontSize={17} fill="var(--ink)">
                {blocked ? "×" : cost}
              </text>
            </g>
          </g>
        );
      })}
      {stops.map(({ name, x, y }) => (
        <g key={name}>
          <circle cx={x} cy={y} r={8} fill="var(--accent)" />
          <text
            textAnchor="middle"
            x={x}
            y={y === 40 ? 19 : y + 29}
            fontSize={17}
            fontWeight={600}
            fill="var(--ink)"
          >
            {name}
          </text>
        </g>
      ))}
    </svg>
  );
}
