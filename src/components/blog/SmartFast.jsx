const CARDS = [
  {
    tone: "teal",
    tag: "Fastest here",
    name: "Amazon Ergo",
    desc: "Amazon’s open-weight model for coding, software engineering, and agentic workflows.",
    best: "Fast, customizable agents",
    time: "8.5 min",
    score: 38,
  },
  {
    tone: "blue",
    tag: "Best balance",
    name: "GPT-6.2 Sol (max)",
    desc: "OpenAI’s general-purpose model for everyday coding, writing, and multi-step professional work.",
    best: "Capability–speed balance",
    time: "10.4 min",
    score: 57,
  },
  {
    tone: "coral",
    tag: "Highest score",
    name: "Claude Fable 5.2 (max)",
    desc: "Anthropic’s high-capability model for complex coding, research, and long-running technical work.",
    best: "Difficult, accuracy-focused tasks",
    time: "41.6 min",
    score: 65,
  },
];

export default function SmartFast() {
  return (
    <figure className="wide-visual sf" aria-labelledby="sf-title">
      <p className="sf__eyebrow">Speed and intelligence</p>
      <h3 className="sf__title" id="sf-title">
        Smart can also be fast
      </h3>
      <ul className="sf__grid">
        {CARDS.map((c) => (
          <li key={c.name} className={`sf__card sf__card--${c.tone}`}>
            <p className="sf__tag">{c.tag}</p>
            <h4 className="sf__name">{c.name}</h4>
            <p className="sf__desc">{c.desc}</p>
            <hr className="sf__rule" />
            <p className="sf__best">
              <b>Best for:</b> {c.best}
            </p>
            <p className="sf__time">{c.time}</p>
            <p className="sf__unit">per benchmark task</p>
            <p className="sf__score">Score {c.score}</p>
          </li>
        ))}
      </ul>
      <figcaption className="sf__note">
        Exact values from the public 11-model comparison summary on{" "}
        <a href="https://artificialanalysis.ai/" target="_blank" rel="noreferrer">
          Artificial Analysis
        </a>
        . Lower time is faster. Retrieved 2 Dec 2026.
      </figcaption>
    </figure>
  );
}
