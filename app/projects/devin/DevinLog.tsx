"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import MermaidDiagram from "../_components/MermaidDiagram";

export default function DevinLog() {
  return (
    <div className="bg-[#050505] min-h-screen text-[#ededed] pb-40 selection:bg-white/10" style={{ fontFamily: "var(--font-figtree, sans-serif)" }}>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/80 backdrop-blur-md border-b border-white/[0.05]">
        <div className="max-w-[1000px] mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="text-[13px] text-[#a3a3a3] hover:text-white transition-colors flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <span className="text-[11px] font-mono tracking-widest text-[#555] uppercase">
            Live Engineering Log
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
          <h1 className="text-6xl sm:text-8xl font-medium tracking-tight">DEVIN</h1>
          <h2 className="text-xl sm:text-2xl text-[#a3a3a3] font-light">Cloud AI Workspace for Teams</h2>
          <p className="text-md sm:text-xl text-[#737373] font-light leading-relaxed max-w-2xl text-balance mt-4">
            A cloud workspace where software teams work alongside autonomous AI coding agents.
          </p>
          
          <div className="flex flex-wrap items-center gap-6 mt-8">
            <span className="text-[11px] font-medium tracking-widest text-[#555] uppercase border border-white/[0.05] bg-[#0a0a0a] px-3 py-1.5 rounded-full" style={{ fontFamily: "var(--font-geist-mono, monospace)" }}>
              AI INFRASTRUCTURE &middot; DEVELOPER TOOLS &middot; SYSTEMS
            </span>
          </div>

          <div className="mt-12 w-full max-w-md bg-[#0a0a0a] border border-white/[0.05] p-6 rounded-2xl">
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-mono text-[#737373] uppercase tracking-widest">Progress</span>
              <span className="text-xs font-mono text-[#ededed]">30%</span>
            </div>
            <div className="text-[#ededed] font-mono text-sm tracking-widest mb-4">
              ██████░░░░░░░░░░░░
            </div>
            <span className="text-[10px] font-mono text-[#555] uppercase tracking-wider">
              ARCHITECTURE + CORE SYSTEMS IN PROGRESS
            </span>
          </div>
        </motion.section>


        {/* 02 — CURRENT MOCKUP */}
        <section className="mb-40 relative">
          <SectionLabel number="02" title="The product I'm building" />
          
          <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 bg-[#0a0a0a] shadow-2xl">
            {/* Browser top bar simulation */}
            <div className="h-10 border-b border-white/10 bg-[#050505] flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/30" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/30" />
              <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/30" />
            </div>
            {/* Mockup Fallback (Iframe blocked by X-Frame-Options) */}
            <a 
              href="https://agent-studio-150.preview.emergentagent.com/workspace" 
              target="_blank" 
              rel="noreferrer"
              className="block w-full h-[calc(100%-2.5rem)] relative group overflow-hidden bg-[#050505]"
            >
              <Image 
                src="/devin/image.png"
                alt="Devin Workspace Mockup"
                fill
                priority={true}
                sizes="(max-width: 1000px) 100vw, 1000px"
                className="object-cover object-top opacity-90 transition-all duration-700 group-hover:scale-[1.02] group-hover:opacity-60"
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/20">
                <span className="flex items-center gap-2 text-xs text-[#050505] bg-[#ededed] px-8 py-4 rounded-full font-semibold tracking-widest uppercase shadow-2xl scale-95 group-hover:scale-100 transition-transform duration-500">
                  Launch Interactive Mockup <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </a>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mt-8 gap-6">
            <div className="max-w-xl">
              <p className="text-base text-[#a3a3a3] font-light leading-relaxed">
                Working mockup of the workspace. The interface will continue to change as the architecture develops.
              </p>
              <span className="inline-block mt-3 text-[10px] font-mono text-[#737373] tracking-widest uppercase border border-[#737373]/30 px-2 py-1 rounded">
                WORKING MOCKUP &middot; NOT FINAL UI
              </span>
            </div>
            
            <a 
              href="https://agent-studio-150.preview.emergentagent.com/workspace" 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center justify-center gap-2 text-sm text-[#050505] bg-[#ededed] hover:bg-white transition-colors px-8 py-4 rounded-full shrink-0 font-medium"
            >
              EXPLORE MOCKUP <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </section>


        {/* 03 — THE IDEA */}
        <section className="mb-40">
          <SectionLabel number="03" title="The Idea" />
          <MermaidDiagram chart={`
            flowchart LR
                O[Organization] --> P[Project]
                P --> R[Repository]
                R --> T[Task]
                T --> H[Human]
                T --> A[AI Agent]
                T --> S[Sandbox]
                T --> E[Evaluation]
                T --> PR[PR]
          `} />
          <p className="mt-8 text-xl text-[#a3a3a3] font-light text-center max-w-2xl mx-auto text-balance">
            A team creates a task, assigns humans and agents, gives agents a secure workspace, and reviews the resulting work.
          </p>
        </section>


        {/* 04 — ARCHITECTURE IN PROGRESS */}
        <section className="mb-40">
          <SectionLabel number="04" title="How I'm designing it" />
          
          <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#0a0a0a] mb-12">
            <Image 
              src="/devin/architecture.png" 
              alt="Architecture Tldraw" 
              width={1600} 
              height={900} 
              className="w-full h-auto opacity-90"
            />
          </div>

          <span className="text-[10px] font-mono tracking-widest text-[#555] uppercase block mb-4 text-center">
            SIMPLIFIED SYSTEM VIEW
          </span>
          <MermaidDiagram chart={`
            flowchart LR
                U[User] --> FE[Next.js]
                FE --> CP[Control Plane]
                CP --> Q[Job / Event Layer]
                Q --> SB[Isolated Sandbox]
                SB --> AG[Agent Process]
                AG --> LLM[LLM / Tools]
                CP --> DB[(PostgreSQL)]
                AG --> OBS[Observability]
                AG --> EV[Evaluation]
          `} />

          <div className="flex flex-col sm:flex-row justify-between items-center mt-12 gap-6 bg-[#0a0a0a] border border-white/5 p-8 rounded-2xl">
            <p className="text-base text-[#a3a3a3] font-light max-w-lg text-balance">
              The detailed architecture is still evolving. The Tldraw board shows the current design exploration.
            </p>
            <a 
              href="https://www.tldraw.com/p/Iuw6Ov_ftyPQCTZPbHkik?d=v-1711.-2432.10903.8000.page&utm_source=chatgpt.com" 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center justify-center gap-2 text-sm text-[#ededed] bg-white/5 border border-white/10 hover:bg-white/10 transition-colors px-6 py-3 rounded-full shrink-0"
            >
              VIEW FULL ARCHITECTURE <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </section>


        {/* 05 — CURRENT PROBLEMS */}
        <section className="mb-40">
          <SectionLabel number="05" title="What I'm solving right now" />
          <p className="text-[#737373] text-sm mb-12 font-light">
            There will be more problems as the system grows. These are the ones I'm working through now.
          </p>

          <div className="flex flex-col gap-12">
            {/* Prob 1 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-[#0a0a0a] p-8 rounded-3xl border border-white/5">
              <div>
                <span className="text-[10px] text-[#555] font-mono tracking-widest uppercase mb-4 block">01 — Sandbox communication</span>
                <p className="text-lg text-[#ededed] font-light leading-relaxed">
                  How should the backend communicate with a long-running agent inside an isolated sandbox while keeping the frontend updated?
                </p>
              </div>
              <MermaidDiagram chart={`
                flowchart LR
                    FE[Frontend] <--> API[Backend]
                    API <--> SB[Sandbox]
                    SB --> AG[Agent]
                    AG --> OUT[Stream]
                    OUT --> FE
              `} />
            </div>

            {/* Prob 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-[#0a0a0a] p-8 rounded-3xl border border-white/5">
              <div>
                <span className="text-[10px] text-[#555] font-mono tracking-widest uppercase mb-4 block">02 — Collaboration</span>
                <p className="text-lg text-[#ededed] font-light leading-relaxed">
                  How should humans and multiple AI agents work around the same task while keeping context, ownership, and permissions clear?
                </p>
              </div>
              <MermaidDiagram chart={`
                flowchart TD
                    T[Task] --> H[Human]
                    T --> A1[Agent]
                    T --> A2[Agent]
                    T --> C[Shared Context]
                    T --> P[Permissions]
              `} />
            </div>

            {/* Prob 3 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-[#0a0a0a] p-8 rounded-3xl border border-white/5">
              <div>
                <span className="text-[10px] text-[#555] font-mono tracking-widest uppercase mb-4 block">03 — Sandbox capabilities</span>
                <p className="text-lg text-[#ededed] font-light leading-relaxed mb-6">
                  What should the agent's cloud computer provide, and where do the sandbox's limits affect the architecture?
                </p>
                <div className="flex flex-wrap gap-2">
                  {["FILESYSTEM", "TERMINAL", "PROCESSES", "GIT", "BUILD", "TEST", "NETWORK", "PERSISTENCE"].map(l => (
                    <span key={l} className="text-[10px] font-mono text-[#a3a3a3] border border-white/10 px-2 py-1 rounded bg-[#050505]">
                      {l}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-center h-full">
                <a 
                  href="https://www.tldraw.com/p/pmn957Cv2r9s3UjM0iHXD?d=v-2394.-1862.7023.4409.page&utm_source=chatgpt.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex flex-col items-center gap-3 group"
                >
                  <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                    <ExternalLink className="w-6 h-6 text-[#737373] group-hover:text-white transition-colors" />
                  </div>
                  <span className="text-[11px] font-mono tracking-widest text-[#737373] group-hover:text-white transition-colors">
                    DETAILED EXPLORATION
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>


        {/* 06 — FROM PROBLEM -> SOLUTION */}
        <section className="mb-40">
          <SectionLabel number="06" title="Problem → Exploration → Current Direction" />
          
          <div className="w-full border border-white/[0.05] rounded-2xl overflow-hidden bg-[#0a0a0a]">
            <div className="grid grid-cols-2 border-b border-white/[0.05] bg-[#050505]/50">
              <div className="p-6 text-[10px] font-mono text-[#555] uppercase tracking-widest">Current Problem</div>
              <div className="p-6 text-[10px] font-mono text-[#555] uppercase tracking-widest border-l border-white/[0.05]">Current Direction</div>
            </div>
            
            <div className="grid grid-cols-2 border-b border-white/[0.02]">
              <div className="p-6 text-sm text-[#ededed] font-light">Sandbox ↔ backend communication</div>
              <div className="p-6 text-sm text-[#a3a3a3] font-light border-l border-white/[0.02]">Persistent connection + streaming design</div>
            </div>
            
            <div className="grid grid-cols-2 border-b border-white/[0.02]">
              <div className="p-6 text-sm text-[#ededed] font-light">Human + agent collaboration</div>
              <div className="p-6 text-sm text-[#a3a3a3] font-light border-l border-white/[0.02]">Task-centered collaboration model</div>
            </div>
            
            <div className="grid grid-cols-2">
              <div className="p-6 text-sm text-[#ededed] font-light">Sandbox limitations</div>
              <div className="p-6 text-sm text-[#a3a3a3] font-light border-l border-white/[0.02]">Sandbox abstraction + defined execution boundary</div>
            </div>
          </div>
        </section>


        {/* 07 — TLDRAW DESIGN WORK */}
        <section className="mb-40">
          <SectionLabel number="07" title="Thinking through the system" />
          
          {/* Horizontal Gallery */}
          <div className="flex overflow-x-auto pb-8 gap-6 snap-x hide-scrollbar">
            
            <div className="w-[85vw] sm:w-[600px] shrink-0 snap-center bg-[#0a0a0a] border border-white/5 rounded-3xl p-6 flex flex-col justify-between">
              <div className="aspect-[4/3] w-full bg-[#111] rounded-2xl border border-white/5 flex items-center justify-center overflow-hidden relative">
                {/* Simulated Tldraw board iframe for problems */}
                <iframe src="https://www.tldraw.com/p/pmn957Cv2r9s3UjM0iHXD?theme=dark" className="w-full h-full opacity-80 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent pointer-events-none" />
              </div>
              <div className="flex justify-between items-end mt-6">
                <div>
                  <h3 className="text-lg text-[#ededed] font-medium">Problem exploration</h3>
                  <span className="text-[10px] font-mono text-[#737373] tracking-widest mt-1 block">CURRENT QUESTIONS</span>
                </div>
                <a href="https://www.tldraw.com/p/pmn957Cv2r9s3UjM0iHXD" target="_blank" rel="noreferrer" className="text-xs text-black bg-[#ededed] px-4 py-2 rounded-full font-medium hover:bg-white transition-colors">
                  OPEN BOARD ↗
                </a>
              </div>
            </div>

            <div className="w-[85vw] sm:w-[600px] shrink-0 snap-center bg-[#0a0a0a] border border-white/5 rounded-3xl p-6 flex flex-col justify-between">
              <div className="aspect-[4/3] w-full bg-[#111] rounded-2xl border border-white/5 flex items-center justify-center overflow-hidden relative">
                 {/* Re-use architecture image crop visually or iframe */}
                 <iframe src="https://www.tldraw.com/p/Iuw6Ov_ftyPQCTZPbHkik?d=v-2631.-2432.12743.8000.page" className="w-full h-full opacity-80 pointer-events-none" />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent pointer-events-none" />
              </div>
              <div className="flex justify-between items-end mt-6">
                <div>
                  <h3 className="text-lg text-[#ededed] font-medium">Architecture</h3>
                  <span className="text-[10px] font-mono text-[#737373] tracking-widest mt-1 block">CURRENT ARCHITECTURE</span>
                </div>
                <a href="https://www.tldraw.com/p/Iuw6Ov_ftyPQCTZPbHkik?d=v-2631.-2432.12743.8000.page" target="_blank" rel="noreferrer" className="text-xs text-black bg-[#ededed] px-4 py-2 rounded-full font-medium hover:bg-white transition-colors">
                  OPEN BOARD ↗
                </a>
              </div>
            </div>
          </div>
        </section>


        {/* 08 — SYSTEM LAYERS */}
        <section className="mb-40">
          <SectionLabel number="08" title="System Layers" />
          <div className="bg-[#050505] border border-white/10 rounded-3xl p-8 sm:p-16 flex flex-col items-center justify-center text-[#ededed]">
            <pre className="text-[10px] sm:text-xs leading-tight font-mono text-[#a3a3a3] mb-12 overflow-x-auto w-full text-center whitespace-pre text-left max-w-fit mx-auto">
{`┌──────────────────────────────┐
│       CONTROL PLANE          │
│   Organizations · Tasks      │
│   Permissions · State        │
└──────────────┬───────────────┘
               ↓                
┌──────────────────────────────┐
│       ORCHESTRATION          │
│   Jobs · Agent lifecycle     │
└──────────────┬───────────────┘
               ↓                
┌──────────────────────────────┐
│       AGENT RUNTIME          │
│  Planning · Tools · State    │
└──────────────┬───────────────┘
               ↓                
┌──────────────────────────────┐
│          SANDBOX             │
│ Filesystem · Terminal · Git  │
└──────────────────────────────┘`}
            </pre>
            <p className="text-[#a3a3a3] font-light text-center text-balance max-w-lg">
              The separation keeps coordination outside the environment where untrusted code actually runs.
            </p>
          </div>
        </section>


        {/* 09 — DESIGN DECISIONS */}
        <section className="mb-40">
          <SectionLabel number="09" title="Design Decisions in Progress" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-[#0a0a0a] border border-white/5 p-6 rounded-2xl flex flex-col justify-between min-h-[200px]">
              <div>
                <h4 className="text-[#ededed] font-medium text-sm">Connection model</h4>
                <p className="text-[#737373] font-light text-[13px] mt-1">SSE vs WebSockets</p>
              </div>
              <div className="mt-8">
                <span className="text-[10px] font-mono bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 px-2 py-1 rounded">
                  EXPLORING
                </span>
              </div>
            </div>

            <div className="bg-[#0a0a0a] border border-white/5 p-6 rounded-2xl flex flex-col justify-between min-h-[200px]">
              <div>
                <h4 className="text-[#ededed] font-medium text-sm">Agent location</h4>
                <p className="text-[#737373] font-light text-[13px] mt-1">Outside sandbox vs Inside sandbox</p>
              </div>
              <div className="mt-8">
                <span className="text-[10px] font-mono bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-1 rounded">
                  CURRENT DIRECTION
                </span>
              </div>
            </div>

            <div className="bg-[#0a0a0a] border border-white/5 p-6 rounded-2xl flex flex-col justify-between min-h-[200px]">
              <div>
                <h4 className="text-[#ededed] font-medium text-sm">Execution coordination</h4>
                <p className="text-[#737373] font-light text-[13px] mt-1">Request lifecycle vs Long-running job</p>
              </div>
              <div className="mt-8">
                <span className="text-[10px] font-mono bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 px-2 py-1 rounded">
                  EXPLORING
                </span>
              </div>
            </div>

          </div>
        </section>


        {/* 10 — END-TO-END FLOW */}
        <section className="mb-40">
          <SectionLabel number="10" title="End-to-End Flow" />
          <div className="bg-[#0a0a0a] border border-white/5 p-8 rounded-3xl overflow-hidden">
            <MermaidDiagram chart={`
              flowchart TD
                  O[Organization] --> R[Repository]
                  R --> RC[Repository Context]
                  RC --> T[Task]
                  T --> H[Human]
                  T --> A[AI Agent]
                  A --> S[Isolated Sandbox]
                  S --> W[Agent Works]
                  W --> OBS[Observability]
                  W --> EV[Evaluation]
                  EV -->|Needs work| W
                  EV -->|Ready| HR[Human Review]
                  HR --> PR[Pull Request]
                  PR --> CI[CI]
                  CI --> M[Merge]
            `} />
          </div>
        </section>


        {/* 11 — WHAT COMES NEXT */}
        <section className="mb-40 flex flex-col items-center">
          <SectionLabel number="11" title="What's next" />
          <div className="flex flex-col items-center gap-2 mt-8 font-mono text-[11px] tracking-widest text-[#a3a3a3]">
            <span className="bg-white/10 text-white px-4 py-2 rounded border border-white/20 mb-2">CURRENT</span>
            <span className="text-[#555]">↓</span>
            <span>Sandbox Communication</span>
            <span className="text-[#555]">↓</span>
            <span>Agent Lifecycle</span>
            <span className="text-[#555]">↓</span>
            <span>Task + Collaboration</span>
            <span className="text-[#555]">↓</span>
            <span>Repository Context</span>
            <span className="text-[#555]">↓</span>
            <span>Evaluation</span>
            <span className="text-[#555]">↓</span>
            <span>Observability</span>
            <span className="text-[#555]">↓</span>
            <span>Security + Governance</span>
          </div>
        </section>


        {/* 12 — STATUS */}
        <section className="pt-32 pb-16 border-t border-white/[0.05] flex flex-col items-center text-center">
          <h2 className="text-sm font-mono tracking-widest text-[#ededed] mb-6 uppercase">
            DEVIN IS BEING BUILT
          </h2>
          
          <div className="flex flex-col items-center bg-[#0a0a0a] p-8 rounded-3xl border border-white/10 max-w-md w-full mb-12">
            <span className="text-3xl font-mono text-[#ededed] mb-2">30%</span>
            <div className="text-[#737373] font-mono text-sm tracking-widest mb-4">
              ██████░░░░░░░░░░░░
            </div>
            <span className="text-[10px] font-mono text-[#555] uppercase tracking-wider">
              ARCHITECTURE + CORE SYSTEMS
            </span>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4">
            <a href="https://agent-studio-150.preview.emergentagent.com/workspace" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-[#050505] bg-[#ededed] hover:bg-white transition-colors px-6 py-3 rounded-full font-medium">
              EXPLORE MOCKUP <ArrowUpRight className="w-4 h-4" />
            </a>
            <a href="https://www.tldraw.com/p/pmn957Cv2r9s3UjM0iHXD" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-white hover:text-white/70 transition-colors bg-white/5 border border-white/10 hover:bg-white/10 px-6 py-3 rounded-full">
              VIEW PROBLEMS <ArrowUpRight className="w-4 h-4" />
            </a>
            <a href="https://www.tldraw.com/p/Iuw6Ov_ftyPQCTZPbHkik" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-white hover:text-white/70 transition-colors bg-white/5 border border-white/10 hover:bg-white/10 px-6 py-3 rounded-full">
              VIEW ARCHITECTURE <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </section>

      </main>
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
