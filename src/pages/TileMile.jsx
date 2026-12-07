import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import useLenis from "@/hooks/useLenis";
import Nav from "@/components/site/Nav";
import ContactCTA from "@/components/site/ContactCTA";

const CONTACT_EMAIL = "nex3info@gmail.com";
const SIGNUP_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

const PILLARS = [
  { n: "01", t: "Own your territory", d: "Claim hexes, grow your region, and hold the ground you take." },
  { n: "02", t: "Protect what’s yours", d: "Rivals push into your borders. Defend, counter, and hold the line." },
  { n: "03", t: "Complete secret missions", d: "Each player has hidden objectives. Fulfill yours before anyone else does." },
];

function TileMileSignup() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return toast.error("Please enter your email.");
    if (!consent) return toast.error("Please confirm you agree to receive TileMile news.");
    setLoading(true);
    try {
      const payload = new FormData();
      payload.append("email", email.trim());
      payload.append("consent", "Yes, send me TileMile news");
      payload.append("_subject", "TileMile news signup");
      payload.append("_template", "table");
      payload.append("_captcha", "false");
      payload.append("_url", window.location.href);
      const response = await fetch(SIGNUP_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: payload,
      });
      if (!response.ok) throw new Error("Signup failed");
      setDone(true);
      setEmail("");
      setConsent(false);
      toast.success("You’re on the list. We’ll announce TileMile news by email.");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <p className="font-display text-2xl tracking-tight text-[var(--acid)]">
        Thanks. You’re on the TileMile list.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-5" data-testid="tilemile-signup">
      <label className="grid gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
        Email
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="border hairline bg-transparent px-4 py-3 font-sans text-base normal-case tracking-normal text-[var(--paper)] outline-none focus:border-[var(--acid)]"
        />
      </label>
      <label className="flex items-start gap-3 text-sm leading-relaxed text-[var(--muted)]">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-4 w-4 accent-[var(--acid)]"
        />
        <span>
          Send me TileMile news and launch announcements from NEX3. I can unsubscribe at any time.
        </span>
      </label>
      <div>
        <button
          type="submit"
          disabled={loading}
          className="rounded-full bg-[var(--paper)] px-8 py-4 font-mono text-[12px] uppercase tracking-[0.22em] text-[var(--ink)] transition-colors duration-300 hover:bg-[var(--acid)] disabled:opacity-60"
        >
          {loading ? "Sending…" : "Notify me"}
        </button>
      </div>
    </form>
  );
}

export default function TileMile() {
  useLenis();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "TileMile — NEX3 Studio";
  }, []);

  return (
    <main data-testid="tilemile-page" className="relative bg-[var(--ink)]">
      <Nav />

      {/* Hero */}
      <section className="mx-auto max-w-[1400px] px-5 pb-12 pt-32 sm:px-10 sm:pt-36">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]"
        >
          Prototype · Steam · 2027
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display mt-6 max-w-5xl text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] sm:text-6xl lg:text-7xl"
        >
          TileMile
        </motion.h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
          A PC strategy game on Steam where players must own and protect their territory and fulfill secret missions to win.
        </p>
        <div className="mt-12 overflow-hidden border hairline bg-[var(--ink-2)]">
          <img
            src="/images/tilemile/hero.jpg"
            alt="TileMile hero artwork"
            className="block aspect-[16/7] w-full object-cover"
          />
        </div>
      </section>

      {/* Pillars */}
      <section className="mx-auto max-w-[1400px] px-5 pb-24 sm:px-10">
        <div className="grid grid-cols-1 gap-px border hairline bg-[var(--line)] md:grid-cols-3">
          {PILLARS.map((p) => (
            <div key={p.n} className="bg-[var(--ink-2)] p-8">
              <div className="font-display text-3xl text-[var(--muted)]">{p.n}</div>
              <h2 className="mt-4 font-display text-xl tracking-tight">{p.t}</h2>
              <p className="mt-2 text-sm leading-snug text-[var(--muted)]">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Signup */}
      <section className="border-y hairline bg-[var(--ink-2)]">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-24 sm:px-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--acid)]">
              Stay in the loop
            </span>
            <h2 className="font-display mt-5 text-3xl leading-[1.05] tracking-tight sm:text-5xl">
              Be first to hear about TileMile.
            </h2>
            <p className="mt-5 text-base text-[var(--muted)] sm:text-lg">
              Get launch news, Steam store updates, and playtest invitations straight to your inbox.
            </p>
          </div>
          <div className="self-center">
            <TileMileSignup />
          </div>
        </div>
      </section>

      <ContactCTA />
    </main>
  );
}
