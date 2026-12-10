import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import useLenis from "@/hooks/useLenis";
import Nav from "@/components/site/Nav";
import ContactCTA from "@/components/site/ContactCTA";

const BOOKING_URL = "https://cal.com/purmehdi/30min";
// Set these when confirmed. Empty values are simply not shown.
const CLOSE_DATE = "";
const CURRENCY = "";

const PRICE = `$599${CURRENCY ? ` ${CURRENCY}` : ""}`;
const BODY = "text-[#C9C8C2]";

const STEPS = [
  { m: "Month 1", t: "Lead follow-up", d: "Every new inquiry gets a reply within minutes, scored and logged.", cls: "bg-[var(--ink-3)] md:min-h-[190px]" },
  { m: "Month 2", t: "Inbox triage", d: "Email is sorted and drafted for you. You only handle what truly needs you.", cls: "bg-[#25252A] md:min-h-[250px]" },
  { m: "Month 3", t: "Weekly reporting", d: "Monday's numbers arrive pulled together and summarized before you sit down.", cls: "bg-[#303036] md:min-h-[310px]" },
  { m: "Month 4", t: "Intake forms", d: "Form answers land in your records, tidy, with a confirmation already sent.", cls: "bg-[var(--acid)] text-[var(--ink)] md:min-h-[370px]", accent: true },
];

const WEEKS = [
  { w: "Week 1", t: "Pick it", d: "A 30-minute call. You complete a short worksheet beforehand, so we choose the task with the clearest payoff and the clearest rules. Your logins and a few real examples come to us this week." },
  { w: "Weeks 2 and 3", t: "Watch it built", d: "A 45-minute working session on your own tools. You see what starts the agent, what it is told to do, and what it is allowed to touch, so you understand every part." },
  { w: "Weeks 4 and 5", t: "Trust it", d: "The agent starts in review mode and you approve every result. Then simple cases run alone while tricky ones wait for you. We close with a 30-minute review and your one-page report." },
];

const GET = [
  ["One working agent", "live in your business and doing real work."],
  ["A one-page report", "on what it did, how accurate it was, and the hours it saved."],
  ["Your Agent Brief", "a plain one-page plan of what the agent does and what it never does."],
  ["Three short calls", "of 30, 45 and 30 minutes, built around decisions, not lectures."],
  ["Email help", "between calls, answered within 48 hours, up to 3 requests a month."],
  ["A next step chosen together", "so month two starts with a plan, not a blank page."],
];

const FINE = [
  ["Not included.", "Custom integrations, agents outside the four on the menu, and same-day or urgent fixes. We are happy to quote these as add-ons."],
  ["Paid by you directly.", "AI subscriptions, model usage and API fees go straight from your own accounts to the providers. The monthly price covers our time only, and we help you set a monthly spend limit."],
  ["What we need from you.", "One person who can approve results and reply within 48 hours, and logins to the tools the agent uses within 5 business days of the first call. Unused calls and help requests do not roll over."],
];

function BookButton({ children = "Reserve a spot", tone = "acid" }) {
  const cls =
    tone === "acid"
      ? "bg-[var(--acid)] text-[var(--ink)] hover:bg-[var(--paper)]"
      : "border border-[var(--paper)] text-[var(--paper)] hover:bg-[var(--paper)] hover:text-[var(--ink)]";
  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-[52px] items-center gap-3 px-7 font-mono text-[12px] uppercase tracking-[0.2em] transition-colors duration-300 ${cls}`}
    >
      {children}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}

export default function Offer() {
  useLenis();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "AI Agent Program | NEX3";
  }, []);

  return (
    <main data-testid="agent-program-page" className="relative bg-[var(--ink)]">
      <Nav />

      {/* Hero */}
      <section className="mx-auto max-w-[1400px] px-5 pb-20 pt-32 sm:px-10 sm:pt-36">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--acid)]"
        >
          AI agent program{CLOSE_DATE ? ` · Offer closes ${CLOSE_DATE}` : " · Year-end offer"}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display mt-6 max-w-5xl text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] sm:text-6xl lg:text-7xl"
        >
          Every month, one task in your business stops needing you.
        </motion.h1>
        <p className={`mt-8 max-w-2xl text-base leading-relaxed sm:text-lg ${BODY}`}>
          Each month we build one working AI agent for the task that eats your week, show you exactly how it works,
          and hand you a one-page report on what it saved. Start with the task that annoys you most.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
          <BookButton />
          <p className={`text-base ${BODY}`}>
            <strong className="text-[var(--paper)]">{PRICE} a month</strong>, month to month. 15 spots.
          </p>
        </div>
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
          Reserving starts with a free 30-minute call
        </p>
      </section>

      {/* Staircase */}
      <section className="border-y hairline bg-[var(--ink-2)]">
        <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-10 sm:py-24">
          <h2 className="font-display max-w-3xl text-3xl leading-[1.05] tracking-tight sm:text-5xl">
            Your first agent is only the first step.
          </h2>
          <p className={`mt-5 max-w-2xl text-base sm:text-lg ${BODY}`}>
            You choose the order. Every agent keeps working after its month ends, so each one builds on the last.
          </p>
          <ol className="mt-12 grid grid-cols-1 gap-4 border-b-4 border-[var(--paper)] md:grid-cols-4 md:items-end">
            {STEPS.map((s) => (
              <li key={s.m} className={`p-6 ${s.cls}`}>
                <div className={`font-mono text-[11px] uppercase tracking-[0.22em] ${s.accent ? "text-[var(--ink)]" : "text-[var(--acid)]"}`}>
                  {s.m}
                </div>
                <h3 className="font-display mt-3 text-xl leading-tight tracking-tight">{s.t}</h3>
                <p className={`mt-3 text-sm leading-snug ${s.accent ? "text-[var(--ink)]" : BODY}`}>{s.d}</p>
              </li>
            ))}
          </ol>
          <p className={`mt-6 max-w-3xl text-sm sm:text-base ${BODY}`}>
            These are the four agents on the starting menu. By the fourth you will have scored, built and monitored four
            processes yourself, and you will be able to spot the fifth without us.
          </p>
        </div>
      </section>

      {/* Month by week */}
      <section className="mx-auto max-w-[1400px] px-5 py-20 sm:px-10 sm:py-24">
        <h2 className="font-display max-w-3xl text-3xl leading-[1.05] tracking-tight sm:text-5xl">
          A month, week by week.
        </h2>
        <p className={`mt-5 max-w-2xl text-base sm:text-lg ${BODY}`}>
          You are never handed a black box. You watch each agent get built, then you watch it earn your trust.
        </p>
        <div className="mt-12 grid grid-cols-1 gap-px border hairline bg-[var(--line)] md:grid-cols-3">
          {WEEKS.map((w) => (
            <div key={w.w} className="bg-[var(--ink-2)] p-8">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--acid)]">{w.w}</div>
              <h3 className="font-display mt-4 text-2xl tracking-tight">{w.t}</h3>
              <p className={`mt-3 text-sm leading-relaxed sm:text-base ${BODY}`}>{w.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What you leave with */}
      <section className="border-y hairline bg-[var(--ink-2)]">
        <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-10 sm:py-24">
          <h2 className="font-display max-w-3xl text-3xl leading-[1.05] tracking-tight sm:text-5xl">
            What you leave with, every month.
          </h2>
          <ul className="mt-12 grid grid-cols-1 gap-x-12 gap-y-6 md:grid-cols-2">
            {GET.map(([b, rest]) => (
              <li key={b} className="flex gap-4">
                <Check className="mt-1 h-5 w-5 flex-none text-[var(--acid)]" aria-hidden="true" />
                <p className={`text-base leading-relaxed ${BODY}`}>
                  <strong className="text-[var(--paper)]">{b}</strong> {rest}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Price */}
      <section id="reserve" className="mx-auto max-w-[1400px] px-5 py-20 sm:px-10 sm:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <div className="font-display text-7xl font-extrabold leading-none tracking-[-0.04em] text-[var(--acid)] sm:text-8xl">
              {PRICE}
            </div>
            <p className="mt-5 text-xl">per month, month to month. One agent every month, stop any month.</p>
            <p className="mt-2 text-sm text-[var(--muted)]">
              15 spots only.{CLOSE_DATE ? ` Offer closes ${CLOSE_DATE}.` : ""}
            </p>
          </div>
          <div>
            <BookButton />
            <p className="mt-4 text-sm text-[var(--muted)]">Booking opens a free 30-minute call with the Nex3 team.</p>
          </div>
        </div>
      </section>

      {/* Fine print */}
      <section className="mx-auto max-w-[1400px] px-5 pb-24 sm:px-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">
          The fine print, in plain words
        </div>
        <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-3">
          {FINE.map(([b, t]) => (
            <p key={b} className={`text-sm leading-relaxed ${BODY}`}>
              <strong className="text-[var(--paper)]">{b}</strong> {t}
            </p>
          ))}
        </div>
      </section>

      <ContactCTA />
    </main>
  );
}
