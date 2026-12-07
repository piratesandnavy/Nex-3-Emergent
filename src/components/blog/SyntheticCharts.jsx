/* Charts and table for the Synthetic Colleagues piece. All values come from the cited sources. */

export function StatBars({ title, rows, caption }) {
  return (
    <figure className="sc-chart" data-testid="sc-bars">
      <p className="sc-chart__eyebrow">{title}</p>
      <ul className="sc-bars">
        {rows.map((r) => (
          <li key={r.label} className="sc-bars__row">
            <span className="sc-bars__label">{r.label}</span>
            <div className="sc-bars__track">
              <div className={`sc-bars__fill sc-bars__fill--${r.tone}`} style={{ width: `${r.value}%` }} />
            </div>
            <strong className="sc-bars__value">{r.value}%</strong>
          </li>
        ))}
      </ul>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function Donut({ value, label, caption }) {
  return (
    <figure className="sc-chart sc-donut-wrap">
      <div
        className="sc-donut"
        style={{ background: `conic-gradient(var(--acid) 0 ${value}%, rgba(244,243,238,.1) ${value}% 100%)` }}
        role="img"
        aria-label={`${value} percent. ${label}`}
      >
        <div className="sc-donut__hole">
          <strong>{value}%</strong>
        </div>
      </div>
      <p className="sc-donut__label">{label}</p>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function SredTable() {
  const rows = [
    { tier: "Canadian-controlled private corporation (CCPC)", rate: "35% enhanced", refund: "Yes", limit: "Up to $6M of expenditure", note: "Refundable, so cash can be paid out even with no tax owing" },
    { tier: "CCPC, spend above the $6M limit", rate: "15% basic", refund: "No", limit: "Above $6M", note: "Basic rate applies to expenditure over the limit" },
    { tier: "Other corporations", rate: "15% basic", refund: "No", limit: "No enhanced limit", note: "Provincial programs can add to the federal credit" },
  ];
  return (
    <div className="sc-table-wrap" data-testid="sc-table">
      <table className="sc-table">
        <caption>Federal SR&amp;ED investment tax credit, by company type</caption>
        <thead>
          <tr>
            <th scope="col">Company type</th>
            <th scope="col">Rate</th>
            <th scope="col">Refundable</th>
            <th scope="col">Limit</th>
            <th scope="col">What it means</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.tier}>
              <th scope="row">{r.tier}</th>
              <td className="sc-table__rate">{r.rate}</td>
              <td>{r.refund}</td>
              <td>{r.limit}</td>
              <td>{r.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="sc-table__src">Source: Canada Revenue Agency, SR&amp;ED investment tax credit.</p>
    </div>
  );
}

export function CircleSteps() {
  const steps = [
    { n: "01", t: "Pick one task", d: "One repeating job, specific and measurable." },
    { n: "02", t: "Set a checkpoint", d: "Who reviews the output, and what success looks like." },
    { n: "03", t: "Review, then expand", d: "Keep what works. Add the next task once this one is reliable." },
  ];
  // Three nodes on a ring; the arrows show the loop repeats.
  const pos = [
    { x: 260, y: 70 },
    { x: 400, y: 320 },
    { x: 120, y: 320 },
  ];
  return (
    <div className="sc-circle" data-testid="sc-circle">
      <svg viewBox="0 0 520 400" role="img" aria-label="Three repeatable steps in a loop: pick one task, set a checkpoint, review and expand">
        <circle cx="260" cy="210" r="150" className="sc-circle__ring" />
        <text x="260" y="200" textAnchor="middle" className="sc-circle__center">REPEAT</text>
        <text x="260" y="226" textAnchor="middle" className="sc-circle__center-sub">every month</text>
        {steps.map((s, i) => (
          <g key={s.n}>
            <circle cx={pos[i].x} cy={pos[i].y} r="48" className="sc-circle__node" />
            <text x={pos[i].x} y={pos[i].y - 2} textAnchor="middle" className="sc-circle__num">{s.n}</text>
            <text x={pos[i].x} y={pos[i].y + 18} textAnchor="middle" className="sc-circle__short">
              {["Pick", "Check", "Review"][i]}
            </text>
          </g>
        ))}
        <path d="M 300 92 A 150 150 0 0 1 384 298" className="sc-circle__arrow" markerEnd="url(#sc-arrow)" />
        <path d="M 376 336 A 150 150 0 0 1 144 336" className="sc-circle__arrow" />
        <path d="M 136 298 A 150 150 0 0 1 220 92" className="sc-circle__arrow" />
        <defs>
          <marker id="sc-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" fill="#cdff4e" />
          </marker>
        </defs>
      </svg>
      <ol className="sc-circle__list">
        {steps.map((s) => (
          <li key={s.n}>
            <span>{s.n}</span>
            <strong>{s.t}</strong>
            <p>{s.d}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
