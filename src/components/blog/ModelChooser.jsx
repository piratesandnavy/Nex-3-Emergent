import { useMemo, useState } from "react";
import { LABS, LOGO_BASE, pickStops } from "@/components/blog/modelData";

const ROWS = [
  {
    key: "intel",
    lo: "Practical",
    hi: "Advanced",
    title: "Is it smart enough?",
    text: "Test it on examples from your real work.",
    fmt: (v) => `Intelligence score ${v}`,
  },
  {
    key: "time",
    lo: "Instant",
    hi: "Deliberate",
    title: "Is it fast enough?",
    text: "Decide how long people or systems can wait.",
    fmt: (v) => `${v} min per task`,
  },
  {
    key: "cost",
    lo: "Lean",
    hi: "Premium",
    title: "Is it affordable at your scale?",
    text: "Count retries, review, and error correction.",
    fmt: (v) => `$${v.toFixed(2)} per task`,
  },
];

const STOPS = 7;
const DEFAULT_MODEL = "GPT-6.2 Astra (max)";

function LabLogo({ lab }) {
  const L = LABS[lab];
  const [failed, setFailed] = useState(false);
  return (
    <span className="mc__logo" style={{ "--lab": L.color }} title={L.label}>
      {failed ? (
        <span className="mc__mono">{L.mono}</span>
      ) : (
        <img src={`${LOGO_BASE}${L.file}`} alt={L.label} onError={() => setFailed(true)} />
      )}
    </span>
  );
}

export default function ModelChooser() {
  const models = useMemo(() => pickStops(undefined, STOPS), []);
  // Each scale ranks the same models low → high; one evenly spaced stop per model.
  const order = useMemo(
    () => Object.fromEntries(ROWS.map((r) => [r.key, [...models].sort((a, b) => a[r.key] - b[r.key])])),
    [models],
  );
  const n = models.length;
  const indexOf = (rowKey, name) => Math.max(0, order[rowKey].findIndex((m) => m.name === name));

  const [pos, setPos] = useState(() =>
    Object.fromEntries(ROWS.map((r) => [r.key, indexOf(r.key, DEFAULT_MODEL)])),
  );

  const placeAll = (name) => setPos(Object.fromEntries(ROWS.map((r) => [r.key, indexOf(r.key, name)])));
  // Tick marks line up with the native thumb centre at each stop.
  const at = (i) => `calc(var(--thumb) / 2 + ${i / (n - 1)} * (100% - var(--thumb)))`;

  return (
    <div className="mc" id="model-chooser">
      <h2 className="mc__title">How to choose the right model</h2>
      <ol className="mc__rows">
        {ROWS.map((r, ri) => {
          const list = order[r.key];
          const m = list[pos[r.key]];
          const tied = list.some((o) => o !== m && o[r.key] === m[r.key]);
          return (
            <li className="mc__row" key={r.key}>
              <p className="mc__q">
                {ri + 1}. <strong>{r.title}</strong> {r.text}
              </p>
              <div className="mc__scale">
                <span>{r.lo}</span>
                <div className="mc__track">
                  {list.slice(1, -1).map((_, k) => (
                    <i key={k} className="mc__tick" style={{ left: at(k + 1) }} />
                  ))}
                  <input
                    type="range"
                    min={0}
                    max={n - 1}
                    step={1}
                    value={pos[r.key]}
                    aria-label={`${r.lo} to ${r.hi}`}
                    aria-valuetext={`${m.name}, ${r.fmt(m[r.key])}`}
                    onChange={(e) => setPos((p) => ({ ...p, [r.key]: Number(e.target.value) }))}
                  />
                </div>
                <span>{r.hi}</span>
              </div>
              <button
                className="mc__chip"
                type="button"
                title="Show this model on all three scales"
                onClick={() => placeAll(m.name)}
              >
                <LabLogo key={m.lab} lab={m.lab} />
                <span className="mc__sep" />
                <span className="mc__txt">
                  <b>{m.name}</b>
                  <small>
                    #{pos[r.key] + 1} of {n} · {r.fmt(m[r.key])}
                    {tied ? " (tied)" : ""}
                  </small>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <p className="mc__quote">The most powerful model is not always the most useful one.</p>
      <p className="mc__src">
        Drag a slider to compare the best model from each of the top {n} companies in the{" "}
        <a href="https://artificialanalysis.ai/models" target="_blank" rel="noreferrer">
          Artificial Analysis
        </a>{" "}
        Intelligence Index, one tick per model, ranked low to high (2 Dec 2026). Click a model to place it on all
        three scales. Logos are trademarks of their owners.
      </p>
    </div>
  );
}
