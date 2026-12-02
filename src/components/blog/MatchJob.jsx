// "Different jobs need different tests" — matches kinds of work to the
// Artificial Analysis capability tests that matter most for them.
const JOBS = [
  {
    title: "Money & business",
    fields: "Finance • strategy • economics",
    tests: "Documents, knowledge, automation",
    tone: "acid",
  },
  {
    title: "People & rules",
    fields: "Healthcare • legal",
    tests: "Accuracy, long context, low hallucination",
    tone: "paper",
  },
  {
    title: "Building things",
    fields: "Engineering • coding",
    tests: "Repositories, terminals, science",
    tone: "muted",
  },
];

export default function MatchJob() {
  return (
    <figure className="wide-visual match-job">
      <p className="match-job__eyebrow">Match the model to the work</p>
      <h3 className="match-job__title">Different jobs need different tests</h3>
      <ul className="match-job__rows">
        {JOBS.map((j, i) => (
          <li key={j.title} className={`match-job__row match-job__row--${j.tone}`}>
            <span className="match-job__num">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <p className="match-job__name">{j.title}</p>
              <p className="match-job__fields">{j.fields}</p>
            </div>
            <div className="match-job__tests">
              <span className="match-job__label">Look for</span>
              {j.tests}
            </div>
          </li>
        ))}
      </ul>
      <figcaption>
        Plain-language summary of the public capability-index methodology. Per-model industry scores were not exported.
      </figcaption>
    </figure>
  );
}
