// The AI Performance Triangle, drawn in SVG to match the NEX3 Studio style.
const A = [260, 70]; // Smart
const B = [80, 370]; // Fast
const C = [440, 370]; // Affordable
const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
const CENTER = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];

const CORNERS = [
  { p: A, label: "Smart", sub: "Gets the answer right", lx: 0, ly: -34, anchor: "middle", accent: true },
  { p: B, label: "Fast", sub: "Finishes on time", lx: 0, ly: 40, anchor: "middle" },
  { p: C, label: "Affordable", sub: "Works at your scale", lx: 0, ly: 40, anchor: "middle" },
];

export default function TriangleFigure() {
  const dots = [];
  for (let x = 20; x < 520; x += 24) for (let y = 20; y < 460; y += 24) dots.push([x, y]);
  const pts = [A, B, C];

  return (
    <figure className="triangle-figure">
      <svg
        viewBox="0 0 520 460"
        role="img"
        aria-label="The AI Performance Triangle connects smart, fast, and affordable, with the best model for your job in the middle."
      >
        <rect width="520" height="460" fill="#0b0b0c" />
        {dots.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="1" fill="#f4f3ee" opacity="0.12" />
        ))}

        {pts.map((v, i) => {
          const m = mid(pts[(i + 1) % 3], pts[(i + 2) % 3]);
          return (
            <line key={i} x1={v[0]} y1={v[1]} x2={m[0]} y2={m[1]} stroke="#f4f3ee" strokeOpacity="0.25" strokeDasharray="3 6" />
          );
        })}
        <polygon points={pts.map((p) => p.join(",")).join(" ")} fill="rgba(205,255,78,0.04)" stroke="#f4f3ee" strokeWidth="1.5" />

        {CORNERS.map(({ p, label, sub, lx, ly, anchor, accent }) => (
          <g key={label}>
            <rect x={p[0] - 7} y={p[1] - 7} width="14" height="14" fill={accent ? "#cdff4e" : "#0b0b0c"} stroke={accent ? "#cdff4e" : "#f4f3ee"} strokeWidth="1.5" />
            <text x={p[0] + lx} y={p[1] + ly} textAnchor={anchor} className="tf-label">
              {label.toUpperCase()}
            </text>
            <text x={p[0] + lx} y={p[1] + ly + 20} textAnchor={anchor} className="tf-sub">
              {sub}
            </text>
          </g>
        ))}

        <circle cx={CENTER[0]} cy={CENTER[1]} r="20" fill="none" stroke="#cdff4e" strokeOpacity="0.35" />
        <circle cx={CENTER[0]} cy={CENTER[1]} r="7" fill="#cdff4e" />
        <text x={CENTER[0]} y={CENTER[1] + 44} textAnchor="middle" className="tf-center">
          THE BEST MODEL
        </text>
        <text x={CENTER[0]} y={CENTER[1] + 62} textAnchor="middle" className="tf-center">
          FOR YOUR JOB
        </text>
      </svg>
      <figcaption>A decision guide, not another technical score.</figcaption>
    </figure>
  );
}
