import { ALL_MODELS } from "@/components/blog/modelData";

// Cost to finish one Intelligence Index task for four models from the article,
// read from modelData so the chart stays in sync with the other visuals.
const PICKS = [
  { name: "GPT-6.2 Sol (max)", tone: "paper" },
  { name: "Amazon Ergo", tone: "muted" },
  { name: "GPT-6.2 Astra (max)", tone: "paper" },
  { name: "Claude Fable 5.2 (max)", tone: "acid" },
];

export default function CostChart() {
  const rows = PICKS.map((p) => ({ ...p, ...ALL_MODELS.find((m) => m.name === p.name) }))
    .filter((r) => r.cost != null)
    .sort((a, b) => a.cost - b.cost);
  const max = Math.max(...rows.map((r) => r.cost));

  return (
    <figure className="wide-visual cost-chart">
      <p className="cost-chart__eyebrow">Cost per finished task</p>
      <h3 className="cost-chart__title">Same benchmark, very different bills</h3>
      <ul className="cost-chart__rows" aria-label="Benchmark cost per task for four models">
        {rows.map((r) => (
          <li key={r.name} className="cost-chart__row">
            <div className="cost-chart__meta">
              <span className="cost-chart__name">{r.name}</span>
              <span className="cost-chart__score">Score {r.intel}</span>
            </div>
            <div className="cost-chart__track">
              <div
                className={`cost-chart__bar cost-chart__bar--${r.tone}`}
                style={{ width: `${Math.max(1.5, (r.cost / max) * 100)}%` }}
              />
            </div>
            <strong className="cost-chart__value">${r.cost.toFixed(2)}</strong>
          </li>
        ))}
      </ul>
      <figcaption>
        USD per Artificial Analysis Intelligence Index task · retrieved 2 Dec 2026
      </figcaption>
    </figure>
  );
}
