import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Nex3Logo from "@/components/site/Nex3Logo";
import ModelChooser from "@/components/blog/ModelChooser";
import SmartFast from "@/components/blog/SmartFast";
import Nex3Cta from "@/components/blog/Nex3Cta";
import "@/pages/blog.css";

const TITLE = "The AI Performance Triangle: Smart, Fast, and Affordable | NEX3 Blog";
const DESCRIPTION =
  "How to choose an AI model without getting lost in technical details: compare intelligence, speed, and cost per task using Artificial Analysis data.";

const LEADERS = [
  { name: "Claude Fable 5.2 (max)", score: 65, tone: "coral" },
  { name: "GPT-6.2 Astra (max)", score: 62, tone: "blue" },
  { name: "Gemini 4 Neon (xhigh)", score: 62, tone: "gold" },
  { name: "Gemini 4 Carbon (high)", score: 60, tone: "gold" },
  { name: "Claude Opus 5.5 (max)", score: 59, tone: "coral" },
];

const SOURCES = [
  { label: "Model comparison", href: "https://artificialanalysis.ai/models" },
  {
    label: "Intelligence Index v5.0.2",
    href: "https://artificialanalysis.ai/evaluations/artificial-analysis-intelligence-index",
  },
  { label: "Benchmarking methodology", href: "https://artificialanalysis.ai/methodology/intelligence-benchmarking" },
  { label: "Capability indexes", href: "https://artificialanalysis.ai/indexes" },
];

// Article images live in /public/images/blog/. If one is missing, its figure is hidden
// instead of showing a broken image.
function BlogImage({ src, alt, className = "", caption }) {
  const [missing, setMissing] = useState(false);
  if (missing) return null;
  return (
    <figure className={className}>
      <img src={src} alt={alt} loading="lazy" onError={() => setMissing(true)} />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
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

const FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Libre+Caslon+Display&display=swap";

function usePageMeta() {
  useEffect(() => {
    if (!document.querySelector(`link[href="${FONTS_HREF}"]`)) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = FONTS_HREF;
      document.head.appendChild(link);
    }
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
      <Nex3Logo animate={false} color="currentColor" className="brand-logo" testId="blog-brand-logo" />
      <span>NEX3 Consulting Inc.</span>
    </Link>
  );
}

export default function Blog() {
  usePageMeta();
  const progress = useReadingProgress();

  return (
    <div className="blog-page" data-testid="blog-page">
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
          <a href="#smart" onClick={jump("smart")}>Smart</a>
          <a href="#fast" onClick={jump("fast")}>Fast</a>
          <a href="#affordable" onClick={jump("affordable")}>Affordable</a>
          <a href="#sources" onClick={jump("sources")}>Sources</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <img className="botanical botanical-hero" alt="" src="/images/blog/botanical-branch.png" onError={(e) => { e.currentTarget.style.display = "none"; }} />
          <div className="hero-copy">
            <h1>The AI Performance Triangle: Smart, Fast, and Affordable</h1>
            <p className="dek">How to choose an AI model without getting lost in technical details</p>
            <p className="date">2 December 2026 · 8 minute read</p>
            <p className="standfirst">
              With so many AI models to choose from, it can be hard to know which one is right for you. The good
              news: you do not need to be a technical expert. Start with three questions—how smart is it, how fast is
              it, and can you afford it at your scale?
            </p>
          </div>
        </section>

        <section className="triangle-section section-grid">
          <div>
            <p className="eyebrow">The simple decision rule</p>
            <h2>A useful AI model needs all three</h2>
            <p>Think of the best model for your job as a balance of three qualities:</p>
            <ul className="plain-list">
              <li><mark className="smart">Smart</mark> gets the answer right.</li>
              <li><mark className="fast">Fast</mark> finishes on time.</li>
              <li><mark className="affordable">Affordable</mark> works at your scale.</li>
            </ul>
            <p>You do not need to maximize all three. You need the right mix for the work in front of you.</p>
          </div>
          <BlogImage
            src="/images/blog/performance-triangle.png"
            alt="The AI Performance Triangle connects smart, fast, and affordable."
            caption="A decision guide, not another technical score."
          />
        </section>

        <section id="smart" className="article-section">
          <p className="eyebrow">1 · Smart</p>
          <h2>Can it do the job well?</h2>
          <div className="two-column">
            <div className="reading-copy">
              <p>
                Artificial Analysis compares models with practical tests: answering difficult questions, fixing code,
                working with documents, using software tools, and solving science problems.
              </p>
              <p>
                Claude Fable 5.2 (max) leads the public comparison with a score of 65. Several models sit close behind,
                which means there is more than one strong choice.
              </p>
              <aside className="note">
                <strong>Remember:</strong> one overall score cannot tell you which model is best for every job.
              </aside>
            </div>
            <div className="leader-chart" role="img" aria-label="The five highest intelligence scores">
              <h3>The five highest intelligence scores</h3>
              {LEADERS.map((l) => (
                <div className="bar-row" key={l.name}>
                  <span>{l.name}</span>
                  <div className="bar-track">
                    <div className={`bar ${l.tone}`} style={{ width: `${(l.score / LEADERS[0].score) * 100}%` }} />
                  </div>
                  <strong>{l.score}</strong>
                </div>
              ))}
              <small>Artificial Analysis Intelligence Index v5.0.2</small>
            </div>
          </div>
        </section>

        <section id="fast" className="article-section tinted">
          <p className="eyebrow">2 · Fast</p>
          <h2>How long will it keep you waiting?</h2>
          <p className="section-intro">
            Speed matters when people are waiting for an answer or a business is running many tasks at once. A slow
            model can create queues, delay automation, or simply feel frustrating.
          </p>
          <SmartFast />
          <p className="reading-copy centered">
            Higher intelligence does not always mean slower performance. GPT-6.2 Sol (max) offers a strong middle
            ground: much faster than the intelligence leader, with a score of 57.
          </p>
        </section>

        <section id="affordable" className="article-section">
          <p className="eyebrow">3 · Affordable</p>
          <h2>What does a finished task cost?</h2>
          <div className="two-column visual-first">
            <BlogImage
              className="wide-visual"
              src="/images/blog/task-cost.png"
              alt="Benchmark cost per task for four illustrative models."
            />
            <div className="reading-copy">
              <p>AI companies often advertise prices per million tokens. For most people, that is hard to connect to real work.</p>
              <p>
                A clearer question is: <strong>How much does it cost to finish one task?</strong>
              </p>
              <p>The cheapest model is not always the best value. Retries, human review, and fixing errors all add to the final bill.</p>
            </div>
          </div>
        </section>

        <section className="article-section job-section">
          <p className="eyebrow">Start with the job</p>
          <h2>There is no single “best” model</h2>
          <BlogImage
            className="wide-visual"
            src="/images/blog/match-job.png"
            alt="A plain-language guide matching AI tests to money and business, people and rules, and building things."
          />
          <ModelChooser />
        </section>

        <section id="sources" className="sources">
          <h2>Sources and limitations</h2>
          <p>
            The public chart displayed 29 models; exact intelligence, speed, and cost values appeared together for a
            smaller 11-model group. Missing figures were not estimated.
          </p>
          <div className="source-links">
            {SOURCES.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            ))}
          </div>
        </section>

        <Nex3Cta />
      </main>

      <footer className="blog-footer">
        <Brand className="footer-brand" />
        <a href="#top" onClick={jump("top")}>Back to top ↑</a>
      </footer>
    </div>
  );
}
