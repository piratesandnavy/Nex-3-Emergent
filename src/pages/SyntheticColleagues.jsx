import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Nex3Logo from "@/components/site/Nex3Logo";
import { TaskSorter, MeasureSavings, SrEdCalculator } from "@/components/blog/SyntheticTools";
import SyntheticHero from "@/components/blog/SyntheticHero";
import { StatBars, Donut, SredTable, CircleSteps } from "@/components/blog/SyntheticCharts";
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

const DREAD = [
  { text: "Writing the same follow-up email for the fifth time.", icon: "email" },
  { text: "Digging through invoices to find one missing number.", icon: "invoice" },
  { text: "Answering the same three questions from new customers.", icon: "support" },
  { text: "Summarizing a long supplier contract before a call.", icon: "contract" },
];

// Small line icons, one per pain point. Stroke uses the acid accent.
const ICON_PATHS = {
  email: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </>
  ),
  invoice: (
    <>
      <path d="M6 3h9l4 4v14H6z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6M9 17h4M9 9h2" />
    </>
  ),
  support: (
    <>
      <path d="M4 12a8 8 0 0 1 16 0" />
      <rect x="3" y="12" width="4" height="6" rx="1.5" />
      <rect x="17" y="12" width="4" height="6" rx="1.5" />
      <path d="M19 18c0 2-2 3-5 3h-2" />
    </>
  ),
  contract: (
    <>
      <path d="M6 3h9l4 4v14H6z" />
      <path d="M14 3v5h5" />
      <path d="M9 12h6M9 16h6" />
    </>
  ),
};

function PainIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="var(--acid)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="sc-card__icon">
      {ICON_PATHS[name]}
    </svg>
  );
}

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

function SredBody() {
  const [open, setOpen] = useState(false);
  return (
    <div className="sc-expand">
      <div className="sc-expand__lead">
        <p>
          A human checkpoint costs money, and for a small business that cost is felt quickly. If you are in Canada, one
          program can change the math: the Scientific Research and Experimental Development (SR&amp;ED) tax incentive.
          Its most generous terms go to Canadian-controlled private corporations, who may earn a refundable investment tax
          credit at the enhanced rate of 35%, up to the expenditure limit of $6M. Because the enhanced credit is
          refundable, a qualifying company can receive cash even when it owes no tax.
        </p>
      </div>
      {open && (
        <div className="sc-expand__more">
          <p>
            Businesses outside that group get less. The federal basic ITC rate is 15%. Provincial programs can add to the
            federal credit. British Columbia, for example, has proposed raising its refundable limit from $3 million to $6
            million for SR&amp;ED qualified BC expenditures.
          </p>
          <p>
            The harder question is eligibility. The program funds systematic investigation aimed at overcoming technological
            uncertainty, not routine oversight. A person who reviews an agent’s daily output usually does not qualify. A
            person who designs test methods for an agent, investigates why it fails on new kinds of cases, or redesigns its
            decision rules may well qualify. Keep time logs and project notes from the start, because the claim depends on
            evidence, not on your intentions.
          </p>
          <p>
            Our SR&amp;ED partners work with clients on the claim itself, communicate with the Canada Revenue Agency on their
            behalf, and advocate for their position when questions arise. In some cases, the awarded amount was deposited
            directly by the CRA. Outcomes vary with the facts of each project, so treat this as a path to evaluate, not a
            guarantee.
          </p>
          <p className="sc-expand__disclaimer">
            This section is general information, not tax advice; confirm eligibility with a qualified advisor before you plan
            around it.
          </p>
        </div>
      )}
      <button type="button" className="sc-more" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        {open ? "Show less" : "Show more"}
        <span aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
    </div>
  );
}

export default function SyntheticColleagues() {
  usePageMeta();
  const progress = useReadingProgress();

  return (
    <div className="blog-page sc-page" data-testid="synthetic-page">
      <div className="progress-wrap" aria-label={`Reading progress: ${progress}%`}>
        <span>Reading progress</span>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <strong>{progress}%</strong>
      </div>

      <header className="site-header">
        <Brand />
        <nav aria-label="Article navigation">
          <a href="#dread" onClick={jump("dread")}>Start</a>
          <a href="#measure" onClick={jump("measure")}>Measure</a>
          <a href="#human" onClick={jump("human")}>Human</a>
          <a href="#sred" onClick={jump("sred")}>SR&amp;ED</a>
          <a href="#begin" onClick={jump("begin")}>Begin</a>
        </nav>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="sc-hero">
          <div className="sc-hero__copy">
            <p className="sc-kicker">Studio essay · Interactive</p>
            <h1>Synthetic Colleagues</h1>
            <p className="dek">What changes when AI isn’t a tool, but a collaborator?</p>
            <p className="date">6 December 2026 · 7 minute read</p>
            <p className="standfirst">
              Your business doesn’t need an AI department. It needs a helpful colleague. NEX3 provides you everything and you
              may be eligible for government tax refunds as well.
            </p>
          </div>
          <div className="sc-hero__art">
            <SyntheticHero />
          </div>
        </section>

        {/* Opening + stats */}
        <section className="sc-section">
          <p className="eyebrow">The question</p>
          <h2>With or Without Six-month Project?</h2>
          <div className="sc-split">
            <div className="reading-copy">
              <p>
                If you run a small business, you have probably heard that AI will change everything. Most of the people saying
                so work for large companies with teams of engineers. You have a payroll to meet, customers to call back, and a
                list of tasks that never gets shorter.
              </p>
              <p>
                The question is not whether AI matters. It is whether it can help you now. Waiting for a perfect plan is a
                decision too, and its cost grows every month as the backlog grows. The shift underway is from long planning
                cycles to short, measurable experiments, where a small change can prove its worth in weeks rather than years.
              </p>
            </div>
            <StatBars
              title="Organizations with AI agents in workflows"
              rows={[
                { label: "2026", value: 30, tone: "acid" },
                { label: "2025", value: 13, tone: "muted" },
              ]}
              caption="More than twice as many respondents as last year, per BCG’s 2026 AI at Work survey."
            />
          </div>
        </section>

        {/* Dread */}
        <section id="dread" className="sc-section sc-section--tinted">
          <p className="eyebrow">Where to begin</p>
          <h2>AI is best at the work you already dread</h2>
          <ol className="sc-cards">
            {DREAD.map((d, i) => (
              <li key={d.text} className="sc-card">
                <span className="sc-card__num">{String(i + 1).padStart(2, "0")}</span>
                <PainIcon name={d.icon} />
                <p>{d.text}</p>
              </li>
            ))}
          </ol>
          <p className="sc-lede">
            These tasks are repetitive, time-consuming, and rarely the reason you started your business. AI can draft, sort,
            summarize, and check. It does not need to replace you to save you hours each week. It only needs to take over the
            parts that do not require your judgment.
          </p>
        </section>

        {/* Measure */}
        <section id="measure" className="sc-section">
          <div className="sc-split">
            <div className="reading-copy">
              <p className="eyebrow">Step one</p>
              <h2>Start small, and measure what changes</h2>
              <p>
                The most common mistake we see is trying to automate everything at once. Choose one process that repeats, is
                easy to measure, and would not be disastrous if it went wrong for a week. Quote requests and invoice reminders
                are good examples.
              </p>
              <p>
                Before you start, write down how long the task takes now and how often it happens. After a month, compare. If
                the numbers did not move, you have learned something for almost no money. At NEX3, we provide this support as
                standard service.
              </p>
            </div>
            <MeasureSavings />
          </div>
        </section>

        {/* Human */}
        <section id="human" className="sc-section sc-section--tinted">
          <div className="sc-split">
            <div className="reading-copy">
              <p className="eyebrow">Step two</p>
              <h2>Treat it as a new hire, not a trusted veteran</h2>
              <p>
                One Harvard and Workato survey of more than 600 tech leaders, reported by Fortune, found that just 6% said they
                fully trust agents with essential operations at all. That skepticism is healthy, and it applies to you.
              </p>
              <p>
                <strong className="sc-leadin">Keep a human in charge.</strong> Decide in advance what the system may do alone, what needs your approval, and what it should never touch.
                Anything involving money, legal commitments, or a customer’s personal information gets a human check.
                Everything else can move faster, with spot checks.
              </p>
            </div>
            <Donut value={6} label="of tech leaders fully trust agents with essential operations" />
          </div>
          <div className="sc-tool-row">
            <TaskSorter />
          </div>
        </section>

        {/* Team */}
        <section className="sc-section">
          <div className="sc-split">
            <div className="reading-copy">
              <p className="eyebrow">Your people</p>
              <h2>Your team needs to learn too</h2>
              <p>
                If you have employees, or a bookkeeper or consultant who works with you, the change will touch them. People who
                feel left out of an AI rollout tend to resist it. People who are taught to use it tend to find it useful.
              </p>
              <p>
                At NEX3, we take teaching your team as a priority. It pays off the first time someone catches an error in the
                automated system that can save a customer or money.
              </p>
              <img src="/images/synthetic/sred-logo.png" alt="SR&amp;ED Education and Resources" className="sc-logo" loading="lazy" />
            </div>
            <Donut value={36} label="of workers say they have been trained to work with AI agents" caption="One recent study, People Managing People." />
          </div>
        </section>

        {/* SR&ED */}
        <section id="sred" className="sc-section sc-section--tinted">
          <p className="eyebrow">The cost of a checkpoint</p>
          <h2>Hire the human half-priced?</h2>
          <p className="sc-lede">
            If you are in Canada, the SR&amp;ED incentive can change the math on a human checkpoint. Compare the rates below.
          </p>
          <SredTable />
          <div className="sc-sred-grid">
            <SredBody />
            <SrEdCalculator />
          </div>
        </section>

        {/* Circle steps + founders CTA */}
        <section id="begin" className="sc-section sc-begin">
          <p className="eyebrow">A simple way to begin</p>
          <h2>Three repeatable steps</h2>
          <a className="sc-founders" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
            <span className="sc-founders__tag">Step zero</span>
            <span className="sc-founders__title">Sign up for NEX3 Founders Program</span>
            <span className="sc-founders__arrow" aria-hidden="true">→</span>
          </a>
          <CircleSteps />
          <p className="sc-lede">
            Repeat that cycle and you will have a working system in a few months, built on your own results rather than someone
            else’s hype.
          </p>
        </section>

        {/* Professionals */}
        <section className="sc-section sc-section--tinted">
          <div className="sc-split">
            <div className="reading-copy">
              <p className="eyebrow">Beyond business owners</p>
              <h2>Where professionals fit in</h2>
              <p>
                Maybe you are an accountant, a teacher, a nurse, a real estate agent, or simply someone whose partner, parent,
                or friend keeps asking what this AI thing is. The same logic applies. Start with the task that wastes your time.
              </p>
            </div>
            <div className="reading-copy">
              <p>
                At NEX3, we work with small business owners and professionals who want practical AI without the jargon or the
                overbuilt systems. We start with your actual work, explain each step in plain language, and measure the results
                with you.
              </p>
              <p>
                For the SR&amp;ED side, our partners handle the CRA interface and advocacy so you can focus on running the business.
              </p>
            </div>
          </div>
        </section>

        {/* Sources */}
        <section id="sources" className="sc-sources">
          <p className="eyebrow">Sources</p>
          <ul className="sc-sources__list">
            {SOURCES.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
              </li>
            ))}
          </ul>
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
            <a className="nex3-cta__btn nex3-cta__btn--primary" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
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
