import { ALL_MODELS } from "@/components/blog/modelData";

// Cost to finish one Intelligence Index task for the four models used in the
// original article graphic, read from modelData so the numbers stay in sync.
const PICKS = [
  { name: "DeepSeek V4.1 Flash 1017 (max)", label: "DeepSeek V4.1 Flash (max)", tone: "muted" },
  { name: "GPT-6.2 Sol (max)", tone: "acid" },
  { name: "Amazon Ergo", tone: "muted" },
  { name: "GPT-6.2 Astra (max)", tone: "paper" },
];

export default function CostChart() {
  const rows = PICKS.map((p) => ({ ...ALL_MODELS.find((m) => m.name === p.name), ...p }))
    .filter((r) => r.cost != null)
    .sort((a, b) => a.cost - b.cost);
  const max = Math.max(...rows.map((r) => r.cost));

  return (
    <figure className="wide-visual cost-chart">
      <p className="cost-chart__eyebrow">What does one task cost?</p>
      <h3 className="cost-chart__title">A stronger model can still be affordable</h3>
      <ul className="cost-chart__rows" aria-label="Benchmark cost per task for four illustrative models">
        {rows.map((r) => (
          <li key={r.name} className="cost-chart__row">
            <div className="cost-chart__meta">
              <span className="cost-chart__name">{r.label || r.name}</span>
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
      <p className="cost-chart__note">
        Price per token is only part of the story. Cost per finished task is more useful.
      </p>
      <figcaption>
        Benchmark cost per task from Artificial Analysis. Four illustrative models from the public intersection.
      </figcaption>
    </figure>
  );
}
