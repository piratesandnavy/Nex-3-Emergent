// Sequence reads as one story: plan without decks, spark ideas, use AI,
// build (studio, agents, games), cut the hype, then hire and grow the team.
const WORDS = [
  "PLAN",
  "NO 6-MONTH DECKS",
  "NEX3iDEAS",
  "NEX3Ai",
  "BUILD",
  "NEX3Studio",
  "NEX3Agents",
  "NEX3Games",
  "NO HYPE",
  "NEX3Workshops",
  "HIRE",
  "NEX3MBA+",
  "NO JARGON",
  "AI",
];

// Words starting with "NEX3" render the brand in bold and the rest in light weight.
function renderWord(w) {
  if (w.startsWith("NEX3")) {
    return (
      <>
        <span className="font-bold">NEX3</span>
        <span className="font-light">{w.slice(4)}</span>
      </>
    );
  }
  return w;
}

export default function Marquee() {
  const row = [...WORDS, ...WORDS];
  return (
    <section
      data-testid="marquee"
      className="overflow-hidden border-b hairline py-8"
      aria-hidden="true"
    >
      <div className="flex w-max marquee-track">
        {row.map((w, i) => (
          <div key={i} className="flex items-center">
            <span className="font-display px-8 text-3xl tracking-tight text-[var(--paper)] sm:text-5xl">
              {renderWord(w)}
            </span>
            <span className="text-2xl text-[var(--acid)] sm:text-4xl">✳</span>
          </div>
        ))}
      </div>
    </section>
  );
}
