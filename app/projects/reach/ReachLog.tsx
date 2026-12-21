"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import MermaidDiagram from "../_components/MermaidDiagram";

const SITE = "https://reach-ai-influencer-marketing.vercel.app";
const REPO = "https://github.com/Srijan76-code/ReachAi-InfluencerMarketing";

const NUMBERS = [
  { value: "4+ min → 10–30s", label: "Creator search time" },
  { value: "$5 → $0.04", label: "AI cost per search run" },
  { value: "7.7s → 0.6s", label: "Backend cold start" },
  { value: "4", label: "Platforms in one search" },
  { value: "16", label: "MCP tools for any agent" },
  { value: "270+", label: "Commits across 3 versions" },
];

const VERSIONS = [
  {
    tag: "V1",
    date: "Feb – Apr 2026",
    title: "A pipeline that reads the brief",
    built: [
      "A LangGraph pipeline on YouTube that reads the whole campaign brief and turns it into dozens of search queries: niches, audience struggles, community slang and video formats.",
      "Numbers a brand needs before paying: fair-price valuation, CPM, trust and consistency scores, expected clicks.",
      "Filters for dead channels, zombie engagement and creators below the view threshold, with a written reason for every rank.",
      "Next.js dashboard, FastAPI backend, Gemini 2.5 Flash, Inngest background jobs and auth.",
    ],
    limit:
      "It worked, but one run cost about $5 and took 4+ minutes. Too slow and too expensive to put in front of founders.",
  },
  {
    tag: "V2",
    date: "Sep – Oct 2026",
    title: "Durable, cheap and live",
    built: [
      "Traced every run in LangSmith, then moved the expensive work into concurrent batches, cached repeated work and removed sequential model calls.",
      "Cost per run dropped from about $5 to $0.04 (99% lower) and runtime from 4+ minutes to 1–2 minutes.",
      "Inngest runs each campaign in the background; LangGraph checkpoints in Postgres make a run resumable after a failure.",
      "Live progress streamed to the UI with signed Inngest Realtime subscriptions, and the first outreach jobs with a rule validator and a 28-case email eval suite.",
    ],
    limit:
      "Still YouTube only, and the engine sometimes broke the brief's size and country limits. Finding creators was also only the first step: founders still had to email, negotiate and track by hand.",
  },
  {
    tag: "V3",
    date: "Nov 2026 – now",
    title: "From a search tool to the whole campaign",
    built: [
      "Wrote a technical spec first, then rebuilt discovery: YouTube, X, Instagram and LinkedIn run as parallel LangGraph branches, cheap checks rule most people out, and AI only sees the shortlist. Search went from 4+ minutes to 10–30 seconds.",
      "Jev answers every yes/no and fit judgment; code does every number. A creator database with pgvector, caches and one person matched across platforms.",
      "Outreach from the founder's own Gmail with an autopilot for sends, follow-ups and replies, a reply agent that negotiates inside the founder's limits, and a Track tab for posts, views and signups.",
      "An MCP server so Claude, ChatGPT or Cursor can run a campaign, plus credits and payments, docs, a public demo and a new landing page.",
    ],
    limit: null,
  },
];

const DECISIONS = [
  {
    decision: "Jev judges, code counts",
    why: "Every yes/no or fit question goes to Jev, which returns calibrated probabilities, costs about $0.006 to judge 100 creators and can't invent text. Metrics, scores and fair prices are plain code and statistics, with no LLM involved.",
  },
  {
    decision: "Switch engines only after a blind test",
    why: "Old and new engines ran on the same 3 briefs and a separate model rated every creator 1–5 without knowing which engine found it. The new one never broke size or country limits (the old one did 5 times), so it replaced the old pipeline, and its weak spot, niche B2B recall, was fixed with shorter searches and rank fusion.",
  },
  {
    decision: "Send from the founder's own Gmail",
    why: "Instead of a sending vendor: it's free, creators see the founder's real address, and every message and reply stays in the founder's inbox.",
  },
  {
    decision: "Money always waits for the founder",
    why: "Autopilot can send, follow up and counter, but agreeing a price, closing a deal and paying always need a person. The reply agent writes, code enforces hard limits (never above budget or the fair-price ceiling) and Jev checks the draft.",
  },
  {
    decision: "The user's agent writes, our server checks",
    why: "The MCP server exposes typed tools instead of one chat tool. The founder's own AI writes pitches, so writing costs us nothing; our server supplies the facts, checks the result, and nothing moves money over MCP.",
  },
  {
    decision: "Only searches cost credits",
    why: "Searches are the only step with real data costs, so outreach, negotiation, tracking and agent use are unlimited. Credits are held during a search and returned if it fails or finds too few.",
  },
  {
    decision: "Free contact sources, no automated DMs",
    why: "Emails come from creators' bios, link pages and websites, checked by Jev. No paid email finders, and no automated DMs to strangers on Instagram, X or LinkedIn.",
  },
  {
    decision: "Pick models with live tests",
    why: "Every model and prompt was chosen by running the same real tasks across models and comparing failures, speed and cost, with backups from other providers so one outage never stops the product.",
  },
];

const NEXT = [
  "The \"use it from your AI\" section of the landing page",
  "Outlook support next to Gmail",
  "A recall benchmark for discovery, targeting 90%+",
  "A queue for creator data-deletion requests",
];

export default function ReachLog() {
  return (
    <div
      className="bg-[#050505] min-h-screen text-[#ededed] pb-40 selection:bg-white/10"
      style={{ fontFamily: "var(--font-figtree, sans-serif)" }}
    >
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/80 backdrop-blur-md border-b border-white/[0.05]">
        <div className="max-w-[1000px] mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="text-[13px] text-[#a3a3a3] hover:text-white transition-colors flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <span className="text-[11px] font-mono tracking-widest text-[#555] uppercase">
            Engineering Log
          </span>
        </div>
      </nav>

      <main className="max-w-[1000px] mx-auto px-6 pt-32 sm:pt-40">
        {/* 01 — HERO */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-32 flex flex-col items-start gap-6"
        >
          <h1 className="text-6xl sm:text-8xl font-medium tracking-tight">
            REACH AI
          </h1>
          <h2 className="text-xl sm:text-2xl text-[#a3a3a3] font-light">
            Agentic Influencer Marketing Platform
          </h2>
          <p className="text-md sm:text-xl text-[#737373] font-light leading-relaxed max-w-2xl text-balance mt-4">
            Finds the creators a founder&apos;s buyers actually follow, prices
            each one fairly, runs the outreach from the founder&apos;s own
            Gmail, and tracks the signups every post brings.
          </p>

          <span
            className="text-[11px] font-medium tracking-widest text-[#555] uppercase border border-white/[0.05] bg-[#0a0a0a] px-3 py-1.5 rounded-full mt-4"
            style={{ fontFamily: "var(--font-geist-mono, monospace)" }}
          >
            LANGGRAPH &middot; INNGEST &middot; MCP &middot; POSTGRES + PGVECTOR
          </span>

          <div className="flex flex-wrap items-center gap-4 mt-8">
            <PrimaryLink href={SITE}>LIVE SITE</PrimaryLink>
            <GhostLink href={`${SITE}/demo`}>DEMO</GhostLink>
            <GhostLink href={`${SITE}/docs`}>DOCS</GhostLink>
            <GhostLink href={REPO}>CODE</GhostLink>
          </div>
        </motion.section>

        {/* 02 — PRODUCT */}
        <section className="mb-40">
          <SectionLabel number="02" title="The product today" />
          <a
            href={SITE}
            target="_blank"
            rel="noreferrer"
            className="block relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 bg-[#0a0a0a] shadow-2xl group"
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
        <section className="mb-40">
          <SectionLabel number="03" title="Why I built it" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card title="Where it started">
              While building Haven, a college dating app, our first organic
              campaign reached 17k+ views in a week. But finding the right
              creators still meant hours of manual scrolling and guesswork.
              Reach AI started as a way to turn that into a campaign-aware,
              measurable workflow that runs cheaply.
            </Card>
            <Card title="What it became">
              Founder research showed a bigger problem: most influencer
              posts never bring a single signup. The wrong audience,
              overpaying, the wrong platforms, ignored spam pitches and no
              idea what worked. Reach AI now covers all five, for founders
              without a marketing team.
            </Card>
          </div>
        </section>

        {/* 04 — EVOLUTION */}
        <section className="mb-40">
          <SectionLabel number="04" title="How it evolved: rebuilt twice" />
          <div className="relative flex flex-col gap-10 pl-6 sm:pl-10 border-l border-white/10">
            {VERSIONS.map((v) => (
              <motion.div
                key={v.tag}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5 }}
                className="relative bg-[#0a0a0a] border border-white/5 rounded-3xl p-6 sm:p-8"
              >
                <div className="absolute -left-[31px] sm:-left-[47px] top-9 h-3 w-3 rounded-full bg-[#555] ring-4 ring-[#050505]" />
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="text-[10px] font-mono tracking-widest text-[#050505] bg-[#ededed] px-2 py-0.5 rounded">
                    {v.tag}
                  </span>
                  <span className="text-[11px] font-mono text-[#555] tracking-wider uppercase">
                    {v.date}
                  </span>
                </div>
                <h3 className="text-xl text-[#ededed] font-medium mb-6">
                  {v.title}
                </h3>
                <ul className="flex flex-col gap-3">
                  {v.built.map((b, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-sm text-[#a3a3a3] font-light leading-relaxed"
                    >
                      <span className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#333]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                {v.limit && (
                  <div className="mt-6 pt-5 border-t border-white/5 text-sm font-light leading-relaxed">
                    <span className="text-[10px] font-mono tracking-widest text-[#555] uppercase block mb-2">
                      Why it had to change
                    </span>
                    <span className="text-[#ededed]">{v.limit}</span>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </section>

        {/* 05 — NUMBERS */}
        <section className="mb-40">
          <SectionLabel number="05" title="Measured, not guessed" />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {NUMBERS.map((n) => (
              <div
                key={n.label}
                className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6"
              >
                <div className="text-xl sm:text-2xl text-[#ededed] font-medium tracking-tight">
                  {n.value}
                </div>
                <div className="mt-2 text-[11px] font-mono text-[#555] uppercase tracking-wider">
                  {n.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 06 — ARCHITECTURE */}
        <section className="mb-40">
          <SectionLabel number="06" title="How a search runs" />
          <MermaidDiagram
            chart={`
            flowchart LR
                A([Brief]) --> S[Plan searches]
                S --> Y[YouTube] & X[X] & I[Instagram] & L[LinkedIn]
                Y & X & I & L --> C{Right size and country?}
                C -- no --> Z[Left out]
                C -- yes --> J[Jev reads posts and audience]
                J --> F[Score and fair price in code]
                F --> W([Shortlist])
          `}
          />
          <p className="mt-8 text-sm text-[#737373] font-light leading-relaxed max-w-2xl mx-auto text-center text-balance">
            Inngest starts, retries, limits and cancels each run. LangGraph runs
            the platforms as parallel branches and resumes from Postgres
            checkpoints if anything fails.
          </p>
        </section>

        <section className="mb-40">
          <SectionLabel number="07" title="How outreach runs" />
          <MermaidDiagram
            chart={`
            flowchart LR
                A([Start outreach]) --> G[Write a personal first email]
                G --> V{Passes the checks?}
                V -- no --> H[Waits for the founder]
                V -- yes --> S[Sent from the founder's Gmail]
                S --> R{Reply?}
                R -- no --> F[Follow-up]
                R -- yes --> Q[Reply agent negotiates within limits]
                Q --> K([Founder agrees the price])
          `}
          />
        </section>

        {/* 08 — DECISIONS */}
        <section className="mb-40">
          <SectionLabel number="08" title="Key decisions and why" />
          <div className="w-full border border-white/[0.05] rounded-2xl overflow-hidden bg-[#0a0a0a]">
            <div className="grid grid-cols-[1fr_2fr] border-b border-white/[0.05] bg-[#050505]/50">
              <div className="p-5 sm:p-6 text-[10px] font-mono text-[#555] uppercase tracking-widest">
                Decision
              </div>
              <div className="p-5 sm:p-6 text-[10px] font-mono text-[#555] uppercase tracking-widest border-l border-white/[0.05]">
                Why
              </div>
            </div>
            {DECISIONS.map((d, i) => (
              <div
                key={d.decision}
                className={`grid grid-cols-[1fr_2fr] ${
                  i < DECISIONS.length - 1 ? "border-b border-white/[0.03]" : ""
                }`}
              >
                <div className="p-5 sm:p-6 text-sm text-[#ededed] font-medium">
                  {d.decision}
                </div>
                <div className="p-5 sm:p-6 text-sm text-[#a3a3a3] font-light leading-relaxed border-l border-white/[0.03]">
                  {d.why}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 09 — NEXT */}
        <section className="mb-24">
          <SectionLabel number="09" title="What's next" />
          <ul className="max-w-xl mx-auto flex flex-col gap-4">
            {NEXT.map((n, i) => (
              <li
                key={n}
                className="flex gap-4 text-sm text-[#a3a3a3] font-light border-b border-white/[0.04] pb-4 last:border-0"
              >
                <span className="text-[#444] font-mono">0{i + 1}</span>
                <span>{n}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Footer */}
        <section className="pt-24 border-t border-white/[0.05] flex flex-col items-center text-center gap-8">
          <p className="text-base text-[#737373] font-light max-w-md text-balance">
            Try the product, or read the code, spec and benchmarks behind it.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <PrimaryLink href={SITE}>LIVE SITE</PrimaryLink>
            <GhostLink href={REPO}>CODE</GhostLink>
          </div>
        </section>
      </main>
    </div>
  );
}

function PrimaryLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="flex items-center gap-2 text-sm text-[#050505] bg-[#ededed] hover:bg-white transition-colors px-6 py-3 rounded-full font-medium"
    >
      {children} <ArrowUpRight className="w-4 h-4" />
    </a>
  );
}

function GhostLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="flex items-center gap-2 text-sm text-white hover:text-white/70 transition-colors bg-white/5 border border-white/10 hover:bg-white/10 px-6 py-3 rounded-full"
    >
      {children} <ArrowUpRight className="w-4 h-4" />
    </a>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-[#0a0a0a] border border-white/5 rounded-3xl p-8">
      <h3 className="text-lg text-[#ededed] font-medium mb-4">{title}</h3>
      <p className="text-sm text-[#a3a3a3] font-light leading-relaxed">
        {children}
      </p>
    </div>
  );
}

function SectionLabel({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-center justify-center gap-4 mb-12">
      <div className="h-px w-8 bg-gradient-to-l from-white/20 to-transparent hidden sm:block" />
      <span className="text-[10px] font-mono text-[#555] tracking-widest">
        {number}
      </span>
      <div className="h-px w-4 bg-white/10" />
      <h2
        className="text-xs font-medium text-[#ededed] tracking-widest uppercase"
        style={{ fontFamily: "var(--font-geist-mono, monospace)" }}
      >
        {title}
      </h2>
      <div className="h-px w-8 bg-gradient-to-r from-white/20 to-transparent hidden sm:block" />
    </div>
  );
}
