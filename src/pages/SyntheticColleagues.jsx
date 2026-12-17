import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Nex3Logo from "@/components/site/Nex3Logo";
import ThemeToggle from "@/components/site/ThemeToggle";
import { TaskSorter, MeasureSavings, ThreeSteps } from "@/components/blog/SyntheticTools";
import "@/pages/blog.css";
import "@/pages/synthetic.css";

const TITLE = "Synthetic Colleagues: What Changes When AI Is a Collaborator | NEX3 Studio";
const DESCRIPTION =
  "What changes when AI isn’t a tool but a collaborator. A practical guide for small businesses: start small, measure, keep a human in charge, and teach your team.";
const BOOKING_URL = "https://cal.com/purmehdi/30min";

const SOURCES = [
  { label: "BCG, AI at Work 2026", href: "https://www.bcg.com/" },
  { label: "Fortune, Harvard/Workato agent survey", href: "https://fortune.com/" },
  { label: "People Managing People, AI Limbo Report", href: "https://www.cpapracticeadvisor.com/" },
  { label: "Canada Revenue Agency, SR&ED", href: "https://www.canada.ca/en/revenue-agency/services/scientific-research-experimental-development-tax-incentive-program.html" },
  { label: "RCGT, Corporate tax rates 2026", href: "https://www.rcgt.com/" },
  { label: "Government of British Columbia, SR&ED", href: "https://www2.gov.bc.ca/" },
];

function useReadingProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setPct(max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return pct;
}

function usePageMeta() {
  useEffect(() => {
    const prevTitle = document.title;
    let meta = document.querySelector('meta[name="description"]');
    const created = !meta;
    if (created) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    const prevDesc = meta.getAttribute("content");
    document.title = TITLE;
    meta.setAttribute("content", DESCRIPTION);
    window.scrollTo(0, 0);
    return () => {
      document.title = prevTitle;
      if (created) meta.remove();
      else if (prevDesc != null) meta.setAttribute("content", prevDesc);
    };
  }, []);
}

const jump = (id) => (e) => {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
};

function Brand({ className = "" }) {
  return (
    <Link className={`brand ${className}`} to="/" aria-label="NEX3 Consulting Inc. home">
      <Nex3Logo animate={false} color="currentColor" className="brand-logo" testId="sc-brand-logo" />
      <span>NEX3 Consulting Inc.</span>
    </Link>
  );
}

function FirstTaskPrompt() {
  const [draft, setDraft] = useState("");
  const navigate = useNavigate();

  const submit = (event) => {
    event.preventDefault();
    const task = draft.trim();
    const query = task ? `?task=${encodeURIComponent(task)}` : "";
    navigate(`/agent-program${query}`);
  };

  return (
    <form className="sc-first-task" onSubmit={submit}>
      <p className="sc-tool__eyebrow">Try this · Choose your field test</p>
      <h3>Name one task you regularly put off.</h3>
      <div className="sc-first-task__controls">
        <label htmlFor="first-task">Your repeating task</label>
        <div>
          <input
            id="first-task"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="e.g. sending invoice reminders"
          />
          <button type="submit">Build your first AI agent →</button>
        </div>
      </div>
      <p className="sc-first-task__result" aria-live="polite">
        Start with one process that repeats and is easy to measure.
      </p>
    </form>
  );
}

// A pain point the reader can tick. The check is visual only; nothing is stored.
function PainPoint({ children }) {
  const [checked, setChecked] = useState(false);
  return (
    <li style={{ display: "flex", alignItems: "flex-start", gap: 12, borderLeft: "none" }}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => setChecked(event.target.checked)}
        aria-label={`Pick: ${children}`}
        style={{ marginTop: 6, flexShrink: 0, width: 18, height: 18, accentColor: "#d4ff6b", cursor: "pointer" }}
      />
      <span>{children}</span>
    </li>
  );
}

const EMPHASIS = { fontWeight: 700, fontSize: "1.25em", color: "#f5f5f0" };

// A short eligibility question above the SR&ED spotlight. The answer is visual only; nothing is stored.
function CraQuestion() {
  const [choice, setChoice] = useState(null);
  const options = ["Yes", "No", "Not sure"];
  const notes = {
    Yes: "Noted: you have claimed before. Tell us about it in your consult.",
    No: "Noted: no claims yet. The eligibility check below applies to you.",
    "Not sure": "Noted: not sure. We can check your past filings together.",
  };
  return (
    <div style={{ margin: "0 0 24px 0", padding: "24px 28px", background: "#1c1c21", borderTop: "2px solid #d4ff6b" }}>
      <p
        style={{
          margin: "0 0 10px 0",
          fontFamily: "ui-monospace, monospace",
          fontSize: 12,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "#d4ff6b",
          fontWeight: 700,
        }}
      >
        Eligibility check
      </p>
      <h3 style={{ margin: "0 0 20px 0", fontSize: 26, fontWeight: 700, lineHeight: 1.2, color: "#f5f5f0" }}>
        Have you claimed SR&amp;ED or other CRA incentives before?
      </h3>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        {options.map((label) => {
          const selected = choice === label;
          return (
            <button
              key={label}
              type="button"
              aria-pressed={selected}
              onClick={() => setChoice(label)}
              style={{
                padding: "12px 22px",
                fontFamily: "ui-monospace, monospace",
                fontWeight: 700,
                letterSpacing: "0.12em",
                fontSize: 14,
                cursor: "pointer",
                background: selected ? "#d4ff6b" : "transparent",
                color: selected ? "#0a0a0a" : "#f5f5f0",
                border: `2px solid ${selected ? "#d4ff6b" : "#f5f5f0"}`,
              }}
            >
              {label.toUpperCase()}
            </button>
          );
        })}
      </div>
      {choice && (
        <p aria-live="polite" style={{ marginTop: 14, fontSize: 14, color: "#c9c8c2" }}>
          {notes[choice]}
        </p>
      )}
    </div>
  );
}

// The key point, with a reader response. The choice is visual only; nothing is stored.
function AgreeCallout() {
  const [choice, setChoice] = useState(null);
  const buttonBase = {
    padding: "14px 26px",
    fontFamily: "ui-monospace, monospace",
    fontWeight: 700,
    letterSpacing: "0.12em",
    fontSize: 14,
    cursor: "pointer",
  };
  return (
    <>
      <aside
        className="sc-callout"
        style={{
          fontSize: "1.5em",
          fontWeight: 700,
          color: "#f5f5f0",
          lineHeight: 1.35,
          background: "#1c1c21",
          padding: "28px 32px",
          border: "2px solid #d4ff6b",
          margin: "24px 0",
        }}
      >
        It does not need to replace you to save you hours each week. It only needs to take over the parts that do not
        require your judgment.
      </aside>
      <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
        <button
          type="button"
          aria-pressed={choice === "agree"}
          onClick={() => setChoice("agree")}
          style={{ ...buttonBase, background: "#d4ff6b", color: "#0a0a0a", border: "2px solid #d4ff6b" }}
        >
          AGREE
        </button>
        <button
          type="button"
          aria-pressed={choice === "disagree"}
          onClick={() => setChoice("disagree")}
          style={{ ...buttonBase, background: "transparent", color: "#f5f5f0", border: "2px solid #f5f5f0" }}
        >
          DISAGREE
        </button>
      </div>
      {choice && (
        <p aria-live="polite" style={{ marginTop: 12, fontSize: 14, color: "#c9c8c2" }}>
          {choice === "agree"
            ? "Noted: you agree that AI should take over the work that does not need your judgment."
            : "Noted: you disagree. Let us talk about where your judgment has to stay."}
        </p>
      )}
    </>
  );
}

export default function SyntheticColleagues() {
  usePageMeta();
  const progress = useReadingProgress();

  return (
    <div className="blog-page" data-testid="synthetic-page">
      <div className="progress-wrap" aria-label={`Reading progress: ${progress}%`}>
        <span>Reading progress</span>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <strong>{progress}%</strong>
      </div>

      <header className="site-header">
        <Brand />
        <div className="nex3-article-actions">
          <ThemeToggle />
        <nav aria-label="Article navigation">
          <a href="#helpful" onClick={jump("helpful")}>Start</a>
          <a href="#measure" onClick={jump("measure")}>Measure</a>
          <a href="#human" onClick={jump("human")}>Human</a>
          <a href="#team" onClick={jump("team")}>Team</a>
          <a href="#sred" onClick={jump("sred")}>SR&amp;ED</a>
        </nav>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="hero">
          <img className="botanical botanical-hero" alt="" aria-hidden="true" src="/images/blog/botanical-branch.webp" />
          <div className="hero-copy">
            <h1>Synthetic Colleagues</h1>
            <p className="dek">What changes when AI isn’t a tool, but a collaborator?</p>
            <p className="date">6 December 2026 · 7 minute read</p>
            <p className="standfirst">
              Your business doesn’t need an AI department. It needs a helpful colleague.
            </p>
          </div>
          <figure className="sc-hero-art">
            <img
              src="/images/blog/collaboration-orbit.png"
              alt="A business owner with email, scheduling, invoice and research tasks moving around her"
              width="1536"
              height="1024"
            />
          </figure>
        </section>

        {/* Opening */}
        <section id="helpful" className="sc-section">
          <p className="eyebrow">The question</p>
          <h2>Should AI replace my employees or empower them?</h2>
          <div className="sc-intro-split">
            <div className="reading-copy">
              <p>
                If you run a small business, you have probably heard that AI will change everything. You may also have
                noticed that most of the people saying so work for large companies with teams of engineers. You have a
                payroll to meet, customers to call back, and a list of tasks that never gets shorter. The question is not
                whether AI matters. It is whether it can help you without a six-month project and a budget you do not have.
              </p>
              <p>
                The good news is that it can, and the change is already reaching ordinary offices. Many of the workers
                now using AI agents are not in tech companies. They are doing bookkeeping, scheduling, customer follow-up,
                and research, the same jobs you do.
              </p>
            </div>
            <figure className="sc-intro-figure">
              <img
                src="/images/blog/ai-helpful-colleague.webp"
                alt="A small business owner working at a laptop while AI helpers handle bookkeeping, email, files and scheduling around him"
                width="1400"
                height="1050"
                loading="eager"
              />
            </figure>
          </div>
          <div className="sc-stat-row">
            <div className="sc-stat">
              <strong>30%</strong>
              <span>Organizations with AI agents in workflows, 2026</span>
            </div>
            <div className="sc-stat">
              <strong>13%</strong>
              <span>The same measure a year earlier</span>
            </div>
          </div>
          <p className="section-intro">
            More than twice as many respondents as last year say their organizations have integrated AI agents into
            workflows, according to BCG’s 2026 AI at Work survey.
          </p>
        </section>

        {/* Where AI helps */}
        <section className="sc-section sc-section--tinted">
          <p className="eyebrow">Where to begin</p>
          <h2>
            AI is best at the work you already <em><u>dread</u></em>
          </h2>
          <div className="two-column">
            <div className="reading-copy">
              <p>Think about the parts of your week that drain you:</p>
              <ul className="sc-list" style={{ listStyle: "none", paddingLeft: 0 }}>
                <PainPoint>Writing the same follow-up email for the fifth time.</PainPoint>
                <PainPoint>Digging through invoices to find one missing number.</PainPoint>
                <PainPoint>Answering the same three questions from new customers.</PainPoint>
                <PainPoint>Summarizing a long supplier contract before a call.</PainPoint>
              </ul>
              <p>These tasks are repetitive, time-consuming, and rarely the reason you started your business.</p>
            </div>
            <div className="reading-copy">
              <p>
                That is where AI tends to help most right away. It can draft, sort, summarize, and check. It can read a
                stack of messages and tell you which ones need an answer today.
              </p>
              <AgreeCallout />
            </div>
          </div>
          <FirstTaskPrompt />
        </section>

        {/* Start small */}
        <section id="measure" className="sc-section">
          <p className="eyebrow">Start small</p>
          <h2>Start small, and measure what changes</h2>
          <div className="two-column">
            <div className="reading-copy">
              <p>
                <span style={EMPHASIS}>The most common mistake we see is trying to automate everything at once.</span> A better approach is to choose
                one process that repeats, is easy to measure, and would not be disastrous if it went wrong for a week.
                Quote requests are a good example. Invoice reminders are another.
              </p>
              <p>
                Before you start, write down how long the task takes now and roughly how often it happens. After a month,
                compare. If the numbers did not move, you have learned something useful for almost no money. If they did,
                you have a pattern you can repeat in the next area.
              </p>
              <p>At NEX3, we provide our clients with this support as standard service.</p>
            </div>
            <MeasureSavings />
          </div>
        </section>

        {/* Simple way to begin */}
        <section className="sc-section">
          <p className="eyebrow">A simple way to begin</p>
          <h2>Three repeatable steps</h2>
          <p className="section-intro">
            Three repeatable steps work for most small businesses. Sign up for NEX3 Founders Program and:
          </p>
          <ThreeSteps />
          <figure className="sc-editorial-art sc-editorial-art--wide">
            <img src="/images/blog/repeat-loop.png" alt="A business owner moving one task through a repeat-and-review loop" loading="lazy" />
            <figcaption>Pick one task. Set a checkpoint. Measure. Review. Add the next task only when the first is reliable.</figcaption>
          </figure>
          <ol className="sc-list">
            <li>Pick one task that repeats every week. Make it specific, such as “turn each new lead into a drafted reply within an hour.”</li>
            <li>Set a human checkpoint and a measure. Decide who reviews the output and what success looks like, such as response time or hours saved.</li>
            <li>Review monthly, then expand. Keep what works, fix what does not, and add the next task only after the first one runs reliably.</li>
          </ol>
          <p className="reading-copy">
            Repeat that cycle and you will have a working system in a few months, built on your own results rather than
            someone else’s hype.
          </p>
        </section>

        {/* Human in charge */}
        <section id="human" className="sc-section sc-section--tinted">
          <p className="eyebrow">Keep a human in charge</p>
          <h2>Treat it as a new hire, not a trusted veteran</h2>
          <div className="two-column">
            <div className="reading-copy">
              <p>
                There is a temptation to treat an AI system as if it were a fully trusted employee on day one. Do not do
                that. One Harvard and Workato survey of more than 600 tech leaders, reported by Fortune, found that just 6%
                said they fully trust agents with essential operations at all. That skepticism is healthy, and it applies
                to you.
              </p>
              <p>
                Decide in advance what the system may do alone, what needs your approval, and what it should never touch.
                A sensible rule for a small business is that anything involving money, legal commitments, or a
                customer’s personal information gets a human check. Everything else can move faster, with spot checks.
              </p>
              <p>Give the system a clear role and review its work the way you would review a new hire’s first month.</p>
            </div>
            <TaskSorter />
          </div>
          <figure className="sc-editorial-art sc-editorial-art--wide">
            <img
              src="/images/blog/decision-boundary.png"
              alt="Tasks moving from autonomous work through spot checks to human approval"
              loading="lazy"
            />
            <figcaption>Move quickly where the risk is low. Keep a person at the consequential boundary.</figcaption>
          </figure>
        </section>

        {/* Team */}
        <section id="team" className="sc-section">
          <p className="eyebrow">Your people</p>
          <h2>Your team needs to learn too</h2>
          <div className="sc-team-layout">
            <figure className="sc-editorial-art">
              <img src="/images/blog/team-learning.png" alt="Three colleagues reviewing an AI-assisted workflow together" loading="lazy" />
            </figure>
            <div className="reading-copy">
              <p>
                If you have employees, or a bookkeeper or consultant who works with you, the change will touch them. People
                who feel left out of an AI rollout tend to resist it, quietly or openly. People who are taught to use it tend
                to find it useful.
              </p>
              <p>
                Yet only 36% of workers say they have received training on how to work with AI agents, according to one
                recent study. At NEX3, we take teaching your team as a priority, and it pays off the first time someone
                catches an error in the automated system that can save a customer or money.
              </p>
              <Link
                to="/agent-program"
                style={{
                  display: "inline-block",
                  background: "#d4ff6b",
                  color: "#0a0a0a",
                  fontFamily: "ui-monospace, monospace",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  fontSize: 14,
                  padding: "18px 26px",
                  textDecoration: "none",
                  margin: "8px 0",
                }}
              >
                LET US PROVIDE YOUR TRAINING →
              </Link>
            </div>
          </div>
        </section>

        {/* SR&ED */}
        <section id="sred" className="sc-section sc-section--tinted">
          <p className="eyebrow">The cost of a checkpoint</p>
          <h2>Hire the human half-priced?</h2>
          <div className="two-column sred-layout">
            <div className="reading-copy sred-copy">
              <p>
                <span style={{ fontWeight: 700, color: "#f5f5f0" }}>
                  A human checkpoint costs money, and for a small business that cost is felt fast. If you are in Canada,
                  the SR&amp;ED tax incentive can change the math.
                </span>
              </p>
              <p>
                Canadian-controlled private corporations may earn a refundable credit at the enhanced 35% rate, up to a
                $6M expenditure limit. Everyone else gets less: the federal basic rate is 15%, and provinces can add to it.
              </p>
              <p>
                Our SR&amp;ED partners handle the claim and deal with the CRA on your behalf. Outcomes vary, so treat this
                as a path to evaluate, not a guarantee.
              </p>
              <p>
                This section is general information, not tax advice; confirm eligibility with a qualified advisor before you
                plan around it.
              </p>
            </div>
            <div>
              <CraQuestion />
            <aside className="eligibility-spotlight" style={{ position: "relative" }}>
              <img
                src="/images/blog/qminded-logo.png"
                alt="QMinded"
                width="200"
                height="71"
                style={{ position: "absolute", top: 20, right: 24, width: 120, height: "auto", pointerEvents: "none" }}
              />
              <p className="eyebrow">Spotlight · Eligibility</p>
              <h3>Does your work qualify?</h3>
              <p className="eligibility-spotlight__lede">
                SR&amp;ED funds systematic investigation aimed at overcoming technological uncertainty, not routine oversight.
              </p>
              <div className="eligibility-spotlight__grid">
                <div>
                  <p className="eligibility-spotlight__tag">Usually does not qualify</p>
                  <p>Reviewing an agent’s daily output</p>
                </div>
                <div>
                  <p className="eligibility-spotlight__tag eligibility-spotlight__tag--yes">May qualify</p>
                  <ul>
                    <li>Designing test methods for an agent</li>
                    <li>Investigating why it fails on new kinds of cases</li>
                    <li>Redesigning its decision rules</li>
                  </ul>
                </div>
              </div>
              <p className="eligibility-spotlight__note">
                Keep time logs and project notes from day one. The claim depends on evidence, not intentions.
              </p>
            </aside>
            </div>
          </div>
        </section>

        {/* Professionals */}
        <section className="sc-section sc-section--tinted">
          <p className="eyebrow">Beyond business owners</p>
          <h2>Where professionals fit in</h2>
          <div className="sc-team-layout sc-team-layout--text-first">
          <div className="reading-copy">
            <p>
              Maybe you are not running a business. Maybe you are an accountant, a teacher, a nurse, a real estate agent,
              or simply someone whose partner, parent, or friend keeps asking what this AI thing is. The same logic applies.
              Start with the task that wastes your time.
            </p>
            <p>
              At NEX3, we work with small business owners and professionals who want practical AI without the jargon or the
              overbuilt systems. We start with your actual work, explain each step in plain language, and measure the results
              with you. For the SR&amp;ED side, our partners handle the CRA interface and advocacy so you can focus on running
              the business.
            </p>
          </div>
          <figure className="sc-editorial-art">
            <img
              src="/images/blog/professional-at-home.webp"
              alt="A professional working through an AI-assisted task on her laptop at the kitchen counter"
              width="1672"
              height="941"
              loading="lazy"
            />
          </figure>
          </div>
        </section>

        {/* Sources */}
        <section id="sources" className="sources">
          <h2>Sources</h2>
          <div className="source-links">
            {SOURCES.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="nex3-cta sc-cta" aria-labelledby="sc-cta-title">
          <div className="nex3-cta__brand">
            <Link className="nex3-cta__logo" to="/" aria-label="NEX3 Inc. home">
              <Nex3Logo animate={false} color="currentColor" testId="sc-cta-logo" />
              <span>Inc.</span>
            </Link>
            <span className="nex3-cta__tag">Advisory · Plan / Build / Hire</span>
          </div>
          <div>
            <p className="nex3-cta__eyebrow">Your next decision</p>
            <h2 className="nex3-cta__title" id="sc-cta-title">
              If you would like help choosing your first task, reach out.
            </h2>
            <p className="nex3-cta__text">
              We will talk it through with you, step by step, in plain language. No jargon, no hype, no six-month decks.
            </p>
          </div>
          <div className="nex3-cta__actions">
            <Link className="nex3-cta__btn nex3-cta__btn--primary" to="/agent-program">
              Build your first AI agent <span aria-hidden="true">→</span>
            </Link>
            <a className="nex3-cta__btn nex3-cta__btn--ghost" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              Book a call with NEX3 consultants <span aria-hidden="true">→</span>
            </a>
            <Link className="nex3-cta__btn nex3-cta__btn--ghost" to="/studio">
              Back to the studio <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </main>

      <footer className="blog-footer">
        <Brand className="footer-brand" />
        <a href="#top" onClick={jump("top")}>Back to top ↑</a>
      </footer>
    </div>
  );
}

