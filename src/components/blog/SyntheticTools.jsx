import { useState } from "react";

/* Interactive pieces for the Synthetic Colleagues reading piece. */

const CYCLE = ["Alone", "Spot-check", "Human approval"];

const TASKS = [
  { task: "Draft the follow-up email", start: "Spot-check" },
  { task: "Sort and flag incoming messages", start: "Alone" },
  { task: "Find one missing number in invoices", start: "Alone" },
  { task: "Send invoice reminders", start: "Human approval" },
  { task: "Answer the same new-customer questions", start: "Spot-check" },
  { task: "Touch a customer’s personal information", start: "Human approval" },
];

// Click a task to cycle who decides: the system alone, a spot check, or a human.
export function TaskSorter() {
  const [levels, setLevels] = useState(() => TASKS.map((t) => t.start));
  const cycle = (i) =>
    setLevels((prev) => prev.map((l, j) => (j === i ? CYCLE[(CYCLE.indexOf(l) + 1) % CYCLE.length] : l)));
  const count = (level) => levels.filter((l) => l === level).length;

  return (
    <figure className="sc-tool" data-testid="sc-task-sorter">
      <p className="sc-tool__eyebrow">Interactive · Who decides?</p>
      <h3 className="sc-tool__title">Set the rule for each task</h3>
      <ul className="sc-tool__rows">
        {TASKS.map((t, i) => (
          <li key={t.task} className="sc-tool__row">
            <span className="sc-tool__task">{t.task}</span>
            <button
              type="button"
              className={`sc-pill sc-pill--${levels[i].toLowerCase().replace(/[^a-z]+/g, "-")}`}
              onClick={() => cycle(i)}
              aria-label={`${t.task}: ${levels[i]}. Click to change.`}
            >
              {levels[i]}
            </button>
          </li>
        ))}
      </ul>
      <p className="sc-tool__summary">
        {count("Alone")} run alone · {count("Spot-check")} spot-checked · {count("Human approval")} need a human
      </p>
      <figcaption>Money, legal commitments, and personal data should default to a human check.</figcaption>
    </figure>
  );
}

// Before/after: how much time a repeating task costs, and what a cut would return.
export function MeasureSavings() {
  const [minutes, setMinutes] = useState(20);
  const [times, setTimes] = useState(40);
  const [cut, setCut] = useState(60);

  const before = minutes * times;
  const after = Math.round(before * (1 - cut / 100));
  const saved = before - after;

  return (
    <figure className="sc-tool" data-testid="sc-measure">
      <p className="sc-tool__eyebrow">Interactive · Measure one task</p>
      <h3 className="sc-tool__title">What would one repeating task give back?</h3>
      <div className="sc-tool__inputs">
        <label>
          Minutes per time
          <input type="number" min="1" value={minutes} onChange={(e) => setMinutes(Number(e.target.value) || 0)} />
        </label>
        <label>
          Times per month
          <input type="number" min="1" value={times} onChange={(e) => setTimes(Number(e.target.value) || 0)} />
        </label>
        <label className="sc-tool__range">
          Expected time cut: <strong>{cut}%</strong>
          <input type="range" min="0" max="100" value={cut} onChange={(e) => setCut(Number(e.target.value))} />
        </label>
      </div>
      <div className="sc-tool__stats">
        <div>
          <span>Before</span>
          <strong>{(before / 60).toFixed(1)} h</strong>
          <small>per month</small>
        </div>
        <div>
          <span>After</span>
          <strong>{(after / 60).toFixed(1)} h</strong>
          <small>per month</small>
        </div>
        <div className="sc-tool__hi">
          <span>Returned</span>
          <strong>{(saved / 60).toFixed(1)} h</strong>
          <small>per month</small>
        </div>
      </div>
      <figcaption>Illustrative only. Measure your own numbers for a month before and after.</figcaption>
    </figure>
  );
}

// Illustrative SR&ED credit: enhanced 35% refundable rate on the first $6M for CCPCs,
// basic 15% otherwise. Not tax advice; provincial programs are not included.
const LIMIT = 6_000_000;

export function SrEdCalculator() {
  const [spend, setSpend] = useState(250000);
  const [ccpc, setCcpc] = useState(true);

  const credit = ccpc
    ? Math.min(spend, LIMIT) * 0.35 + Math.max(spend - LIMIT, 0) * 0.15
    : spend * 0.15;
  const fmt = (n) => n.toLocaleString("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 });

  return (
    <figure className="sc-tool" data-testid="sc-sred">
      <p className="sc-tool__eyebrow">Interactive · Federal SR&amp;ED credit (illustrative)</p>
      <h3 className="sc-tool__title">What rate applies to your qualifying spend?</h3>
      <div className="sc-tool__inputs">
        <label>
          Qualifying SR&amp;ED spend (CAD)
          <input type="number" min="0" step="10000" value={spend} onChange={(e) => setSpend(Number(e.target.value) || 0)} />
        </label>
        <label className="sc-tool__check">
          <input type="checkbox" checked={ccpc} onChange={(e) => setCcpc(e.target.checked)} />
          Canadian-controlled private corporation
        </label>
      </div>
      <div className="sc-tool__stats">
        <div className="sc-tool__hi">
          <span>Estimated federal credit</span>
          <strong>{fmt(credit)}</strong>
          <small>{ccpc ? "35% on first $6M, 15% above" : "15% basic rate"}</small>
        </div>
      </div>
      <figcaption>
        General information only, not tax advice. Eligibility and the final amount depend on the facts of each project.
      </figcaption>
    </figure>
  );
}

// Three repeatable steps as a simple SVG flow.
export function ThreeSteps() {
  const steps = [
    { n: "01", t: "Pick one repeating task", d: "Make it specific and measurable." },
    { n: "02", t: "Set a checkpoint and a measure", d: "Who reviews, and what success looks like." },
    { n: "03", t: "Review monthly, then expand", d: "Keep what works. Add the next task." },
  ];
  return (
    <figure className="sc-tool sc-steps" data-testid="sc-steps">
      <svg viewBox="0 0 900 220" role="img" aria-label="Three steps: pick a task, set a checkpoint, review monthly">
        {steps.map((s, i) => {
          const x = 20 + i * 300;
          return (
            <g key={s.n}>
              <rect x={x} y="30" width="260" height="160" fill="none" stroke="var(--paper)" strokeOpacity="0.25" />
              <rect x={x} y="30" width="260" height="2" fill="var(--acid)" />
              <text x={x + 20} y="78" fill="var(--acid)" fontFamily="'Azeret Mono', monospace" fontSize="14" letterSpacing="3">
                {s.n}
              </text>
              <text x={x + 20} y="118" fill="var(--paper)" fontFamily="Archivo, Arial, sans-serif" fontWeight="700" fontSize="20">
                {s.t}
              </text>
              <text x={x + 20} y="150" fill="var(--muted)" fontFamily="Manrope, Arial, sans-serif" fontSize="14">
                {s.d}
              </text>
              {i < steps.length - 1 && (
                <path d={`M${x + 268} 110 h24`} stroke="var(--acid)" strokeWidth="2" fill="none" />
              )}
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
