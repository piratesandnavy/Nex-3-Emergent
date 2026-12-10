import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useReducedMotion } from "framer-motion";
import { ArrowLeftRight, ArrowRight, Check } from "lucide-react";
import useLenis from "@/hooks/useLenis";
import Nav from "@/components/site/Nav";
import ContactCTA from "@/components/site/ContactCTA";

const BOOKING_URL = "https://cal.com/purmehdi/30min";
const CLOSE_DATE = "December 31";
// The price is set and billed in Canadian dollars. USD is a display-only conversion.
// One standard price, plus a founding-member rate for the first clients.
// Founding members keep their rate for FOUNDING_MONTHS. Spots taken come from
// /spots.json ({"started": N}), which Nex3 updates as each client starts paying.
const STANDARD_CAD = 699;
const FOUNDING_CAD = 599;
const FOUNDING_SPOTS = 10;
const FOUNDING_MONTHS = 12;
const TOTAL_SPOTS = 15;
const FALLBACK_STARTED = 0;
// Approximate CAD to USD rate, used only if the live rate cannot be loaded.
const FALLBACK_RATE = 0.72;
const RATE_URL = "https://api.frankfurter.dev/v1/latest?base=CAD&symbols=USD";
const RATE_KEY = "nex3-cad-usd-v1";
const RATE_MAX_AGE_MS = 6 * 60 * 60 * 1000;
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

// Loads today's CAD to USD rate once per browser session, and falls back to an approximate rate.
function useCadUsdRate() {
  const [rate, setRate] = useState(FALLBACK_RATE);
  const [live, setLive] = useState(false);

  useEffect(() => {
    try {
      const cached = JSON.parse(sessionStorage.getItem(RATE_KEY));
      if (cached && Date.now() - cached.at < RATE_MAX_AGE_MS) {
        setRate(cached.rate);
        setLive(true);
        return undefined;
      }
    } catch {}
    const controller = new AbortController();
    fetch(RATE_URL, { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("rate unavailable"))))
      .then((data) => {
        const value = data?.rates?.USD;
        if (typeof value !== "number" || value < 0.3 || value > 1.2) return;
        setRate(value);
        setLive(true);
        try {
          sessionStorage.setItem(RATE_KEY, JSON.stringify({ rate: value, at: Date.now() }));
        } catch {}
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  return { rate, live };
}

// Counts smoothly from the previous amount to the new one.
function AnimatedAmount({ value }) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(value);
  const previous = useRef(value);

  useEffect(() => {
    const from = previous.current;
    previous.current = value;
    if (reduce || from === value) {
      setShown(value);
      return undefined;
    }
    const controls = animate(from, value, {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
  }, [value, reduce]);

  return <span style={{ fontVariantNumeric: "tabular-nums" }}>${shown}</span>;
}

function CurrencyToggle({ currency, onToggle, large = false }) {
  const next = currency === "CAD" ? "USD" : "CAD";
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Price shown in ${currency}. Switch to ${next}`}
      className={`inline-flex min-h-[44px] items-center gap-2 border border-current px-3 font-mono uppercase tracking-[0.18em] text-[var(--paper)] transition-colors duration-300 hover:bg-[var(--paper)] hover:text-[var(--ink)] ${
        large ? "text-[14px]" : "text-[11px]"
      }`}
    >
      <span className="relative inline-block min-w-[4.2ch] overflow-hidden text-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={currency}
            className="inline-block"
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ duration: 0.16 }}
          >
            {currency}
          </motion.span>
        </AnimatePresence>
      </span>
      <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
    </button>
  );
}

function useSpotsStarted() {
  const [started, setStarted] = useState(FALLBACK_STARTED);
  useEffect(() => {
    let cancelled = false;
    fetch(`/spots.json?t=${Date.now()}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        const n = Number(d && d.started);
        if (!cancelled && Number.isFinite(n) && n >= 0) setStarted(Math.floor(n));
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);
  return started;
}

// Founding spots first, then standard-price spots, then sold out.
function spotState(started) {
  if (started < FOUNDING_SPOTS) return { phase: "founding", left: FOUNDING_SPOTS - started, soldOut: false };
  if (started < TOTAL_SPOTS) return { phase: "standard", left: TOTAL_SPOTS - started, soldOut: false };
  return { phase: "standard", left: 0, soldOut: true };
}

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
  const [currency, setCurrency] = useState("CAD");
  const { rate, live } = useCadUsdRate();
  const started = useSpotsStarted();
  const tier = spotState(started);
  const founding = tier.phase === "founding";
  const priceCad = founding ? FOUNDING_CAD : STANDARD_CAD;
  const show = (cad) => (currency === "CAD" ? cad : Math.round(cad * rate));
  const amount = show(priceCad);
  const spotsLine = tier.soldOut
    ? `All ${TOTAL_SPOTS} spots are taken. Book a call to join the waiting list.`
    : founding
      ? `Founding rate: ${tier.left} of ${FOUNDING_SPOTS} spots left. Keep it for ${FOUNDING_MONTHS} months. Then $${show(STANDARD_CAD)}.`
      : `${tier.left} of ${TOTAL_SPOTS - FOUNDING_SPOTS} spots left at the standard price. The founding rate is sold out.`;
  const toggleCurrency = () => setCurrency((c) => (c === "CAD" ? "USD" : "CAD"));
  const rateNote =
    currency === "CAD"
      ? "Billed in Canadian dollars. Click CAD to see US dollars."
      : `About US$${amount}, at ${live ? "today's" : "an approximate"} rate of 1 CAD = ${rate.toFixed(4)} USD. You are billed $${priceCad} CAD.`;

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
          Build your first AI agent program · Offer closes {CLOSE_DATE}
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
          <BookButton>{tier.soldOut ? "Join the waiting list" : "Reserve a spot"}</BookButton>
          <div className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-base ${BODY}`}>
            {founding && (
              <span className="font-display text-2xl text-[var(--muted)] line-through decoration-2 sm:text-3xl" aria-label={`Regular price ${show(STANDARD_CAD)}`}>
                ${show(STANDARD_CAD)}
              </span>
            )}
            <strong className="font-display text-6xl font-extrabold leading-none tracking-[-0.03em] text-[var(--acid)] sm:text-7xl">
              <AnimatedAmount value={amount} />
            </strong>
            <CurrencyToggle currency={currency} onToggle={toggleCurrency} large />
            <span>{founding ? "a month founding rate, regular price $" + show(STANDARD_CAD) + ". Month to month." : "a month, month to month."}</span>
          </div>
        </div>
        <p className="mt-4 text-sm text-[var(--paper)]">{spotsLine}</p>
        <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
          Start with a free 30-minute call. Pay only if you decide to begin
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
            <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
              {founding && (
                <div className="font-display text-4xl text-[var(--muted)] line-through decoration-2 sm:text-5xl" aria-label={`Regular price ${show(STANDARD_CAD)}`}>
                  ${show(STANDARD_CAD)}
                </div>
              )}
              <div className="font-display text-7xl font-extrabold leading-none tracking-[-0.04em] text-[var(--acid)] sm:text-8xl">
                <AnimatedAmount value={amount} />
              </div>
              <CurrencyToggle currency={currency} onToggle={toggleCurrency} large />
            </div>
            <p className="mt-5 text-xl">{founding ? "founding rate per month, locked for 12 months. Regular price $" + show(STANDARD_CAD) + "." : "per month, month to month."} One agent every month, stop any month.</p>
            <p className="mt-2 text-sm text-[var(--muted)]">
              {TOTAL_SPOTS} spots in total. Offer closes {CLOSE_DATE}.
            </p>
            <div className="mt-6 grid max-w-xl grid-cols-2 gap-3">
              <div className={`border p-4 ${founding && !tier.soldOut ? "border-[var(--acid)] bg-[var(--ink-3)]" : "border-[var(--line)] opacity-60"}`}>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">Founding member</div>
                <div className={`font-display mt-1 text-2xl tracking-tight ${founding ? "text-[var(--acid)]" : "line-through"}`}>${show(FOUNDING_CAD)}</div>
                <div className="mt-1 text-xs text-[var(--muted)]">
                  {founding ? `${tier.left} of ${FOUNDING_SPOTS} left. Locked for ${FOUNDING_MONTHS} months.` : "Sold out"}
                </div>
              </div>
              <div className={`border p-4 ${!founding && !tier.soldOut ? "border-[var(--acid)] bg-[var(--ink-3)]" : "border-[var(--line)]"} ${tier.soldOut ? "opacity-60" : ""}`}>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">Standard</div>
                <div className={`font-display mt-1 text-2xl tracking-tight ${!founding && !tier.soldOut ? "text-[var(--acid)]" : ""}`}>${show(STANDARD_CAD)}</div>
                <div className="mt-1 text-xs text-[var(--muted)]">
                  {tier.soldOut ? "Sold out" : founding ? `After the founding spots` : `${tier.left} of ${TOTAL_SPOTS - FOUNDING_SPOTS} left`}
                </div>
              </div>
            </div>
            <p className="mt-6 min-h-[2.5rem] max-w-md text-sm text-[var(--muted)]" aria-live="polite">{rateNote}</p>
          </div>
          <div>
            <BookButton>{tier.soldOut ? "Join the waiting list" : "Reserve a spot"}</BookButton>
            <p className="mt-4 text-sm text-[var(--muted)]">Booking opens a free 30-minute call with the Nex3 team. If it is a fit, you start the monthly plan after the call. Nothing to pay before it.</p>
          </div>
        </div>
      </section>

      {/* Referral */}
      <section className="border-y hairline bg-[var(--ink-2)]">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-20 sm:px-10 sm:py-24 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--acid)]">Referral</div>
            <h2 className="font-display mt-5 max-w-3xl text-3xl leading-[1.05] tracking-tight sm:text-5xl">
              Bring a friend. You both save 10%.
            </h2>
            <p className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${BODY}`}>
              When someone you refer becomes a paying client, you both get 10% off your next 3 monthly payments. Sign up
              together and you both start at the lower price. Refer them later and your discount starts after their first
              payment.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
              Your friend mentions your name when they book. One referral discount at a time per person, and it does not
              combine with other offers, including the founding-member rate.
            </p>
          </div>
          <div className="border hairline bg-[var(--ink)] p-8">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--muted)]">For each of you</div>
            <div className="font-display mt-4 text-6xl font-extrabold leading-none tracking-[-0.03em] text-[var(--acid)]">
              <AnimatedAmount value={show(Math.round(STANDARD_CAD * 0.9))} />
            </div>
            <p className={`mt-3 text-sm ${BODY}`}>a month for 3 months, instead of <AnimatedAmount value={show(STANDARD_CAD)} />. Shown in {currency}. Founding members keep their locked rate instead.</p>
          </div>
        </div>
      </section>

      {/* Fine print */}
      <section className="mx-auto max-w-[1400px] px-5 pb-24 pt-16 sm:px-10">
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
