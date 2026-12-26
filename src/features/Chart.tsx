import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts";
export default function Chart({ values }: { values: number[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        accessibilityLayer={false}
        data={["TP", "FP", "TN", "FN"].map((name, i) => ({
          name,
          count: values[i],
        }))}
      >
        <XAxis dataKey="name" stroke="var(--muted)" />
        <YAxis
          width={32}
          allowDecimals={false}
          stroke="var(--muted)"
          domain={[0, 10]}
        />
        <Bar
          dataKey="count"
          fill="var(--accent)"
          radius={[6, 6, 0, 0]}
          isAnimationActive={false}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
