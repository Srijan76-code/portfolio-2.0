"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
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

const FAILS = [
  { problem: "Wrong audience", fix: "Fit from real posts + audience" },
  { problem: "Overpaying", fix: "Fair price per creator" },
  { problem: "Wrong platforms", fix: "YouTube · X · Instagram · LinkedIn" },
  { problem: "Spam pitches ignored", fix: "Few personal emails, founder's Gmail" },
  { problem: "No idea what worked", fix: "Signups per post, tracked daily" },
];

const VERSIONS = [
  {
    tag: "V1",
    date: "Feb – Apr 2026",
    name: "The pipeline",
    points: ["Brief → dozens of search queries", "Fair price · CPM · trust score", "Dead + fake channels filtered"],
    stack: ["LangGraph", "FastAPI", "Gemini 2.5", "YouTube"],
    metric: "$5 · 4+ min / run",
    trigger: "Too slow, too costly",
  },
  {
    tag: "V2",
    date: "Sep – Oct 2026",
    name: "Durable + cheap",
    points: ["LangSmith traces → batched, cached calls", "Resumable runs (Postgres checkpoints)", "Live progress in the UI"],
    stack: ["Inngest", "LangSmith", "Realtime", "Postgres"],
    metric: "$0.04 · 1–2 min / run",
    trigger: "YouTube only, broke limits, search ≠ campaign",
  },
  {
    tag: "V3",
    date: "Nov 2026 – now",
    name: "The whole campaign",
    points: ["4 platforms as parallel branches", "Gmail outreach + reply agent", "Track signups · MCP for agents"],
    stack: ["Jev", "pgvector", "Gmail API", "MCP"],
    metric: "10–30s / search",
    trigger: null,
  },
];

const CHARTS = [
  {
    title: "Search time per run",
    bars: [
      { label: "V1", value: 240, text: "4+ min" },
      { label: "V2", value: 90, text: "1–2 min" },
      { label: "V3", value: 20, text: "10–30s" },
    ],
  },
  {
    title: "AI cost per run",
    bars: [
      { label: "V1", value: 5, text: "$5.00" },
      { label: "V2", value: 0.04, text: "$0.04" },
    ],
  },
  {
    title: "Backend cold start",
    bars: [
      { label: "Before", value: 7.7, text: "7.7s" },
      { label: "After", value: 0.6, text: "0.6s" },
    ],
  },
];

const BLIND_TEST = [
  { brief: "Fitness app · India", newer: "3.4", older: "3.2", winner: "new" },
  { brief: "Invoicing SaaS · US", newer: "2.4", older: "2.5", winner: "tie" },
  { brief: "API monitoring · UK/US", newer: "1 lead", older: "2.8", winner: "old" },
  { brief: "Size / country rules broken", newer: "0", older: "5", winner: "new" },
];

const WHO_DOES_WHAT = [
  { job: "Search planning", llm: true, jev: false, code: false },
  { job: "Fit · audience · safety", llm: false, jev: true, code: false },
  { job: "Metrics · score · fair price", llm: false, jev: false, code: true },
  { job: "Emails + replies", llm: true, jev: true, code: true },
  { job: "Budget + price limits", llm: false, jev: false, code: true },
];

const DECISIONS = [
  { decision: "Jev judges, code counts", instead: "LLM for everything", why: "Calibrated · ~$0.006 / 100 creators · can't invent text" },
  { decision: "Blind test before switching", instead: "Trust the new engine", why: "0 vs 5 rule breaks on the same 3 briefs" },
  { decision: "Founder's own Gmail", instead: "Sending vendor", why: "Free · real address · replies stay in inbox" },
  { decision: "Money waits for a human", instead: "Full autopilot", why: "Agent counters, founder agrees + pays" },
  { decision: "User's agent writes (MCP)", instead: "One chat tool", why: "$0 AI cost · server checks facts" },
  { decision: "Only searches cost credits", instead: "Pay per action", why: "Outreach · tracking · agents unlimited" },
  { decision: "Free contact sources", instead: "Paid email finders", why: "Bios + link pages · no auto DMs" },
  { decision: "Models picked by live tests", instead: "Leaderboards", why: "Same real tasks · backups across providers" },
];

const STACK = [
  { layer: "Frontend", items: ["Next.js", "Zustand", "Clerk"] },
  { layer: "Orchestration", items: ["LangGraph", "Inngest"] },
  { layer: "Judgment + AI", items: ["Jev", "Claude Haiku", "AI Gateway"] },
  { layer: "Data", items: ["Postgres", "pgvector", "Neon"] },
  { layer: "Channels", items: ["Gmail API", "MCP", "Dodo"] },
];

const NEXT = ["\u201cUse it from your AI\u201d landing story", "Outlook next to Gmail", "Recall benchmark \u2265 90%", "Data-deletion queue"];

/* ---------- Page ---------- */

export default function ReachLog() {
  return (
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
          <span className="text-[11px] font-mono tracking-widest text-[#555] uppercase">Case Study</span>
        </div>
      </nav>

      <main className="max-w-[1000px] mx-auto px-6 pt-32 sm:pt-40">
        {/* 01 — HERO */}
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-28 flex flex-col items-start gap-6">
          <h1 className="text-6xl sm:text-8xl font-medium tracking-tight">REACH AI</h1>
          <h2 className="text-xl sm:text-2xl text-[#a3a3a3] font-light">Agentic Influencer Marketing Platform</h2>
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
            {HEADLINE_STATS.map((s) => (
              <div key={s.label} className="bg-[#0a0a0a] p-6">
                <div className="text-3xl font-medium tracking-tight">{s.value}</div>
                <div className="mt-2 text-[10px] font-mono text-[#555] uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 02 — PRODUCT */}
        <section className="mb-36">
          <SectionLabel number="02" title="The product" />
          <a
            href={SITE}
            target="_blank"
            rel="noreferrer"
            aria-label="Open the Reach AI website"
            className="block relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 bg-[#0a0a0a] group"
          >
            <Image
              src="/projects/reach-hero.webp"
              alt="Reach AI landing page"
              fill
              priority
              sizes="(max-width: 1000px) 100vw, 1000px"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
          </a>
        </section>

        {/* 03 — WHY */}
        <section className="mb-36">
          <SectionLabel number="03" title="Why it exists" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            <StoryStep step="Spark" big="17k+ views" small="Haven's first campaign, in one week" />
            <StoryStep step="Pain" big="Hours" small="of manual scrolling to find creators" />
            <StoryStep step="Insight" big="0 signups" small="what most influencer posts bring" />
          </div>
          <Table head={["Why posts fail", "What Reach AI does"]}>
            {FAILS.map((f) => (
              <Row key={f.problem} cells={[f.problem, f.fix]} />
            ))}
          </Table>
        </section>

        {/* 04 — EVOLUTION */}
        <section className="mb-36">
          <SectionLabel number="04" title="Rebuilt twice" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {VERSIONS.map((v, i) => (
              <motion.div
                key={v.tag}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative flex flex-col bg-[#0a0a0a] border border-white/5 rounded-2xl p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono tracking-widest text-[#050505] bg-[#ededed] px-2 py-0.5 rounded">{v.tag}</span>
                  <span className="text-[10px] font-mono text-[#555] uppercase tracking-wider">{v.date}</span>
                </div>
                <h3 className="text-lg font-medium mb-1">{v.name}</h3>
                <div className="text-[13px] font-mono text-[#a3a3a3] mb-5">{v.metric}</div>
                <ul className="flex flex-col gap-2 mb-5">
                  {v.points.map((p) => (
                    <li key={p} className="flex gap-2 text-[13px] text-[#a3a3a3] font-light leading-snug">
                      <span className="text-[#444]">+</span>
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {v.stack.map((t) => (
                    <span key={t} className="text-[10px] text-[#777] bg-white/[0.03] border border-white/[0.06] px-2 py-0.5 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
                {v.trigger && (
                  <div className="mt-5 pt-4 border-t border-white/5 text-[12px] text-[#ededed]">
                    <span className="text-[10px] font-mono text-[#555] uppercase tracking-wider block mb-1">Why it changed</span>
                    {v.trigger}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </section>

        {/* 05 — NUMBERS */}
        <section className="mb-36">
          <SectionLabel number="05" title="Measured, not guessed" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            {CHARTS.map((c) => (
              <BarChart key={c.title} title={c.title} bars={c.bars} />
            ))}
          </div>
          <div className="text-[10px] font-mono text-[#555] uppercase tracking-widest mb-4">
            Blind test before switching engines · 1–5 rating
          </div>
          <Table head={["Brief", "New engine", "Old engine"]}>
            {BLIND_TEST.map((b) => (
              <Row
                key={b.brief}
                cells={[b.brief, b.newer, b.older]}
                highlight={b.winner === "new" ? 1 : b.winner === "old" ? 2 : undefined}
              />
            ))}
          </Table>
        </section>

        {/* 06 — HOW IT WORKS */}
        <section className="mb-36">
          <SectionLabel number="06" title="How it works" />
          <FlowLabel>Search</FlowLabel>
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
          <div className="h-10" />
          <FlowLabel>Outreach</FlowLabel>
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
          <div className="h-10" />
          <FlowLabel>Who does what</FlowLabel>
          <div className="w-full border border-white/[0.05] rounded-2xl overflow-hidden bg-[#0a0a0a]">
            <div className="grid grid-cols-[2fr_1fr_1fr_1fr] text-[10px] font-mono text-[#555] uppercase tracking-widest border-b border-white/[0.05]">
              <div className="p-4">Job</div>
              <div className="p-4 text-center">LLM</div>
              <div className="p-4 text-center">Jev</div>
              <div className="p-4 text-center">Code</div>
            </div>
            {WHO_DOES_WHAT.map((r, i) => (
              <div
                key={r.job}
                className={`grid grid-cols-[2fr_1fr_1fr_1fr] text-sm ${i < WHO_DOES_WHAT.length - 1 ? "border-b border-white/[0.03]" : ""}`}
              >
                <div className="p-4 text-[#ededed] font-light">{r.job}</div>
                {[r.llm, r.jev, r.code].map((on, j) => (
                  <div key={j} className="p-4 flex justify-center items-center">
                    <span className={`h-2 w-2 rounded-full ${on ? "bg-[#ededed]" : "bg-[#222]"}`} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* 07 — DECISIONS */}
        <section className="mb-36">
          <SectionLabel number="07" title="Decisions" />
          <Table head={["Chose", "Over", "Because"]} cols="grid-cols-[1.2fr_1fr_1.6fr]">
            {DECISIONS.map((d) => (
              <Row key={d.decision} cells={[d.decision, d.instead, d.why]} cols="grid-cols-[1.2fr_1fr_1.6fr]" muted={[1]} />
            ))}
          </Table>
        </section>

        {/* 08 — STACK */}
        <section className="mb-36">
          <SectionLabel number="08" title="Stack" />
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {STACK.map((s) => (
              <div key={s.layer} className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-5">
                <div className="text-[10px] font-mono text-[#555] uppercase tracking-widest mb-3">{s.layer}</div>
                <div className="flex flex-col gap-1.5 text-[13px] text-[#a3a3a3] font-light">
                  {s.items.map((it) => (
                    <span key={it}>{it}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 09 — NEXT */}
        <section className="mb-24">
          <SectionLabel number="09" title="Next" />
          <div className="flex flex-wrap justify-center gap-2">
            {NEXT.map((n) => (
              <span key={n} className="text-[12px] text-[#a3a3a3] border border-white/10 bg-[#0a0a0a] px-3 py-1.5 rounded-full">
                {n}
              </span>
            ))}
          </div>
        </section>

        <section className="pt-20 border-t border-white/[0.05] flex flex-col items-center">
          <Actions />
        </section>
      </main>
    </div>
  );
}

/* ---------- Pieces ---------- */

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
    <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6">
      <div className="text-[10px] font-mono text-[#555] uppercase tracking-widest mb-4">{step}</div>
      <div className="text-2xl font-medium tracking-tight">{big}</div>
      <div className="mt-1 text-[13px] text-[#737373] font-light">{small}</div>
    </div>
  );
}

function BarChart({ title, bars }: { title: string; bars: { label: string; value: number; text: string }[] }) {
  const max = Math.max(...bars.map((b) => b.value));
  return (
    <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6">
      <div className="text-[10px] font-mono text-[#555] uppercase tracking-widest mb-6">{title}</div>
      <div className="flex flex-col gap-4">
        {bars.map((b, i) => (
          <div key={b.label} className="flex items-center gap-3">
            <span className="w-12 shrink-0 text-[11px] font-mono text-[#737373]">{b.label}</span>
            <div className="flex-1 h-2 rounded-full bg-white/[0.04] overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${Math.max((b.value / max) * 100, 1.5)}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: i * 0.12, ease: [0.25, 0.1, 0.25, 1] }}
                className={`h-full rounded-full ${i === bars.length - 1 ? "bg-[#ededed]" : "bg-[#444]"}`}
              />
            </div>
            <span className="w-14 shrink-0 text-right text-[12px] text-[#ededed]">{b.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Table({ head, children, cols }: { head: string[]; children: React.ReactNode; cols?: string }) {
  const grid = cols ?? (head.length === 2 ? "grid-cols-2" : "grid-cols-[2fr_1fr_1fr]");
  return (
    <div className="w-full border border-white/[0.05] rounded-2xl overflow-hidden bg-[#0a0a0a]">
      <div className={`grid ${grid} border-b border-white/[0.05] bg-[#050505]/50`}>
        {head.map((h, i) => (
          <div key={h} className={`p-4 sm:px-6 text-[10px] font-mono text-[#555] uppercase tracking-widest ${i ? "border-l border-white/[0.05]" : ""}`}>
            {h}
          </div>
        ))}
      </div>
      <div className="[&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:border-white/[0.03]">{children}</div>
    </div>
  );
}

function Row({ cells, highlight, cols, muted }: { cells: string[]; highlight?: number; cols?: string; muted?: number[] }) {
  const grid = cols ?? (cells.length === 2 ? "grid-cols-2" : "grid-cols-[2fr_1fr_1fr]");
  return (
    <div className={`grid ${grid}`}>
      {cells.map((c, i) => (
        <div
          key={i}
          className={`p-4 sm:px-6 text-[13px] leading-snug ${i ? "border-l border-white/[0.03]" : ""} ${
            i === 0 ? "text-[#ededed]" : muted?.includes(i) ? "text-[#555] line-through decoration-[#333]" : "text-[#a3a3a3] font-light"
          } ${highlight === i ? "!text-white font-medium" : ""}`}
        >
          {c}
        </div>
      ))}
    </div>
  );
}

function FlowLabel({ children }: { children: React.ReactNode }) {
  return <div className="text-[10px] font-mono text-[#555] uppercase tracking-widest mb-4">{children}</div>;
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
