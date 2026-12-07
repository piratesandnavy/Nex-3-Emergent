import { useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import useLenis from "@/hooks/useLenis";
import Nav from "@/components/site/Nav";
import ContactCTA from "@/components/site/ContactCTA";

const scrollTo = (id) => {
  const el = document.querySelector(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -80 });
  else el.scrollIntoView({ behavior: "smooth" });
};

/* ------------------------------------------------------------------ */
/* Card artwork — drawn in SVG so the page ships with no extra images */
/* ------------------------------------------------------------------ */

function Crosshair({ x, y }) {
  return (
    <g stroke="var(--paper)" strokeOpacity="0.55" strokeWidth="1">
      <line x1={x - 9} y1={y} x2={x + 9} y2={y} />
      <line x1={x} y1={y - 9} x2={x} y2={y + 9} />
    </g>
  );
}

function TerrainArt() {
  const lines = useMemo(() => {
    const W = 940;
    const rows = 46;
    const out = [];
    for (let r = 0; r < rows; r += 1) {
      const t = r / (rows - 1); // 0 = back, 1 = front
      const base = 95 + t * 90;
      const amp = 70 + t * 40;
      const pts = [];
      for (let x = 0; x <= W; x += 5) {
        const ridge =
          Math.exp(-(((x - 690) / 150) ** 2)) * 1.0 +
          Math.exp(-(((x - 470) / 120) ** 2)) * 0.55 +
          Math.exp(-(((x - 230) / 220) ** 2)) * 0.3 +
          0.08 * Math.sin(x / 37 + r * 0.6) +
          0.05 * Math.sin(x / 13 + r);
        pts.push(`${x},${(base - amp * ridge).toFixed(1)}`);
      }
      out.push({ d: pts.join(" "), o: 0.25 + t * 0.6 });
    }
    return out;
  }, []);

  return (
    <svg viewBox="0 0 940 180" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <rect width="940" height="180" fill="#0d0d0e" />
      {lines.map((l, i) => (
        <polyline
          key={i}
          points={l.d}
          fill="none"
          stroke="var(--paper)"
          strokeOpacity={l.o}
          strokeWidth="1.1"
          strokeDasharray="1.2 2.6"
          strokeLinecap="round"
        />
      ))}
      <Crosshair x={60} y={36} />
      <Crosshair x={886} y={36} />
      <Crosshair x={60} y={136} />
      <Crosshair x={886} y={130} />
      <g stroke="var(--acid)" strokeWidth="2" fill="none">
        <path d="M733 66 v-10 h10" />
        <path d="M753 56 h10 v10" />
        <path d="M733 76 v10 h10" />
        <path d="M763 76 v10 h-10" />
      </g>
    </svg>
  );
}

function PixelGameArt() {
  const stars = [
    [5, 3], [11, 6], [22, 4], [27, 7], [36, 2], [41, 9], [49, 5], [55, 3], [57, 3],
    [59, 3], [63, 8], [70, 4], [78, 6], [85, 3], [92, 7], [96, 4], [98, 4], [100, 4],
  ];
  // [x, y, w, h] blocks forming the terrain
  const blocks = [
    [0, 21, 6, 3], [3, 19, 8, 2], [6, 21, 4, 8], [10, 23, 11, 2], [19, 23, 2, 10],
    [21, 26, 23, 2], [42, 26, 2, 12], [62, 17, 18, 2], [78, 13, 2, 6], [80, 13, 4, 2],
    [83, 5, 2, 10], [84, 3, 8, 2], [64, 19, 4, 3],
  ];
  return (
    <svg viewBox="0 0 92 36" preserveAspectRatio="xMidYMid slice" shapeRendering="crispEdges" className="h-full w-full" aria-hidden="true">
      <rect width="92" height="36" fill="#0d0d0e" />
      {stars.map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="0.5" height="0.5" fill="var(--paper)" opacity="0.7" />
      ))}
      {blocks.map(([x, y, w, h], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={h} fill="#6d6d6a" />
          <rect x={x} y={y} width={w} height="0.6" fill="#b9b9b3" />
        </g>
      ))}
      {[30, 31.5, 33].map((y) => (
        <rect key={y} x="76" y={y} width="0.6" height="0.6" fill="#6d6d6a" />
      ))}
      {/* player */}
      <rect x="33" y="22" width="4" height="3" fill="var(--paper)" />
      <rect x="34" y="23" width="0.8" height="0.8" fill="#0d0d0e" />
      <rect x="35.6" y="23" width="0.8" height="0.8" fill="#0d0d0e" />
      <rect x="33.6" y="25" width="0.8" height="1" fill="var(--paper)" />
      <rect x="35.6" y="25" width="0.8" height="1" fill="var(--paper)" />
      {/* signal target */}
      <rect x="69" y="11" width="3.4" height="3.4" fill="none" stroke="var(--acid)" strokeWidth="0.5" />
      <rect x="70.2" y="12.2" width="1" height="1" fill="var(--acid)" />
    </svg>
  );
}

function TriangleArt() {
  const A = [200, 24];
  const B = [138, 128];
  const C = [262, 128];
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const centroid = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
  const dots = [];
  for (let x = 12; x < 400; x += 18) for (let y = 12; y < 150; y += 18) dots.push([x, y]);
  return (
    <svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <rect width="400" height="150" fill="#0d0d0e" />
      {dots.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="0.8" fill="var(--paper)" opacity="0.18" />
      ))}
      {[A, B, C].map((v, i) => {
        const m = mid([A, B, C][(i + 1) % 3], [A, B, C][(i + 2) % 3]);
        return (
          <line key={i} x1={v[0]} y1={v[1]} x2={m[0]} y2={m[1]} stroke="var(--paper)" strokeOpacity="0.35" strokeDasharray="2 4" />
        );
      })}
      <polygon points={[A, B, C].map((p) => p.join(",")).join(" ")} fill="none" stroke="var(--paper)" strokeWidth="1.5" />
      {[A, B, C].map(([x, y], i) => (
        <rect key={i} x={x - 4} y={y - 4} width="8" height="8" fill="#0d0d0e" stroke="var(--paper)" strokeWidth="1.5" />
      ))}
      <circle cx={centroid[0]} cy={centroid[1]} r="9" fill="none" stroke="var(--acid)" strokeOpacity="0.5" />
      <circle cx={centroid[0]} cy={centroid[1]} r="4" fill="var(--acid)" />
      <g fontFamily="'Azeret Mono', monospace" fontSize="9" letterSpacing="2" fill="var(--paper)">
        <text x={A[0] + 12} y={A[1] + 3}>SMART</text>
        <text x={B[0] - 12} y={B[1] + 3} textAnchor="end">FAST</text>
        <text x={C[0] + 12} y={C[1] + 3}>AFFORDABLE</text>
      </g>
    </svg>
  );
}

// TileMile: a hex mesh of territory. Owned hexes glow; a secret mission marker sits outside.
function HexArt() {
  const R = 14;
  const W = Math.sqrt(3) * R;
  const cells = [];
  for (let row = -1; row < 7; row += 1) {
    for (let col = -1; col < 13; col += 1) {
      const cx = col * W + (row % 2 ? W / 2 : 0) + 6;
      const cy = row * R * 1.5 + 6;
      const owned = Math.hypot(cx - 200, cy - 72) < 62;
      cells.push({ cx, cy, owned, key: `${row}-${col}` });
    }
  }
  const hexPoints = (cx, cy) =>
    Array.from({ length: 6 }, (_, k) => {
      const a = ((60 * k - 30) * Math.PI) / 180;
      return `${(cx + R * Math.cos(a)).toFixed(1)},${(cy + R * Math.sin(a)).toFixed(1)}`;
    }).join(" ");
  return (
    <svg viewBox="0 0 500 150" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <rect width="500" height="150" fill="#0d0d0e" />
      {cells.map((c) => (
        <polygon
          key={c.key}
          points={hexPoints(c.cx, c.cy)}
          fill={c.owned ? "var(--acid)" : "none"}
          fillOpacity={c.owned ? 0.16 : 0}
          stroke={c.owned ? "var(--acid)" : "var(--paper)"}
          strokeOpacity={c.owned ? 0.9 : 0.2}
          strokeWidth="1"
        />
      ))}
      <rect x="352" y="31" width="10" height="10" fill="none" stroke="var(--paper)" strokeWidth="1.5" transform="rotate(45 357 36)" />
      <circle cx="357" cy="36" r="2" fill="var(--acid)" />
    </svg>
  );
}

function RibbonArt() {
  const ribs = Array.from({ length: 34 }, (_, i) => i);
  return (
    <svg viewBox="0 0 450 150" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="ribbon-bg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3b3b3a" />
          <stop offset="0.5" stopColor="#8c8c88" />
          <stop offset="1" stopColor="#5a5a58" />
        </linearGradient>
      </defs>
      <rect width="450" height="150" fill="url(#ribbon-bg)" />
      {ribs.map((i) => {
        const x = -40 + i * 15;
        return (
          <g key={i}>
            <path
              d={`M${x} 160 C ${x + 10} 90, ${x + 60} 40, ${x + 170} -10`}
              fill="none"
              stroke="#1c1c1c"
              strokeOpacity="0.55"
              strokeWidth="6"
            />
            <path
              d={`M${x + 3} 160 C ${x + 13} 90, ${x + 63} 40, ${x + 173} -10`}
              fill="none"
              stroke="#f4f3ee"
              strokeOpacity="0.75"
              strokeWidth="1.2"
            />
          </g>
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Archive data                                                        */
/* ------------------------------------------------------------------ */

// Add `href` to any entry once it has a live page; cards without one render
// without a link.
const ARCHIVE = [
  {
    id: "future-interface-index",
    type: "Interactive Fiction/Drama",
    year: "2026",
    title: "Fiction Streams",
    body: "A living platform of crowd-created content shaping what’s next in the fiction/drama space.",
    Art: TerrainArt,
    size: "lg",
    href: "https://www.fictionstreams.com/",
  },
  {
    id: "signal-noise",
    type: "Browser Game",
    year: "2024",
    title: "GameZoo",
    body: "An arcade with short games to challenge friends and take care of your pet. Your pet can become a dragon if you play well.",
    Art: PixelGameArt,
    href: "https://www.gamezoo.app",
  },
  {
    id: "ai-performance-triangle",
    type: "Field Note",
    year: "2026",
    title: "The AI Performance Triangle",
    body: "How to choose an AI model by balancing smart, fast, and affordable — without the technical jargon.",
    Art: TriangleArt,
    href: "/blog",
  },
  {
    id: "tilemile",
    type: "Prototype · Steam",
    year: "2027",
    title: "TileMile",
    body: "A PC strategy game on Steam where players must own and protect their territory and fulfill secret missions to win.",
    Art: HexArt,
    href: "/studio/tilemile",
  },
  {
    id: "synthetic-colleagues",
    type: "Interactive Essay",
    year: "2026",
    title: "Synthetic Colleagues",
    body: "What changes when AI isn’t a tool, but a collaborator?",
    Art: RibbonArt,
    href: "/blog/synthetic-colleagues",
  },
];

const PILLARS = [
  {
    n: "01",
    t: "Digital Games",
    d: "We build games for various platforms (from desktop games to short, playable browser games). Our current available games are: TileMile, GameZoo, and FictionStreams",
  },
  {
    n: "02",
    t: "AI Artifacts",
    d: "Working pieces pulled from real engagements — the prototypes, agents, and tools we built to get a client to a decision.",
  },
  {
    n: "03",
    t: "Experiments",
    d: "Small, fast builds that test an idea before anyone writes a deck about it. Some become products. Most teach us something.",
  },
];

// SAMPLE PLACEHOLDERS: replace with real client names and logos (or approved
// wordmarks) before publishing.
const CLIENTS = [
  { name: "Brand Name 01" },
  { name: "Brand Name 02" },
  { name: "Brand Name 03" },
  { name: "Brand Name 04" },
  { name: "Brand Name 05" },
  { name: "Brand Name 06" },
];

/* ------------------------------------------------------------------ */
/* Components                                                          */
/* ------------------------------------------------------------------ */

function ArchiveCard({ item, i }) {
  const { Art, size, href } = item;
  const large = size === "lg";
  const internal = href && href.startsWith("/");
  let Wrapper = "div";
  let wrapperProps = {};
  if (internal) {
    Wrapper = Link;
    wrapperProps = { to: href, "aria-label": `${item.title} — read` };
  } else if (href) {
    Wrapper = "a";
    wrapperProps = {
      href,
      target: "_blank",
      rel: "noopener noreferrer",
      "aria-label": `${item.title} — visit site (opens in a new tab)`,
    };
  }

  return (
    <motion.article
      data-testid={`studio-card-${item.id}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group h-full border-b hairline bg-[var(--ink-2)]"
    >
      <Wrapper {...wrapperProps} className="flex h-full flex-col">
        <div className={`relative overflow-hidden ${large ? "h-44 sm:h-[175px]" : "h-40 sm:h-[150px]"}`}>
          <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
            <Art />
          </div>
        </div>
        <div className="flex flex-1 justify-between gap-6 px-5 pb-7 pt-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--muted)]">
              {item.type} · {item.year}
            </p>
            <h3
              className={`font-display mt-2 font-bold tracking-[-0.01em] text-[var(--paper)] ${
                large ? "text-3xl sm:text-[2.6rem]" : "text-2xl sm:text-[1.75rem]"
              } leading-[1.05]`}
            >
              {item.title}
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-snug text-[var(--muted)] sm:text-[15px]">
              {item.body}
            </p>
          </div>
          <ArrowRight
            aria-hidden="true"
            className={`h-6 w-6 shrink-0 self-end transition-transform duration-300 group-hover:translate-x-1 ${
              i === 1 ? "text-[var(--paper)]" : "text-[var(--acid)]"
            }`}
            strokeWidth={1.5}
          />
        </div>
      </Wrapper>
    </motion.article>
  );
}

export default function Studio() {
  useLenis();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Studio — NEX3 Inc.";
  }, []);

  const [feature, second, ...rest] = ARCHIVE;

  return (
    <main data-testid="studio-page" className="relative bg-[var(--ink)]">
      <Nav />

      {/* Hero */}
      <section className="mx-auto max-w-[1400px] px-5 pb-12 pt-32 sm:px-10 sm:pt-36">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]"
        >
          Nex3 Studio · Digital Games / AI Artifacts / Experiments
        </motion.p>
        <motion.h1
          data-testid="studio-headline"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display mt-6 max-w-5xl text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] sm:text-6xl lg:text-7xl"
        >
          From Concept to Launch.
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="mt-10 flex flex-wrap items-center gap-8"
        >
          <button
            type="button"
            data-testid="studio-browse"
            onClick={() => scrollTo("#archive")}
            className="inline-flex items-center gap-3 rounded-full bg-[var(--paper)] px-8 py-4 font-mono text-[12px] uppercase tracking-[0.22em] text-[var(--ink)] transition-colors duration-300 hover:bg-[var(--acid)]"
          >
            Browse the archive
            <ArrowDownRight className="h-4 w-4" strokeWidth={2} />
          </button>
          <button
            type="button"
            data-testid="studio-about"
            onClick={() => scrollTo("#about-studio")}
            className="border-b border-[var(--muted)] pb-1 font-mono text-[12px] uppercase tracking-[0.22em] text-[var(--muted)] transition-colors duration-300 hover:border-[var(--paper)] hover:text-[var(--paper)]"
          >
            About the studio
          </button>
        </motion.div>
      </section>

      {/* Archive grid */}
      <section id="archive" className="mx-auto max-w-[1400px] px-5 pb-24 sm:px-10">
        <div className="border-t hairline pt-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[16fr_8fr]">
            <ArchiveCard item={feature} i={0} />
            <ArchiveCard item={second} i={1} />
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-[7fr_9fr_8fr]">
            {rest.map((item, idx) => (
              <ArchiveCard key={item.id} item={item} i={idx + 2} />
            ))}
          </div>
        </div>
      </section>

      {/* Brands we delivered for */}
      <section data-testid="studio-brands" className="mx-auto max-w-[1400px] px-5 pb-24 sm:px-10">
        <div className="border-t hairline pt-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--acid)]">
                Private Projects
              </span>
              <h2 className="font-display mt-5 text-3xl leading-[1.05] tracking-tight sm:text-5xl">
                Brands we&apos;ve built for.
              </h2>
            </div>
            <p className="text-base leading-relaxed text-[var(--muted)] sm:text-lg lg:col-span-6 lg:col-start-7">
              Client work we&apos;ve delivered privately: prototypes, agents, and tools
              shipped to teams who needed a decision, not a deck.
            </p>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-px border hairline bg-[var(--line)] md:grid-cols-3 lg:grid-cols-6">
            {CLIENTS.map((c) => (
              <div
                key={c.name}
                className="group flex h-28 items-center justify-center bg-[var(--ink-2)] px-4 transition-colors duration-300 hover:bg-[var(--ink)]"
              >
                <span className="font-display text-center text-lg tracking-tight text-[var(--muted)] transition-colors duration-300 group-hover:text-[var(--paper)] sm:text-xl">
                  {c.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About the studio */}
      <section id="about-studio" data-testid="about-studio" className="border-y hairline bg-[var(--ink-2)]">
        <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-10 sm:py-32">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--acid)]">
                About the Studio
              </span>
              <h2 className="font-display mt-5 text-3xl leading-[1.05] tracking-tight sm:text-5xl">
                Where <span className="text-[var(--acid)]">Build</span> happens.
              </h2>
            </div>
            <p className="text-base leading-relaxed text-[var(--muted)] sm:text-lg lg:col-span-6 lg:col-start-7">
              Nex3 Studio is the making arm of our Plan / Build / Hire model. When a decision
              needs more than a conversation, we build the thing that makes it obvious — a
              prototype, an AI agent, an interactive tool, or a clear piece of writing. This
              archive is what is left on the workbench.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-px border hairline bg-[var(--line)] md:grid-cols-3">
            {PILLARS.map((p, i) => (
              <motion.div
                key={p.n}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="bg-[var(--ink-2)] p-8"
              >
                <div className="font-display text-3xl text-[var(--muted)]">{p.n}</div>
                <h3 className="mt-4 font-display text-lg tracking-tight">{p.t}</h3>
                <p className="mt-2 text-sm leading-snug text-[var(--muted)]">{p.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </main>
  );
}
