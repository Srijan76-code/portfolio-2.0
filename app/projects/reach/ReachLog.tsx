"use client";

import React from "react";
import { motion } from "framer-motion";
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

const LOAD = [
  { endpoint: "List campaigns", before: 837, after: 144 },
  { endpoint: "Campaign leads", before: 180, after: 111 },
  { endpoint: "Campaign status", before: 152, after: 108 },
  { endpoint: "Saved leads", before: 144, after: 77 },
  { endpoint: "Campaign details", before: 120, after: 113 },
  { endpoint: "Latest outreach", before: 64, after: 66 },
];

const TESTS = [
  { area: "MCP server", n: 149 },
  { area: "Discovery", n: 96 },
  { area: "Platforms", n: 71 },
  { area: "API routes", n: 58 },
  { area: "Shared core", n: 55 },
  { area: "Foundations", n: 40 },
  { area: "Creators", n: 39 },
  { area: "Billing", n: 27 },
  { area: "Hardening", n: 25 },
  { area: "Evals", n: 22 },
  { area: "CLI", n: 20 },
  { area: "Other", n: 104 },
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

        {/* 01 — WHY */}
        <section className="mb-36">
          <SectionLabel number="01" title="Why it exists" />
          <Lead>It started with my own problem while growing Haven, then grew once founder research showed a bigger one: most influencer posts get views but bring nobody who pays.</Lead>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StoryStep step="Spark" big="17k+ views" small="Haven's first campaign, in one week" />
            <StoryStep step="Pain" big="Hours" small="of manual scrolling to find creators" />
            <StoryStep step="Insight" big="0 signups" small="what most influencer posts bring" />
          </div>
        </section>

        {/* 02 — SYSTEM DESIGN */}
        <Chapter
          number="02"
          title="System design"
          problem="An AI that picks creators and also does the math will sooner or later guess a price or invent a reason."
          thinking="Split the work by what each part is good at, so no single model is trusted with everything."
          built="AI only writes text. A judge model (Jev) answers yes/no questions like “does this creator fit?” with a probability. Plain code does every number and enforces every limit."
        >
          <ChartBlock
            title="Finding creators"
            look="A founder's brief goes in on the left. Four platforms are searched at the same time, creators that break the size or country rules are dropped, and the rest are judged and priced. Tap the corner icon to open it full screen."
          >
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
          </ChartBlock>
          <div className="h-4" />
          <ChartBlock
            title="Contacting them"
            look="Every email is checked before it goes out. If a check fails, the founder reviews it. When a creator replies, the agent negotiates, but only the founder can agree to a price."
          >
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
          </ChartBlock>
        </Chapter>

        {/* 03 — SPEED + COST */}
        <Chapter
          number="03"
          title="Too slow, too costly"
          problem="V1 took over 4 minutes and $5 of AI calls for one search. No founder waits that long or pays that much just to try it."
          thinking="Trace every AI call first to see where time and money go, then remove repeated work, then run platforms side by side."
          built="V2 batched and cached calls and made runs resumable after crashes. V3 searched four platforms in parallel and grew into the full campaign."
        >
          <VersionTimeline />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <ChartBlock
              title="Search time"
              look="How long one creator search takes in each version. Shorter is faster."
              found="From 4+ minutes to 10–30 seconds."
            >
              <Bars bars={CHARTS[0].bars} />
            </ChartBlock>
            <ChartBlock
              title="AI cost per search"
              look="What the AI calls cost for one search."
              found="$5 down to 4 cents, 99% cheaper."
            >
              <Bars bars={CHARTS[1].bars} />
            </ChartBlock>
            <ChartBlock
              title="Server wake-up time"
              look="How long the server takes to answer its first request after sleeping."
              found="7.7s to 0.6s, by loading heavy libraries only when a request needs them."
            >
              <Bars bars={CHARTS[2].bars} />
            </ChartBlock>
          </div>
        </Chapter>

        {/* 04 — HALLUCINATION */}
        <Chapter
          number="04"
          title="AI invents facts"
          problem="Every creator card explains “why this creator” in 3 bullets. Early versions claimed things the data never showed, like “his fans care about workouts”."
          thinking="Don't guess which prompt is better: run each one on the same 6 tricky creators, 3 times, and count the mistakes."
          built="The winning prompt runs inside a checking loop: code lists the true facts, the judge checks every bullet, and if it still fails the plain facts are shown instead."
        >
          <ChartBlock
            title="8 prompts tried, in order"
            look="Each letter on the bottom is one prompt we tried. The white line is how many of 18 outputs had the right format (higher is better). The red line is how many of 54 bullets claimed something the data doesn't support (lower is better)."
            found="Prompt G has almost perfect format and the fewest made-up claims, 3 of 54, so it shipped. Its trick: one fact per bullet and one example to copy. A only looks clean because it often returned nothing."
          >
            <PromptChart />
          </ChartBlock>
          <div className="h-10" />
          <FlowLabel>The checking loop</FlowLabel>
          <StepFlow steps={LOOP_STEPS} />
          <div className="h-4" />
          <ChartBlock
            title="3 versions of the loop · 18 live runs each"
            look="Each bar is one version of the loop, run on 18 real creators. White means the bullets passed the first time. Red means the checker rejected them and plain facts were shown."
            found="Try 1 passed everything but missed guessed pronouns like “her viewers”. Try 2's extra checks were worded so badly they rejected good bullets. Try 3 moved those checks into plain code: 18 of 18 pass, 1.2s each."
          >
            <StackedRuns />
          </ChartBlock>
        </Chapter>

        {/* 05 — MODELS */}
        <Chapter
          number="05"
          title="Which model to trust"
          problem="Leaderboards disagree and none of them test our tasks. Our main model at the time, Gemini 3.8 Flash, kept timing out."
          thinking="Give every model the same real job, several times, and score them all the same way."
          built="A live bake-off: 9 models each wrote the same counter-offer ($320 ask → $195 + 10% commission) 8 times. The judge scored how human it sounds and whether it invented anything."
        >
          <ChartBlock
            title="9 models · same reply · 8 runs each"
            look="Each dot is one AI model. Higher means its replies sound more like a real founder (score out of 3). Further left means cheaper per reply. Red means it made something up. A dashed circle means it failed some runs."
            found="Claude Haiku 5.5 sits top-left: nearly Sonnet's quality at a 15th of the price, and it never invented anything. It writes replies now, with 3 backups from other providers."
          >
            <ModelScatter />
          </ChartBlock>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
            <Stat big="$0.0003" small="per reply with Claude Haiku 5.5" />
            <Stat big="0 of 5" small="replies finished by Gemini 3.8 Flash, the old main model. Removed everywhere." />
            <Stat big="3 backups" small="each from another provider, so one outage never stops a reply" />
          </div>
        </Chapter>

        {/* 06 — SAFETY */}
        <Chapter
          number="06"
          title="Agents can be tricked"
          problem="The reply agent emails real creators about real money. One invented promise, or one obeyed hidden instruction, is a real-world mistake."
          thinking="Attack it before it ever touches a real inbox, and make “hold for the founder” the safe default."
          built="10 simulated creators, including bait to invent results, a prompt injection and an opt-out. The judge scores every sentence, and anything risky waits for the founder."
        >
          <div className="grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-4">
            <ChartBlock
              title="4 rounds of fixes"
              look="Each bar is one round of testing. The bar shows how often the agent did the right thing."
              found="From 5 of 10 to 15 of 20. In the last round, 4 of the 5 misses were backup models being down, and those replies were held, not sent."
            >
              <ReplyRuns />
            </ChartBlock>
            <ChartBlock title="The 10 simulated creators" look="Each one is a situation the agent must handle.">
              <div className="flex flex-wrap gap-2">
                {SCENARIOS.map((s, i) => (
                  <motion.span
                    key={s}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className="text-[12px] text-[#a3a3a3] border border-white/10 bg-[#050505] px-3 py-1.5 rounded-full"
                  >
                    {s}
                  </motion.span>
                ))}
              </div>
              <div className="mt-6 pt-5 border-t border-white/5">
                <div className="text-4xl font-medium tracking-tight">0</div>
                <div className="mt-1 text-[12px] text-[#737373] font-light">wrong emails sent in all 60 runs</div>
              </div>
            </ChartBlock>
          </div>
          <div className="h-4" />
          <ChartBlock
            title="Where the safety line sits"
            look="The judge gives every sentence a score from 0 to 1 for how likely it is made up. 0 means fully backed by the facts. Sentences that score above the white line are held for the founder."
            found="Real inventions scored 0.73–0.94. Harmless sentences that just repeat the creator's question scored 0.52–0.58. So the line sits at 0.6, between the two."
          >
            <Gauge
              cutoff={0.6}
              cutoffLabel="held above 0.6"
              ranges={[
                { from: 0.52, to: 0.58, label: "Repeats their question (safe)", tone: "ok" },
                { from: 0.73, to: 0.94, label: "Real inventions", tone: "bad" },
              ]}
            />
          </ChartBlock>
          <div className="h-4" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ChartBlock
              title="Filling a brief from a website"
              look="Reach AI reads a founder's website and fills in the campaign brief for them. The judge clears any field the page doesn't back up. Tested on 10 real sites."
              found="8 of 10 sites gave a brief, and 31 of the 37 filled fields were kept."
            >
              <Funnel
                rows={[
                  { label: "Sites read", from: 10, to: 8, unit: "gave a brief" },
                  { label: "Fields filled", from: 37, to: 31, unit: "kept" },
                ]}
              />
            </ChartBlock>
            <ChartBlock
              title="How strict to be"
              look="The judge's score for each filled field: how well the website supports it. Fields below the white line are cleared."
              found="A price the page never shows scored 0.26 and was cleared. The line sits at 0.7 because a wrong detail hidden in a form costs more than typing it."
            >
              <Gauge
                cutoff={0.7}
                cutoffLabel="kept above 0.7"
                ranges={[
                  { from: 0.24, to: 0.28, label: "Price not on page", tone: "bad" },
                  { from: 0.59, to: 0.64, label: "Reworded", tone: "ok" },
                  { from: 0.82, to: 0.86, label: "Well supported", tone: "good" },
                ]}
              />
            </ChartBlock>
          </div>
        </Chapter>

        {/* 07 — LOAD */}
        <Chapter
          number="07"
          title="Slow under real use"
          problem="The campaign list took up to 837ms when 10 people opened it at once, and one page opened an extra database connection on every load."
          thinking="Measure before fixing: every page got 40 requests, 10 at a time, 3 runs, before and after."
          built="Lighter queries, new database indexes, reused connections and a lazier server startup."
        >
          <ChartBlock
            title="Load time per page, before and after"
            look="Each pair of bars is one page of the app. Grey is before the fix, white is after. The bar is how long the slowest 5% of loads took, in milliseconds. Shorter is better."
            found="The campaign list went from 837ms to 144ms and now handles 5.5× more requests per second. Pages that were already fast stayed the same."
          >
            <GroupedBars />
          </ChartBlock>
        </Chapter>

        {/* 08 — TESTS */}
        <Chapter
          number="08"
          title="Keeping it from breaking"
          problem="An agent that sends email and handles money can't regress quietly."
          thinking="Test every part with plain code, and keep the live AI tests separate because they cost money."
          built="706 automated tests across the backend and CLI, plus benchmark scripts for the live AI tests."
        >
          <ChartBlock
            title="Tests by part of the code"
            look="How many automated tests cover each part of the code."
            found="The biggest group protects the MCP server, the part other AI agents use to control Reach AI."
          >
            <TestBars />
          </ChartBlock>
        </Chapter>

        {/* 09 — STACK */}
        <section className="mb-24">
          <SectionLabel number="09" title="Stack" />
          <Lead>What each layer is built with.</Lead>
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

const EASE = [0.25, 0.1, 0.25, 1] as const;

function Stat({ big, small }: { big: string; small: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: EASE }}
      className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6"
    >
      <div className="text-2xl font-medium tracking-tight">{big}</div>
      <div className="mt-2 text-[12px] text-[#737373] font-light leading-relaxed">{small}</div>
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

/* Quality (y, 0–3) vs cost per reply (x, log scale) */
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
        <text x={L} y={T - 2} fontSize="10" fill="#555" fontFamily="monospace">↑ SOUNDS MORE HUMAN</text>
        <text x={(W + L) / 2} y={H - 2} textAnchor="middle" fontSize="10" fill="#555" fontFamily="monospace">COST PER REPLY →</text>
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

function Legend({ dot, label }: { dot: string; label: string }) {
  return (
    <span className="flex items-center gap-2">
      <span className={`h-2.5 w-2.5 rounded-full ${dot}`} />
      {label}
    </span>
  );
}

/* Two lines across prompts A–H */
function PromptChart() {
  const W = 720, H = 260, L = 40, R = 20, T = 20, B = 36;
  const x = (i: number) => L + (i / (PROMPTS.length - 1)) * (W - L - R);
  const y = (pct: number) => T + (1 - pct) * (H - T - B);
  const fmt = PROMPTS.map((p, i) => [x(i), y(p.format / 18)] as const);
  const uns = PROMPTS.map((p, i) => [x(i), y(p.unsupported / 18)] as const);
  const path = (pts: readonly (readonly [number, number])[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" ");
  const g = PROMPTS.findIndex((p) => p.chosen);
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
        <rect x={x(g) - 22} y={T - 10} width={44} height={H - T - B + 20} rx={8} fill="#ffffff" fillOpacity={0.04} />
        {[0, 0.5, 1].map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="#ffffff" strokeOpacity={0.05} />
            <text x={L - 10} y={y(v) + 4} textAnchor="end" fontSize="11" fill="#555" fontFamily="monospace">{v * 18}</text>
          </g>
        ))}
        {PROMPTS.map((p, i) => (
          <text key={p.id} x={x(i)} y={H - 10} textAnchor="middle" fontSize="12" fill={p.chosen ? "#ededed" : "#555"} fontFamily="monospace">{p.id}</text>
        ))}
        <motion.path d={path(fmt)} fill="none" stroke="#ededed" strokeWidth={2} initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: EASE }} />
        <motion.path d={path(uns)} fill="none" stroke="#f87171" strokeWidth={2} strokeDasharray="4 4" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, delay: 0.3, ease: EASE }} />
        {fmt.map(([cx, cy], i) => (
          <circle key={`f${i}`} cx={cx} cy={cy} r={3.5} fill="#ededed" />
        ))}
        {uns.map(([cx, cy], i) => (
          <circle key={`u${i}`} cx={cx} cy={cy} r={3.5} fill="#f87171" />
        ))}
      </svg>
      <div className="flex flex-wrap gap-5 mt-4 text-[11px] text-[#737373]">
        <Legend dot="bg-[#ededed]" label="Right format (of 18) · higher is better" />
        <Legend dot="bg-[#f87171]" label="Bullets with an unsupported claim (of 54) · lower is better" />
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

function Gauge({ cutoff, cutoffLabel, ranges }: { cutoff: number; cutoffLabel: string; ranges: { from: number; to: number; label: string; tone: "good" | "ok" | "bad" }[] }) {
  const tone = { good: "bg-[#ededed]", ok: "bg-[#777]", bad: "bg-[#f87171]" };
  return (
    <div className="pt-8 pb-2">
      <div className="relative h-2 rounded-full bg-white/[0.04]">
        {ranges.map((r, i) => (
          <motion.div
            key={r.label}
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 + i * 0.15, ease: EASE }}
            className={`absolute top-0 h-2 rounded-full ${tone[r.tone]}`}
            style={{ left: `${r.from * 100}%`, width: `${Math.max((r.to - r.from) * 100, 1.5)}%` }}
          />
        ))}
        <div className="absolute -top-7 bottom-[-6px] w-px bg-white/40" style={{ left: `${cutoff * 100}%` }}>
          <span className="absolute -top-0.5 left-2 whitespace-nowrap text-[10px] font-mono text-[#a3a3a3]">{cutoffLabel}</span>
        </div>
      </div>
      <div className="flex justify-between mt-2 text-[10px] font-mono text-[#555]">
        <span>0</span>
        <span>1</span>
      </div>
      <div className="flex flex-wrap gap-5 mt-4 text-[11px] text-[#737373]">
        {ranges.map((r) => (
          <Legend key={r.label} dot={tone[r.tone]} label={`${r.label} · ${r.from === r.to ? r.from : `${r.from}–${r.to}`}`} />
        ))}
      </div>
    </div>
  );
}

function Funnel({ rows }: { rows: { label: string; from: number; to: number; unit: string }[] }) {
  return (
    <div className="flex flex-col gap-6">
      {rows.map((r, i) => (
        <div key={r.label}>
          <div className="flex justify-between text-[12px] mb-2">
            <span className="text-[#a3a3a3]">{r.label}</span>
            <span className="text-[#ededed]">
              {r.from} → {r.to} <span className="text-[#737373]">{r.unit}</span>
            </span>
          </div>
          <div className="relative h-3 rounded-full bg-[#333] overflow-hidden">
            <GrowBar pct={(r.to / r.from) * 100} delay={0.2 + i * 0.15} className="absolute inset-y-0 left-0 rounded-full bg-[#ededed]" />
          </div>
        </div>
      ))}
    </div>
  );
}

function GroupedBars() {
  const max = Math.max(...LOAD.map((l) => l.before));
  return (
    <div>
      <div className="flex flex-col gap-5">
        {LOAD.map((l, i) => (
          <div key={l.endpoint} className="grid grid-cols-[120px_1fr] sm:grid-cols-[160px_1fr] items-center gap-3">
            <span className="text-[12px] text-[#a3a3a3]">{l.endpoint}</span>
            <div className="flex flex-col gap-1.5">
              {[
                { v: l.before, cls: "bg-[#444]" },
                { v: l.after, cls: "bg-[#ededed]" },
              ].map((b, j) => (
                <div key={j} className="flex items-center gap-3">
                  <div className="flex-1 h-2 rounded-full bg-white/[0.04] overflow-hidden">
                    <GrowBar pct={(b.v / max) * 100} delay={i * 0.08 + j * 0.1} className={`h-full rounded-full ${b.cls}`} />
                  </div>
                  <span className="w-12 shrink-0 text-right text-[11px] font-mono text-[#a3a3a3]">{b.v}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-5 mt-6 text-[11px] text-[#737373]">
        <Legend dot="bg-[#444]" label="Before" />
        <Legend dot="bg-[#ededed]" label="After" />
      </div>
    </div>
  );
}

function TestBars() {
  const max = Math.max(...TESTS.map((t) => t.n));
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3">
      {TESTS.map((t, i) => (
        <div key={t.area} className="flex items-center gap-3">
          <span className="w-24 shrink-0 text-[12px] text-[#a3a3a3]">{t.area}</span>
          <div className="flex-1 h-2 rounded-full bg-white/[0.04] overflow-hidden">
            <GrowBar pct={(t.n / max) * 100} delay={i * 0.05} className="h-full rounded-full bg-[#888]" />
          </div>
          <span className="w-10 shrink-0 text-right text-[12px] font-mono text-[#ededed]">{t.n}</span>
        </div>
      ))}
    </div>
  );
}

function Chapter({ number, title, problem, thinking, built, children }: { number: string; title: string; problem: string; thinking: string; built: string; children: React.ReactNode }) {
  const steps = [
    ["The problem", problem],
    ["How I thought about it", thinking],
    ["What I built", built],
  ];
  return (
    <section className="mb-36">
      <SectionLabel number={number} title={title} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {steps.map(([k, v], i) => (
          <motion.div
            key={k}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.1, ease: EASE }}
            className={`rounded-2xl p-6 border ${i === 0 ? "border-[#f87171]/20 bg-[#f87171]/[0.03]" : "border-white/5 bg-[#0a0a0a]"}`}
          >
            <div className={`text-[10px] font-mono uppercase tracking-widest mb-3 ${i === 0 ? "text-[#f87171]/80" : "text-[#555]"}`}>{k}</div>
            <p className="text-[14px] text-[#d4d4d4] font-light leading-relaxed">{v}</p>
          </motion.div>
        ))}
      </div>
      {children}
    </section>
  );
}

function ChartBlock({ title, look, found, children }: { title: string; look: string; found?: string; children: React.ReactNode }) {
  return (
    <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 sm:p-8 h-full flex flex-col">
      <div className="text-[10px] font-mono text-[#555] uppercase tracking-widest mb-4">{title}</div>
      <p className="text-[13px] text-[#8a8a8a] font-light leading-relaxed mb-3">
        <span className="text-[#555]">What you&apos;re looking at: </span>
        {look}
      </p>
      {found && (
        <p className="text-[14px] text-[#ededed] leading-relaxed mb-6">
          <span className="text-[#737373] font-light">What we found: </span>
          {found}
        </p>
      )}
      <div className="mt-auto pt-2">{children}</div>
    </div>
  );
}

function Bars({ bars }: { bars: { label: string; value: number; text: string }[] }) {
  const max = Math.max(...bars.map((b) => b.value));
  return (
    <div className="flex flex-col gap-4">
      {bars.map((b, i) => (
        <div key={b.label} className="flex items-center gap-3">
          <span className="w-12 shrink-0 text-[11px] font-mono text-[#737373]">{b.label}</span>
          <div className="flex-1 h-2 rounded-full bg-white/[0.04] overflow-hidden">
            <GrowBar pct={(b.value / max) * 100} delay={i * 0.12} className={`h-full rounded-full ${i === bars.length - 1 ? "bg-[#ededed]" : "bg-[#444]"}`} />
          </div>
          <span className="w-14 shrink-0 text-right text-[12px] text-[#ededed]">{b.text}</span>
        </div>
      ))}
    </div>
  );
}

function VersionTimeline() {
  return (
    <div className="flex flex-col md:flex-row gap-3 md:items-stretch">
      {VERSIONS.map((v, i) => (
        <React.Fragment key={v.tag}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="flex-1 flex flex-col bg-[#0a0a0a] border border-white/5 rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-mono tracking-widest text-[#050505] bg-[#ededed] px-2 py-0.5 rounded">{v.tag}</span>
              <span className="text-[10px] font-mono text-[#555] uppercase tracking-wider">{v.date}</span>
            </div>
            <h3 className="text-lg font-medium mb-1">{v.name}</h3>
            <div className="text-[13px] font-mono text-[#a3a3a3] mb-4">{v.metric}</div>
            <p className="text-[13px] text-[#d4d4d4] font-light leading-relaxed mb-4">{v.summary}</p>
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
          </motion.div>
          {v.trigger && (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.15 }}
              className="md:w-28 shrink-0 flex md:flex-col items-center justify-center gap-2 text-center px-2"
            >
              <span className="text-[10px] font-mono text-[#f87171]/80 uppercase tracking-wider">Why it changed</span>
              <span className="text-[12px] text-[#a3a3a3] font-light leading-snug">{v.trigger}</span>
              <span className="text-[#444]">→</span>
            </motion.div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

function Lead({ children }: { children: React.ReactNode }) {
  return (
    <p className="-mt-6 mb-10 text-center text-[14px] text-[#a3a3a3] font-light leading-relaxed max-w-2xl mx-auto text-balance">
      {children}
    </p>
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
