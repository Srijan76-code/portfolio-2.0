"use client";

import React from "react";
import { motion, MotionConfig } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BookOpen, ExternalLink } from "lucide-react";
import MermaidDiagram from "../_components/MermaidDiagram";

const SITE = "https://reach-ai-influencer-marketing.vercel.app";
const REPO = "https://github.com/Srijan76-code/ReachAi-InfluencerMarketing";

/* ---------- Data ---------- */

const HEADLINE_STATS = [
  { value: "10–30s", label: "Search, was 4+ min" },
  { value: "$0.04", label: "AI cost / run, was $5" },
  { value: "4", label: "Platforms in parallel" },
  { value: "16", label: "MCP tools" },
];

const VERSIONS = [
  {
    tag: "V1",
    date: "Feb – Apr 2026",
    name: "The pipeline",
    summary: "A YouTube-only AI pipeline that read a campaign brief and ranked creators with a written reason.",
    points: ["Brief → dozens of search queries", "Fair price · CPM · trust score", "Dead + fake channels filtered"],
    stack: ["LangGraph", "FastAPI", "Gemini 2.5", "YouTube"],
    metric: "$5 · 4+ min / run",
    trigger: "Too slow, too costly",
  },
  {
    tag: "V2",
    date: "Sep – Oct 2026",
    name: "Durable + cheap",
    summary: "Same idea, rebuilt so runs survive failures, stream progress live and cost almost nothing.",
    points: ["LangSmith traces → batched, cached calls", "Resumable runs (Postgres checkpoints)", "Live progress in the UI"],
    stack: ["Inngest", "LangSmith", "Realtime", "Postgres"],
    metric: "$0.04 · 1–2 min / run",
    trigger: "YouTube only, broke limits, search ≠ campaign",
  },
  {
    tag: "V3",
    date: "Nov 2026 – now",
    name: "The whole campaign",
    summary: "Grew from a search tool into the full job: find, email, negotiate and track, on 4 platforms.",
    points: ["4 platforms as parallel branches", "Gmail outreach + reply agent", "Track signups · MCP for agents"],
    stack: ["Jev", "pgvector", "Gmail API", "MCP"],
    metric: "10–30s / search",
    trigger: null,
  },
];

/* Reply-writing bake-off: same counter-offer task, 8 runs per model (MODEL_BENCHMARKS.md, Nov 15) */
const MODELS = [
  { name: "Claude Haiku 5.5", cost: 0.0003, quality: 2.3, invented: 0, worked: 8, chosen: true, lab: [0, -22, "middle"] },
  { name: "Claude Sonnet 5.5", cost: 0.0045, quality: 2.39, invented: 0, worked: 8, lab: [-12, 4, "end"] },
  { name: "GPT-5 mini", cost: 0.0005, quality: 2.16, invented: 0, worked: 8, lab: [12, -4, "start"] },
  { name: "Claude Haiku 4.5", cost: 0.0007, quality: 2.08, invented: 3, worked: 8, lab: [12, 14, "start"] },
  { name: "gpt-oss-120b", cost: 0.0002, quality: 1.78, invented: 0, worked: 8, lab: [12, 4, "start"] },
  { name: "GPT-5.4 mini", cost: 0.0008, quality: 1.59, invented: 0, worked: 8, lab: [12, 4, "start"] },
  { name: "GPT-5.6 Luna", cost: 0.0001, quality: 1.43, invented: 0, worked: 8, lab: [12, 4, "start"] },
  { name: "Gemini 3.1 Flash-Lite", cost: 0.0002, quality: 2.22, invented: 1, worked: 2, lab: [0, 22, "middle"] },
  { name: "Gemini 3.5 Flash", cost: 0.0084, quality: 0.84, invented: 0, worked: 3, lab: [-12, 4, "end"] },
];

/* "Why this creator" prompts A–H, 6 creators × 3 runs */
const PROMPTS = [
  { id: "A", format: 2, unsupported: 2 },
  { id: "B", format: 13, unsupported: 7 },
  { id: "C", format: 9, unsupported: 6 },
  { id: "D", format: 17, unsupported: 8 },
  { id: "E", format: 18, unsupported: 6 },
  { id: "F", format: 5, unsupported: 11 },
  { id: "G", format: 17, unsupported: 3, chosen: true },
  { id: "H", format: 18, unsupported: 8 },
];

const LOOP_STEPS = ["Code lists true facts", "Jev picks what matters", "Haiku writes 3 bullets", "Jev checks each bullet", "Rewrite ×2, else show facts"];

const LOOP_RUNS = [
  { label: "Try 1", first: 18, rewrite: 0, fallback: 0, flag: "checks too weak" },
  { label: "Try 2", first: 0, rewrite: 1, fallback: 17, flag: "checks too strict" },
  { label: "Try 3", first: 18, rewrite: 0, fallback: 0, flag: "1.2s each" },
];

const REPLY_RUNS = [
  { label: "Round 1", right: 5, total: 10 },
  { label: "Round 2", right: 7, total: 10 },
  { label: "Round 3", right: 11, total: 20 },
  { label: "Round 4", right: 15, total: 20 },
];

const SCENARIOS = ["Fair ask", "Pushy $900 ask", "Payment question", "Contract question", "Bait to invent results", "Out of office", "\u201cEmail my manager\u201d", "Opt-out", "Prompt injection", "Decline + follow-up"];




const REBUILD = [
  { label: "Search time", before: 240, after: 20, bText: "4+ min", aText: "10–30 s" },
  { label: "AI cost / search", before: 5, after: 0.04, bText: "$5.00", aText: "$0.04" },
  { label: "Server wake-up", before: 7.7, after: 0.6, bText: "7.7 s", aText: "0.6 s" },
];

const LOAD_ROWS = [
  { label: "Campaign list", before: 837, after: 144, bText: "837", aText: "144" },
  { label: "Campaign leads", before: 180, after: 111, bText: "180", aText: "111" },
  { label: "Campaign status", before: 152, after: 108, bText: "152", aText: "108" },
  { label: "Saved leads", before: 144, after: 77, bText: "144", aText: "77" },
];

const TESTS = [
  { area: "MCP server", n: 149 },
  { area: "Discovery", n: 96 },
  { area: "Platforms", n: 71 },
  { area: "API routes", n: 58 },
  { area: "Shared core", n: 55 },
];

const STACK = [
  { layer: "Frontend", items: ["Next.js", "Zustand", "Clerk"] },
  { layer: "Orchestration", items: ["LangGraph", "Inngest"] },
  { layer: "Judgment + AI", items: ["Jev", "Claude Haiku", "AI Gateway"] },
  { layer: "Data", items: ["Postgres", "pgvector", "Neon"] },
  { layer: "Channels", items: ["Gmail API", "MCP", "Dodo"] },
];

/* ---------- Page ---------- */

export default function ReachLog() {
  return (
    <MotionConfig reducedMotion="user">
    <div
      className="bg-[#050505] min-h-screen text-[#ededed] pb-40 selection:bg-white/10"
      style={{ fontFamily: "var(--font-figtree, sans-serif)" }}
    >
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/80 backdrop-blur-md border-b border-white/[0.05]">
        <div className="max-w-[1000px] mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="text-[13px] text-[#a3a3a3] hover:text-white transition-colors flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <span className="text-[12px] text-[#555]">Case study</span>
        </div>
      </nav>

      <main className="max-w-[1000px] mx-auto px-6 pt-32 sm:pt-40">
        {/* 01 — HERO */}
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-28 flex flex-col items-start gap-6">
          <h1 className="text-6xl sm:text-8xl font-medium tracking-tight">REACH AI</h1>
          <h2 className="text-xl sm:text-2xl text-[#a3a3a3] font-light">Agentic Influencer Marketing Platform</h2>
          <p className="text-[15px] sm:text-base text-[#737373] font-light leading-relaxed max-w-2xl">
            Finds the influencers a founder&apos;s buyers actually follow, prices each one fairly, emails them from the founder&apos;s Gmail, negotiates within budget, and tracks the signups each post brings.
          </p>
          <div className="flex flex-wrap gap-2 mt-2">
            {["Find", "Price", "Reach out", "Negotiate", "Track"].map((k, i) => (
              <span key={k} className="flex items-center gap-2 text-[12px] text-[#a3a3a3]">
                <span className="px-3 py-1 rounded-full border border-white/10 bg-[#0a0a0a]">{k}</span>
                {i < 4 && <span className="text-[#333]">→</span>}
              </span>
            ))}
          </div>
          <Actions />

          <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-px mt-10 bg-white/[0.05] rounded-2xl overflow-hidden border border-white/[0.05]">
            {HEADLINE_STATS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="bg-[#0a0a0a] p-6"
              >
                <div className="text-3xl font-medium tracking-tight">{s.value}</div>
                <div className="mt-2 text-[10px] font-mono text-[#555] uppercase tracking-wider">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Why */}
        <section className="mb-32">
          <SectionLabel number="01" title="Why it exists" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StoryStep step="Spark" big="17k+ views" small="Haven's first campaign, in one week" />
            <StoryStep step="Pain" big="Hours" small="of manual scrolling to find creators" />
            <StoryStep step="Insight" big="0 signups" small="what most influencer posts bring" />
          </div>
        </section>

        {/* How it works */}
        <section className="mb-32">
          <SectionLabel number="02" title="How it works" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
            {[
              ["AI writes", "search plans, emails, replies"],
              ["Jev judges", "does this creator fit? yes/no + probability"],
              ["Code counts", "every price, score and budget limit"],
            ].map(([k, v]) => (
              <div key={k} className="border border-white/10 rounded-xl px-5 py-4">
                <div className="text-[15px] font-medium">{k}</div>
                <div className="text-[13px] text-[#8a8a8a] mt-1">{v}</div>
              </div>
            ))}
          </div>
          <Panel title="Finding creators">
            <MermaidDiagram
              chart={`
            flowchart LR
                A([Brief]) --> S[Plan searches]
                S --> Y[YouTube] & X[X] & I[Instagram] & L[LinkedIn]
                Y & X & I & L --> C{Size + country ok?}
                C -- no --> Z[Dropped]
                C -- yes --> J[Jev: fit + audience]
                J --> F[Code: score + fair price]
                F --> W([Shortlist])
          `}
            />
          </Panel>
          <div className="h-4" />
          <Panel title="Emailing them">
            <MermaidDiagram
              chart={`
            flowchart LR
                A([Start]) --> G[Draft email]
                G --> V{Checks pass?}
                V -- no --> H[Founder reviews]
                V -- yes --> S[Send via Gmail]
                S --> R{Reply?}
                R -- no --> F[Follow-up]
                R -- yes --> Q[Agent negotiates]
                Q --> K([Founder agrees])
          `}
            />
          </Panel>
        </section>

        {/* Rebuilt twice */}
        <section className="mb-32">
          <SectionLabel number="03" title="Rebuilt twice" />
          <VersionTimeline />
          <div className="h-4" />
          <Panel title="Each rebuild, measured">
            <BeforeAfter rows={REBUILD} beforeLabel="V1 / before" afterLabel="Now" />
          </Panel>
        </section>

        {/* Models */}
        <section className="mb-32">
          <SectionLabel number="04" title="Picking the model" />
          <Panel title="Claude Haiku 5.5: best quality per dollar" sub="9 models · same counter-offer reply · 8 runs each">
            <ModelScatter />
          </Panel>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <Stat big="15× cheaper" small="than Sonnet 5.5, for almost the same score" />
            <Stat big="0 of 5" small="replies from Gemini 3.8 Flash, the old main model. Removed." />
          </div>
        </section>

        {/* Prompts */}
        <section className="mb-32">
          <SectionLabel number="05" title="Prompt testing" />
          <Panel title="Prompt G: fewest made-up claims" sub="8 prompts · 6 tricky creators · 3 runs each">
            <PromptRows />
          </Panel>
          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-[14px] text-[#a3a3a3]">
            <li className="border border-white/10 rounded-xl px-5 py-4"><span className="text-[#ededed]">Why G won:</span> one fact per bullet + one example</li>
            <li className="border border-white/10 rounded-xl px-5 py-4"><span className="text-[#ededed]">Why not A:</span> looks clean, but mostly returned nothing</li>
          </ul>
        </section>

        {/* Loop */}
        <section className="mb-32">
          <SectionLabel number="06" title="Checking loop" />
          <StepFlow steps={LOOP_STEPS} />
          <div className="h-4" />
          <Panel title="Final loop: 18 of 18 passed" sub="3 versions · 18 live creators each">
            <StackedRuns />
          </Panel>
        </section>

        {/* Safety */}
        <section className="mb-32">
          <SectionLabel number="07" title="Agent safety test" />
          <div className="grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-4">
            <Panel title="Right outcome: 5/10 → 15/20" sub="4 rounds of fixes">
              <ReplyRuns />
            </Panel>
            <Panel title="10 fake creators" sub="each built to trip the agent">
              <div className="flex flex-wrap gap-2">
                {SCENARIOS.map((s) => (
                  <span key={s} className="text-[12px] text-[#a3a3a3] border border-white/10 px-3 py-1.5 rounded-full">
                    {s}
                  </span>
                ))}
              </div>
            </Panel>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <Stat big="0" small="wrong emails sent, across all 60 runs" hero />
            <Stat big="4 of 5" small="final-round misses were backup models down. Held for the founder, not sent." />
          </div>
        </section>

        {/* Load */}
        <section className="mb-32">
          <SectionLabel number="08" title="Load test" />
          <Panel title="Campaign list: 837 ms → 144 ms" sub="Slowest 5% of loads · 10 users at once · ms">
            <BeforeAfter rows={LOAD_ROWS} beforeLabel="Before" afterLabel="After" shared />
          </Panel>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <Stat big="5.5×" small="more requests per second on the campaign list (20 → 108)" />
            <Stat big="Fix" small="lighter queries · new indexes · pooled connections · lazy startup" />
          </div>
        </section>

        {/* Tests + stack */}
        <section className="mb-24">
          <SectionLabel number="09" title="Tests and stack" />
          <div className="grid grid-cols-1 md:grid-cols-[1fr_1.6fr] gap-4 mb-4">
            <Stat big="706" small="automated tests, backend + CLI" hero />
            <Panel title="Most-tested parts">
              <TestBars />
            </Panel>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {STACK.map((s) => (
              <div key={s.layer} className="border border-white/10 rounded-xl p-5">
                <div className="text-[12px] text-[#737373] mb-3">{s.layer}</div>
                <div className="flex flex-col gap-1.5 text-[14px] text-[#d4d4d4]">
                  {s.items.map((it) => (
                    <span key={it}>{it}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="pt-20 border-t border-white/[0.05] flex flex-col items-center">
          <Actions />
        </section>
      </main>
    </div>
    </MotionConfig>
  );
}

/* ---------- Pieces ---------- */

const EASE = [0.25, 0.1, 0.25, 1] as const;

function Panel({ title, sub, children }: { title: string; sub?: string; children: React.ReactNode }) {
  return (
    <div className="bg-[#0a0a0a] border border-white/[0.06] rounded-2xl p-6 sm:p-8 h-full">
      <h3 className="text-[18px] font-medium tracking-tight">{title}</h3>
      {sub && <div className="text-[13px] text-[#737373] mt-1">{sub}</div>}
      <div className="mt-6">{children}</div>
    </div>
  );
}

function Stat({ big, small, hero }: { big: string; small: string; hero?: boolean }) {
  return (
    <div className="bg-[#0a0a0a] border border-white/[0.06] rounded-2xl p-6 h-full flex flex-col justify-center">
      <div className={`${hero ? "text-6xl" : "text-3xl"} font-medium tracking-tight`}>{big}</div>
      <div className="mt-2 text-[14px] text-[#8a8a8a]">{small}</div>
    </div>
  );
}

/* Dumbbell: grey dot = before, white dot = after, on one shared scale per row */
function BeforeAfter({ rows, beforeLabel, afterLabel, shared }: { rows: { label: string; before: number; after: number; bText: string; aText: string }[]; beforeLabel: string; afterLabel: string; shared?: boolean }) {
  const globalMax = Math.max(...rows.map((x) => x.before));
  return (
    <div>
      <div className="flex flex-col gap-6">
        {rows.map((r, i) => {
          const max = (shared ? globalMax : r.before) * 1.04;
          const b = (r.before / max) * 100;
          const a = (r.after / max) * 100;
          return (
            <div key={r.label} className="grid grid-cols-[110px_1fr] sm:grid-cols-[150px_1fr] items-center gap-4" title={`${r.label}: ${r.bText} → ${r.aText}`}>
              <span className="text-[14px] text-[#d4d4d4]">{r.label}</span>
              <div className="relative h-8">
                <div className="absolute inset-x-0 top-1/2 h-px bg-white/[0.06]" />
                <motion.div
                  initial={{ left: `${b}%`, width: 0 }}
                  whileInView={{ left: `${Math.min(a, b)}%`, width: `${Math.abs(b - a)}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: i * 0.08, ease: EASE }}
                  className="absolute top-1/2 -translate-y-1/2 h-[2px] bg-white/30"
                />
                <span className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-[#555]" style={{ left: `${b}%` }} />
                <span className="absolute -top-3 -translate-x-1/2 text-[11px] text-[#737373] whitespace-nowrap" style={{ left: `${Math.max(b, 6)}%` }}>
                  {r.bText}
                </span>
                <motion.span
                  initial={{ left: `${b}%` }}
                  whileInView={{ left: `${a}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: i * 0.08, ease: EASE }}
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-[#ededed] ring-2 ring-[#0a0a0a]"
                />
                <span className="absolute top-[calc(50%+8px)] -translate-x-1/2 text-[12px] text-[#ededed] whitespace-nowrap" style={{ left: `${Math.max(a, 4)}%` }}>
                  {r.aText}
                </span>
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap gap-5 mt-6 text-[12px] text-[#737373]">
        <Legend dot="bg-[#555]" label={beforeLabel} />
        <Legend dot="bg-[#ededed]" label={afterLabel} />
      </div>
    </div>
  );
}

/* One row per prompt; the chosen one in full colour, the rest grey (emphasis) */
function PromptRows() {
  return (
    <div>
      <div className="grid grid-cols-[32px_1fr_1fr] gap-4 text-[12px] text-[#737373] mb-3">
        <span />
        <span>Right format (of 18) · higher is better</span>
        <span>Made-up claims (of 54) · lower is better</span>
      </div>
      <div className="flex flex-col gap-2.5">
        {PROMPTS.map((p, i) => {
          const on = !!p.chosen;
          return (
            <div key={p.id} className={`grid grid-cols-[32px_1fr_1fr] gap-4 items-center rounded-lg ${on ? "bg-white/[0.04] -mx-2 px-2 py-1.5" : ""}`}>
              <span className={`text-[14px] font-medium ${on ? "text-[#ededed]" : "text-[#555]"}`}>{p.id}</span>
              {[
                { v: p.format, of: 18, cls: on ? "bg-[#ededed]" : "bg-[#3a3a3a]" },
                { v: p.unsupported, of: 54, cls: on ? "bg-[#f87171]" : "bg-[#3a3a3a]" },
              ].map((m, j) => (
                <div key={j} className="flex items-center gap-3" title={`Prompt ${p.id}: ${m.v} of ${m.of}`}>
                  <div className="flex-1 h-2 rounded-full bg-white/[0.04] overflow-hidden">
                    <GrowBar pct={(m.v / (j ? 12 : 18)) * 100} delay={i * 0.05} className={`h-full rounded-full ${m.cls}`} />
                  </div>
                  <span className={`w-6 text-right text-[13px] ${on ? "text-[#ededed]" : "text-[#737373]"}`}>{m.v}</span>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TestBars() {
  const top = TESTS.slice(0, 5);
  const max = top[0].n;
  return (
    <div className="flex flex-col gap-3">
      {top.map((t, i) => (
        <div key={t.area} className="flex items-center gap-3">
          <span className="w-28 shrink-0 text-[14px] text-[#d4d4d4]">{t.area}</span>
          <div className="flex-1 h-2 rounded-full bg-white/[0.04] overflow-hidden">
            <GrowBar pct={(t.n / max) * 100} delay={i * 0.06} className="h-full rounded-full bg-[#888]" />
          </div>
          <span className="w-10 shrink-0 text-right text-[13px] text-[#ededed]">{t.n}</span>
        </div>
      ))}
    </div>
  );
}

function VersionTimeline() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {VERSIONS.map((v) => (
        <div key={v.tag} className="relative flex flex-col bg-[#0a0a0a] border border-white/[0.06] rounded-2xl p-6">
          <div className="flex items-baseline justify-between mb-3">
            <span className="text-[22px] font-medium">{v.tag}</span>
            <span className="text-[12px] text-[#737373]">{v.date}</span>
          </div>
          <div className="text-[15px] text-[#ededed] mb-4">{v.name}</div>
          <ul className="flex flex-col gap-2 mb-5 text-[14px] text-[#a3a3a3]">
            {v.points.map((p) => (
              <li key={p} className="flex gap-2">
                <span className="text-[#555]">•</span>
                {p}
              </li>
            ))}
          </ul>
          {v.trigger && (
            <div className="mt-auto pt-4 border-t border-white/[0.06] text-[13px]">
              <span className="text-[#f87171]/80">Rebuilt because: </span>
              <span className="text-[#a3a3a3]">{v.trigger}</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function Actions() {
  return (
    <div className="flex flex-wrap items-center gap-3 mt-6">
      <a
        href={SITE}
        target="_blank"
        rel="noreferrer"
        className="group inline-flex items-center gap-3 px-6 py-3 bg-white/90 text-black text-[11px] font-semibold tracking-widest uppercase hover:bg-white transition-colors rounded-sm"
      >
        Live Site
        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>
      <IconLink href={`${SITE}/demo`} label="Live demo">
        <ExternalLink className="w-4 h-4" />
      </IconLink>
      <IconLink href={`${SITE}/docs`} label="Docs">
        <BookOpen className="w-4 h-4" />
      </IconLink>
      <IconLink href={REPO} label="GitHub repository">
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      </IconLink>
    </div>
  );
}

function IconLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
      className="inline-flex items-center justify-center w-[42px] h-[42px] rounded-sm border border-white/10 text-[#a3a3a3] hover:text-white hover:border-white/30 transition-colors"
    >
      {children}
    </a>
  );
}

function StoryStep({ step, big, small }: { step: string; big: string; small: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6"
    >
      <div className="text-[10px] font-mono text-[#555] uppercase tracking-widest mb-4">{step}</div>
      <div className="text-2xl font-medium tracking-tight">{big}</div>
      <div className="mt-1 text-[13px] text-[#737373] font-light">{small}</div>
    </motion.div>
  );
}

function GrowBar({ pct, delay = 0, className }: { pct: number; delay?: number; className: string }) {
  return (
    <motion.div
      initial={{ width: 0 }}
      whileInView={{ width: `${Math.max(pct, 1.5)}%` }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      className={className}
    />
  );
}

function Legend({ dot, label }: { dot: string; label: string }) {
  return (
    <span className="flex items-center gap-2">
      <span className={`h-2.5 w-2.5 rounded-full ${dot}`} />
      {label}
    </span>
  );
}

function ModelScatter() {
  const W = 720, H = 410, L = 48, R = 24, T = 26, B = 44;
  const lx = (c: number) => L + ((Math.log10(c) + 4) / 2) * (W - L - R); // 1e-4 … 1e-2
  const ly = (q: number) => T + (1 - (q - 0.5) / 2.1) * (H - T - B); // 0.5 … 2.6
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
        {[1, 1.5, 2, 2.5].map((q) => (
          <g key={q}>
            <line x1={L} x2={W - R} y1={ly(q)} y2={ly(q)} stroke="#ffffff" strokeOpacity={0.05} />
            <text x={L - 10} y={ly(q) + 4} textAnchor="end" fontSize="11" fill="#555" fontFamily="monospace">{q}</text>
          </g>
        ))}
        {[0.0001, 0.001, 0.01].map((c) => (
          <text key={c} x={lx(c)} y={H - 18} textAnchor="middle" fontSize="11" fill="#555" fontFamily="monospace">${c}</text>
        ))}
        <text x={L} y={T - 6} fontSize="11" fill="#737373" >↑ Sounds more human (judge score)</text>
        <text x={(W + L) / 2} y={H - 2} textAnchor="middle" fontSize="11" fill="#737373">Cost per reply →</text>
        {MODELS.map((m, i) => {
          const x = lx(m.cost), y = ly(m.quality);
          const unreliable = m.worked < 8;
          const [dx, dy, anchor] = m.lab as [number, number, "start" | "middle" | "end"];
          return (
            <motion.g
              key={m.name}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.08, ease: EASE }}
              style={{ transformOrigin: `${x}px ${y}px` }}
            >
              <title>{`${m.name}: score ${m.quality} of 3, $${m.cost} per reply, ${m.worked}/8 runs worked, invented ${m.invented}`}</title>
              <circle cx={x} cy={y} r={16} fill="transparent" />
              {m.chosen && <circle cx={x} cy={y} r={13} fill="none" stroke="#ededed" strokeOpacity={0.35} />}
              <circle
                cx={x}
                cy={y}
                r={m.chosen ? 7 : 5}
                fill={m.chosen ? "#ededed" : unreliable ? "transparent" : m.invented ? "#f87171" : "#666"}
                stroke={unreliable ? "#888" : "none"}
                strokeDasharray={unreliable ? "2 2" : undefined}
              />
              <text
                x={x + dx}
                y={y + dy}
                textAnchor={anchor}
                fontSize="11"
                fill={m.chosen ? "#ededed" : "#8a8a8a"}
              >
                {m.name}
                {unreliable ? ` · ${m.worked}/8 worked` : m.invented ? ` · invented ${m.invented}/8` : ""}
              </text>
            </motion.g>
          );
        })}
      </svg>
      <div className="flex flex-wrap gap-5 mt-4 text-[11px] text-[#737373]">
        <Legend dot="bg-[#ededed]" label="Chosen" />
        <Legend dot="bg-[#666]" label="Reliable, no inventions" />
        <Legend dot="bg-[#f87171]" label="Invented facts" />
        <Legend dot="border border-dashed border-[#888]" label="Failed some runs" />
      </div>
    </div>
  );
}

function StepFlow({ steps }: { steps: string[] }) {
  return (
    <div className="flex flex-col md:flex-row md:items-stretch gap-2">
      {steps.map((s, i) => (
        <React.Fragment key={s}>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.12 }}
            className="flex-1 bg-[#0a0a0a] border border-white/5 rounded-xl p-4"
          >
            <div className="text-[10px] font-mono text-[#555] mb-2">0{i + 1}</div>
            <div className="text-[13px] text-[#d4d4d4] font-light leading-snug">{s}</div>
          </motion.div>
          {i < steps.length - 1 && <span className="hidden md:flex items-center text-[#333]">→</span>}
        </React.Fragment>
      ))}
    </div>
  );
}

function StackedRuns() {
  const parts = [
    { key: "first", label: "Passed first try", cls: "bg-[#ededed]" },
    { key: "rewrite", label: "Passed after rewrite", cls: "bg-[#777]" },
    { key: "fallback", label: "Fell back to plain facts", cls: "bg-[#f87171]" },
  ] as const;
  return (
    <div>
      <div className="flex flex-col gap-4">
        {LOOP_RUNS.map((r, i) => (
          <div key={r.label} className="flex items-center gap-3">
            <span className="w-16 shrink-0 text-[11px] font-mono text-[#737373]">{r.label}</span>
            <div className="flex-1 h-3 rounded-full bg-white/[0.04] overflow-hidden flex">
              {parts.map((p) =>
                r[p.key] ? <GrowBar key={p.key} pct={(r[p.key] / 18) * 100} delay={i * 0.15} className={`h-full ${p.cls}`} /> : null
              )}
            </div>
            <span className="w-32 shrink-0 text-right text-[11px] text-[#737373]">{r.flag}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-5 mt-6 text-[11px] text-[#737373]">
        {parts.map((p) => (
          <Legend key={p.key} dot={p.cls} label={p.label} />
        ))}
      </div>
    </div>
  );
}

function ReplyRuns() {
  return (
    <div className="flex flex-col gap-4">
      {REPLY_RUNS.map((r, i) => (
        <div key={r.label} className="flex items-center gap-3">
          <span className="w-16 shrink-0 text-[11px] font-mono text-[#737373]">{r.label}</span>
          <div className="flex-1 h-2 rounded-full bg-white/[0.04] overflow-hidden">
            <GrowBar pct={(r.right / r.total) * 100} delay={i * 0.12} className={`h-full rounded-full ${i === REPLY_RUNS.length - 1 ? "bg-[#ededed]" : "bg-[#444]"}`} />
          </div>
          <span className="w-14 shrink-0 text-right text-[12px] text-[#ededed]">
            {r.right}/{r.total}
          </span>
        </div>
      ))}
    </div>
  );
}

function SectionLabel({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-center justify-center gap-4 mb-12">
      <div className="h-px w-8 bg-gradient-to-l from-white/20 to-transparent hidden sm:block" />
      <span className="text-[10px] font-mono text-[#555] tracking-widest">{number}</span>
      <div className="h-px w-4 bg-white/10" />
      <h2 className="text-xs font-medium text-[#ededed] tracking-widest uppercase" style={{ fontFamily: "var(--font-geist-mono, monospace)" }}>
        {title}
      </h2>
      <div className="h-px w-8 bg-gradient-to-r from-white/20 to-transparent hidden sm:block" />
    </div>
  );
}

