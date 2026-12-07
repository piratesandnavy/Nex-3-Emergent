// Generative "colleague network": one person at the centre, surrounded by
// the functions a small business runs on, with AI agents linked in.
const NODES = [
  { label: "Ops", x: 300, y: 70 },
  { label: "Sales", x: 480, y: 150 },
  { label: "Finance", x: 480, y: 290 },
  { label: "Support", x: 300, y: 370 },
  { label: "Data", x: 120, y: 290 },
  { label: "Research", x: 120, y: 150 },
];

export default function SyntheticHero() {
  return (
    <svg viewBox="0 0 600 440" className="sc-hero-art" role="img" aria-label="A central person connected to six business functions by AI colleagues">
      <defs>
        <radialGradient id="sc-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#cdff4e" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#cdff4e" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="300" cy="220" r="210" fill="url(#sc-glow)" />
      {NODES.map((n, i) => {
        const next = NODES[(i + 1) % NODES.length];
        return (
          <line key={`ring-${n.label}`} x1={n.x} y1={n.y} x2={next.x} y2={next.y} className="sc-hero-art__ring" />
        );
      })}
      {NODES.map((n) => (
        <line key={`spoke-${n.label}`} x1="300" y1="220" x2={n.x} y2={n.y} className="sc-hero-art__spoke" />
      ))}
      {NODES.map((n, i) => (
        <g key={`node-${n.label}`} className="sc-hero-art__node" style={{ animationDelay: `${i * 0.25}s` }}>
          <circle cx={n.x} cy={n.y} r="34" className="sc-hero-art__disc" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" className="sc-hero-art__label">{n.label}</text>
        </g>
      ))}
      <g className="sc-hero-art__core">
        <circle cx="300" cy="220" r="46" className="sc-hero-art__core-disc" />
        <text x="300" y="216" textAnchor="middle" className="sc-hero-art__core-title">YOU</text>
        <text x="300" y="234" textAnchor="middle" className="sc-hero-art__core-sub">+ AI</text>
      </g>
    </svg>
  );
}
