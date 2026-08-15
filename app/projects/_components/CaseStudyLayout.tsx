"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import MermaidDiagram from "./MermaidDiagram";
import { ArrowLeft, ArrowUpRight, Code2 } from "lucide-react";

export interface CaseStudyProps {
  hero: {
    title: string;
    description: string;
    category: string;
    year: string;
    role: string;
    githubLink?: string;
    liveLink?: string;
  };
  problem: React.ReactNode;
  howItWorks: {
    description?: React.ReactNode;
    mermaid: string;
  };
  architecture: {
    description?: React.ReactNode;
    mermaid: string;
  };
  engineeringProblems: {
    title: string;
    problem: string;
    solution: string;
    tradeoff?: string;
  }[];
  deepDive?: {
    title: string;
    mermaid: string;
    points: string[];
  };
  comparison?: {
    title: string;
    tableHeaders: string[];
    tableRows: string[][];
    chosen: string;
    reason: string;
  };
  results: {
    stats?: { label: string; value: string }[];
    bullets?: string[];
  };
  stack: string[];
  learnings: { title: string; description: string }[];
  nextProjectSlug?: string;
}

export default function CaseStudyLayout({ data }: { data: CaseStudyProps }) {
  return (
    <div className="bg-[#050505] min-h-screen text-[#ededed] pb-40" style={{ fontFamily: "var(--font-figtree)" }}>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/80 backdrop-blur-md border-b border-white/[0.05]">
        <div className="max-w-[800px] mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="text-[13px] text-[#a3a3a3] hover:text-white transition-colors flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </nav>

      <main className="max-w-[800px] mx-auto px-6 pt-32 sm:pt-40">
        {/* 01 HERO */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-32"
        >
          <div className="flex flex-col gap-6">
            <h1 className="text-5xl sm:text-7xl font-medium tracking-tight">
              {data.hero.title}
            </h1>
            <p className="text-xl sm:text-2xl text-[#a3a3a3] font-light leading-relaxed max-w-2xl text-balance">
              {data.hero.description}
            </p>
            
            <div className="flex flex-wrap items-center gap-6 mt-4">
              <span className="text-[11px] font-medium tracking-widest text-[#737373] uppercase" style={{ fontFamily: "var(--font-geist-mono, monospace)" }}>
                {data.hero.category} &middot; {data.hero.year} &middot; {data.hero.role}
              </span>
            </div>

            <div className="flex flex-wrap gap-4 mt-8 pt-8 border-t border-white/[0.05]">
              {data.hero.githubLink && (
                <a href={data.hero.githubLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-white hover:text-white/70 transition-colors bg-white/5 hover:bg-white/10 px-5 py-2.5 rounded-full">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  View Code
                </a>
              )}
              {data.hero.liveLink && (
                <a href={data.hero.liveLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-[#050505] bg-[#ededed] hover:bg-white transition-colors px-5 py-2.5 rounded-full">
                  Live Demo
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </motion.section>

        {/* 02 THE PROBLEM */}
        <section className="mb-32">
          <SectionLabel number="02" title="The Problem" />
          <div className="text-[15px] sm:text-base text-[#a3a3a3] leading-relaxed font-light space-y-4 max-w-2xl">
            {data.problem}
          </div>
        </section>

        {/* 03 HOW IT WORKS */}
        <section className="mb-32">
          <SectionLabel number="03" title="How It Works" />
          {data.howItWorks.description && (
            <div className="text-[15px] sm:text-base text-[#a3a3a3] leading-relaxed font-light mb-8 max-w-2xl">
              {data.howItWorks.description}
            </div>
          )}
          <MermaidDiagram chart={data.howItWorks.mermaid} />
        </section>

        {/* 04 SYSTEM ARCHITECTURE */}
        <section className="mb-32">
          <SectionLabel number="04" title="System Architecture" />
          {data.architecture.description && (
            <div className="text-[15px] sm:text-base text-[#a3a3a3] leading-relaxed font-light mb-8 max-w-2xl">
              {data.architecture.description}
            </div>
          )}
          <MermaidDiagram chart={data.architecture.mermaid} />
        </section>

        {/* 05 ENGINEERING PROBLEMS */}
        <section className="mb-32">
          <SectionLabel number="05" title="Engineering Problems" />
          <div className="flex flex-col gap-12">
            {data.engineeringProblems.map((ep, idx) => (
              <div key={idx} className="flex flex-col gap-4">
                <h3 className="text-xl text-[#ededed] font-medium">{ep.title}</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                  <div className="bg-[#0a0a0a] border border-white/[0.05] p-6 rounded-2xl">
                    <span className="text-[10px] text-[#737373] tracking-widest uppercase mb-3 block font-mono">Problem</span>
                    <p className="text-sm text-[#a3a3a3] font-light leading-relaxed text-balance">
                      {ep.problem}
                    </p>
                  </div>
                  
                  <div className="bg-[#050505] border border-white/[0.08] p-6 rounded-2xl">
                    <span className="text-[10px] text-[#ededed] tracking-widest uppercase mb-3 block font-mono">Solution</span>
                    <p className="text-sm text-[#ededed] font-light leading-relaxed text-balance">
                      {ep.solution}
                    </p>
                  </div>
                </div>

                {ep.tradeoff && (
                  <div className="mt-2 text-[13px] text-[#737373] font-light pl-4 border-l border-white/10">
                    <span className="font-medium text-[#a3a3a3]">Why this approach:</span> {ep.tradeoff}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 06 DEEP DIVE */}
        {data.deepDive && (
          <section className="mb-32">
            <SectionLabel number="06" title={`Deep Dive: ${data.deepDive.title}`} />
            <MermaidDiagram chart={data.deepDive.mermaid} />
            <div className="mt-8 flex flex-col gap-4 max-w-2xl">
              {data.deepDive.points.map((point, idx) => (
                <div key={idx} className="flex gap-4">
                  <span className="text-[#555] font-mono text-xs mt-1">0{idx + 1}</span>
                  <p className="text-[15px] text-[#a3a3a3] font-light leading-relaxed">{point}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 07 COMPARISON */}
        {data.comparison && (
          <section className="mb-32">
            <SectionLabel number="07" title={data.comparison.title} />
            <div className="w-full overflow-x-auto rounded-xl border border-white/[0.05]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#0a0a0a]">
                    {data.comparison.tableHeaders.map((h, i) => (
                      <th key={i} className="py-4 px-6 text-xs font-mono text-[#555] uppercase tracking-wider font-medium border-b border-white/[0.05]">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.comparison.tableRows.map((row, i) => (
                    <tr key={i} className="border-b border-white/[0.02] last:border-0 hover:bg-white/[0.02] transition-colors">
                      {row.map((cell, j) => (
                        <td key={j} className="py-4 px-6 text-sm text-[#a3a3a3] font-light">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 p-5 bg-[#0a0a0a] rounded-xl border border-white/[0.05]">
              <div className="text-sm">
                <span className="text-[#ededed] font-medium mr-2">Chosen: {data.comparison.chosen}</span>
                <span className="text-[#737373] font-light">&mdash; {data.comparison.reason}</span>
              </div>
            </div>
          </section>
        )}

        {/* 08 RESULTS */}
        <section className="mb-32">
          <SectionLabel number="08" title="Results" />
          
          {data.results.stats && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
              {data.results.stats.map((stat, idx) => (
                <div key={idx} className="p-6 bg-[#0a0a0a] rounded-2xl border border-white/[0.05] flex flex-col gap-2">
                  <span className="text-3xl sm:text-4xl font-medium tracking-tight text-[#ededed]">{stat.value}</span>
                  <span className="text-xs font-mono text-[#737373] uppercase tracking-widest">{stat.label}</span>
                </div>
              ))}
            </div>
          )}

          {data.results.bullets && (
            <ul className="flex flex-col gap-4">
              {data.results.bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-center gap-4 text-[#a3a3a3] font-light text-[15px]">
                  <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                  {bullet}
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* 09 STACK */}
        <section className="mb-32">
          <SectionLabel number="09" title="Tech Stack" />
          <div className="flex flex-wrap gap-2">
            {data.stack.map((tech, idx) => (
              <span key={idx} className="px-4 py-2 rounded-full bg-[#0a0a0a] border border-white/[0.05] text-[#a3a3a3] text-[13px]">
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* 10 LEARNINGS */}
        <section className="mb-32">
          <SectionLabel number="10" title="Learnings" />
          <div className="flex flex-col gap-8">
            {data.learnings.map((learning, idx) => (
              <div key={idx} className="flex flex-col gap-2 max-w-2xl">
                <h4 className="text-base font-medium text-[#ededed]">{learning.title}</h4>
                <p className="text-[15px] text-[#a3a3a3] font-light leading-relaxed">{learning.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 11 CTA */}
        <section className="pt-24 border-t border-white/[0.05] flex flex-col items-center text-center">
          <h2 className="text-3xl sm:text-4xl font-medium tracking-tight mb-10">
            Explore the source code.
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {data.hero.githubLink && (
              <a href={data.hero.githubLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-[#050505] bg-[#ededed] hover:bg-white transition-colors px-6 py-3 rounded-full">
                View Source <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
            {data.nextProjectSlug && (
              <Link href={`/projects/${data.nextProjectSlug}`} className="flex items-center gap-2 text-sm text-white hover:text-white/70 transition-colors bg-white/5 hover:bg-white/10 px-6 py-3 rounded-full">
                Next Project <ArrowLeft className="w-4 h-4 rotate-180" />
              </Link>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

function SectionLabel({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-center gap-4 mb-8">
      <span className="text-[11px] font-mono text-[#555] tracking-widest">{number}</span>
      <div className="h-px w-8 bg-white/10" />
      <h2 className="text-sm font-medium text-[#ededed] tracking-wider uppercase" style={{ fontFamily: "var(--font-geist-mono, monospace)" }}>
        {title}
      </h2>
    </div>
  );
}
