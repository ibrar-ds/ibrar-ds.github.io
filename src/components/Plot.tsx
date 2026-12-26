// Symmetric samples at each x keep the fitted mean on the same line.
export default function Plot() {
  const points = Array.from({ length: 46 }, (_, i) => {
    const x = 34 + i * 9.6,
      y = 228 - i * 4.18,
      d =
        4 +
        Math.abs(Math.sin(i * 73) * Math.cos(i * 1.26)) *
          Math.min(74, y - 10, 265 - y);
    return [y - d, y + d].map((cy, j) => (
      <circle
        key={j}
        cx={x}
        cy={cy}
        r={3 + (i % 4) * 0.55}
        fill={j ? "#72b7fb" : "#68ead0"}
        opacity={0.48 + (i % 5) * 0.12}
      />
    ));
  });
  return (
    <figure className="plot">
      <figcaption>Linear regression</figcaption>
      <svg viewBox="0 0 500 278" aria-hidden="true">
        <defs>
          <pattern
            id="grid"
            width="45"
            height="43"
            patternUnits="userSpaceOnUse"
          >
            <path d="M45 0H0V43" fill="none" stroke="#365269" />
          </pattern>
        </defs>
        <rect width="500" height="278" fill="url(#grid)" />
        <path d="M20 209L484 7V61L20 262Z" fill="#6de2ca" opacity=".09" />
        {points}
        <path d="M20 234.1L484 32.06" stroke="#ecfffa" strokeWidth="2.4" />
      </svg>
      <small>
        <span>Illustrative data</span>
        <span>y = ax + b</span>
      </small>
    </figure>
  );
}
