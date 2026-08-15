"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const PROJECTS = [
  {
    id: "haven",
    title: "Haven",
    description:
      "College-exclusive dating platform with profile discovery and engagement-focused social features.",
    year: "2024",
    link: "https://haven.singles/",
    github: "https://github.com/Srijan76-code/dating-app",
    image: "/projects/project3.png",
    size: "small",
    tech: ["Next.js", "Prisma", "PostgreSQL", "Cloudinary"],
    bullets: [
      "Sustained 100+ active users over multiple months.",
      "Achieved 17,000+ Instagram views in one month, driving organic traffic and user sign-ups.",
    ],
  },
  {
    id: "vyne",
    title: "VYNE",
    description:
      "AI Website Builder that converts natural-language prompts into complete full-stack websites and deploys them.",
    year: "2024",
    link: "https://vyne-ai-seven.vercel.app/",
    github: "https://github.com/Srijan76-code/vyne-ai",
    image: "/projects/vyne.png",
    size: "medium",
    tech: ["Next.js", "Node.js", "Prisma", "Gemini 2.5 Pro"],
  },
  {
    id: "project-el",
    title: "Project EL",
    description:
      "Web3 / decentralized platform exploring systems beyond conventional CRUD applications.",
    year: "2024",
    github: "https://github.com/Srijan76-code/project_el",
    image: "/projects/project-el.png",
    size: "small",
    tech: ["Web3", "Next.js"],
  },
  {
    id: "retain",
    title: "Retain AI",
    description:
      "A LangGraph pipeline that turns a customer CSV into a 30-60-90 retention playbook.",
    year: "2025",
    link: "https://retain-ai-pi.vercel.app/",
    github: "https://github.com/Srijan76-code/Retain_AI",
    image: "/projects/retain.png",
    size: "medium",
    tech: ["LangGraph", "FastAPI", "Next.js", "RAG"],
    bullets: [
      "CSV → Survival analysis → RAG-grounded diagnosis → Strategy agents",
      "Simulated playbook streamed live over SSE",
    ],
  },
  {
    id: "reach",
    title: "Reach AI",
    description:
      "End-to-End Influencer Marketing Automation via an intelligent LangGraph pipeline.",
    year: "2025",
    github: "https://github.com/Srijan76-code/ReachAi-InfluencerMarketing",
    image: "/projects/reach.png",
    size: "large",
    tech: ["Python", "LangGraph", "Next.js", "Gemini 2.5 Flash"],
    bullets: [
      "Built a pipeline with campaign understanding, search, filtering, enrichment, and semantic processing",
      "Optimized inference cost from ~$5 to $0.04/run",
      "Reduced execution latency by 60%+",
    ],
    stats: [
      { label: "Cost/Run", value: "$5 → $0.04" },
      { label: "Latency", value: "-60%" },
    ],
  },
  {
    id: "orbyt",
    title: "Orbyt",
    description:
      "Unified API gateway for multiple AI providers (OpenAI, Gemini, Claude) with structured documentation, failover, and observability.",
    year: "Feb 2026",
    link: "https://openrouter-clone-dashboard.vercel.app/",
    github: "https://github.com/Srijan76-code/openrouter-clone",
    image: "/projects/project2.png",
    size: "large",
    tech: ["TypeScript", "Node.js", "PostgreSQL", "Prisma"],
    bullets: [
      "Implemented failover + load balancing across models to ensure reliability",
      "Designed tracing system for request debugging, performance monitoring, and observability",
    ],
  },
  {
    id: "nextflow",
    title: "NextFlow",
    description:
      "Visual AI Workflow Builder — a multimodal workflow engine combining text, image, and video pipelines into unified AI execution graphs.",
    year: "Apr 2026",
    link: "https://nextflow-main.vercel.app/",
    github: "https://github.com/Srijan76-code/nextflow-main",
    image: "/projects/project1.png",
    size: "xlarge",
    tech: ["Next.js", "React Flow", "Prisma", "Gemini", "Trigger.dev"],
    bullets: [
      "Designed parallel execution + selective recomputation system, reducing latency and compute cost",
      "Implemented workflow versioning, logs, and execution tracing for debugging and production reliability",
    ],
  },
  {
    id: "devin",
    title: "DEVIN",
    description:
      "Building the infrastructure layer where humans and autonomous AI coding agents collaborate to build software in a unified cloud environment.",
    year: "NOW",
    image: "/projects/devin.png",
    size: "hero",
    tech: ["Next.js", "Docker", "Node.js", "Cloud Infrastructure"],
    bullets: [
      "Orchestrating isolated cloud development environments for agent execution.",
      "Designing access control, secrets management, and persistent runtime context.",
      "Moving agents from isolated laptop scripts into production-ready infrastructure.",
    ],
  },
];

function ProjectNode({ project, index }: { project: any; index: number }) {
  const hasImage = project.size !== "tiny" && project.image;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
      className="relative pl-8 md:pl-12 pb-20 last:pb-0 group"
    >
      {/* Timeline Line Segment */}
      <div className="absolute left-0 top-[24px] bottom-[-32px] w-[1px] bg-[#404040] group-last:bg-gradient-to-b group-last:from-[#404040] group-last:to-transparent" />

      {/* Timeline Node Dot */}
      <div className="absolute left-[-5px] top-[14px] w-2.5 h-2.5 rounded-full bg-[#050505] border border-[#404040] group-hover:bg-[#ededed] group-hover:border-[#ededed] transition-colors duration-300 shadow-[0_0_0_4px_#050505] z-10" />

      {/* Content Container */}
      <div className="flex flex-col gap-6">
        {/* Image Container */}
        {hasImage && (
          <div className="relative w-full max-w-2xl aspect-[16/9] rounded-xl overflow-hidden bg-[#0a0a0a] border border-white/[0.04] group/img">
            <motion.img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/img:scale-105 opacity-90 group-hover/img:opacity-100"
            />
          </div>
        )}

        {/* Header Row: Title --- Date & Links */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full max-w-2xl gap-2 sm:gap-4">
          <div className="flex items-center gap-4 flex-1">
            <h3 className="text-[#ededed] text-base font-medium tracking-wide whitespace-nowrap">
              {project.title}
            </h3>
            {/* The connecting horizontal line */}
            <div className="hidden sm:block h-[1px] flex-1 bg-gradient-to-r from-white/[0.08] via-white/[0.04] to-transparent" />
          </div>

          <div className="flex items-center gap-4 shrink-0 mt-1 sm:mt-0">
            <span
              className="text-[#555] text-xs font-light tracking-tight"
              style={{ fontFamily: "var(--font-geist-mono, monospace)" }}
            >
              {project.year}
            </span>
            <div className="flex items-center gap-3">
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-light text-[#777] hover:text-[#ededed] transition-colors flex items-center gap-1.5"
                >
                  <svg
                    className="w-3.5 h-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17L17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                  Live
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-light text-[#777] hover:text-[#ededed] transition-colors flex items-center gap-1.5"
                >
                  <svg
                    className="w-3.5 h-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                  Code
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-[12px] font-light text-[#a3a3a3] leading-relaxed max-w-2xl">
          {project.description}
        </p>

        {/* Text Details */}
        <div className="max-w-2xl">
          {/* Stats Callouts */}
          {project.stats && (
            <div className="flex gap-6 mt-1 mb-2">
              {project.stats.map((stat: any, i: number) => (
                <div
                  key={i}
                  className="flex flex-col border-l border-white/10 pl-3"
                >
                  <span className="text-[10px] text-[#555] uppercase tracking-wider">
                    {stat.label}
                  </span>
                  <span className="text-sm text-[#ededed] font-medium">
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Bullets */}
          {project.bullets && (
            <ul className="mt-1 space-y-2">
              {project.bullets.map((b: string, i: number) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-[13px] font-light text-[#737373] leading-relaxed"
                >
                  <div className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#333]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Tech Pills */}
          {project.tech && (
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((t: string, i: number) => (
                <span
                  key={i}
                  className="text-[11px] font-light text-[#737373] bg-white/[0.02] border border-white/[0.05] px-3 py-1 rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function BuildJourney() {
  const [activeId, setActiveId] = useState<string>("vyne");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      className="relative min-h-screen bg-[#050505] px-6 md:px-20 selection:bg-blue-500/30 overflow-hidden pt-20"
      style={{ fontFamily: "var(--font-figtree)" }}
    >
      <div className="max-w-[900px] mx-auto relative z-10">
        {/* Navigation / Back to Home */}
        <div className="mb-16">
          <Link
            href="/#devin"
            className="inline-flex items-center gap-2 text-sm text-[#737373] hover:text-[#ededed] transition-colors"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back to Home
          </Link>
        </div>

        {/* Header */}
        <div className="flex flex-col gap-2 mb-24">
          <span
            className="text-5xl md:text-7xl font-semibold tracking-tight text-[#ededed]"
            style={{ fontFamily: "var(--font-heading, var(--font-figtree))" }}
          >
            Build Journey
          </span>
          <span className="text-sm font-light text-[#a3a3a3]">
            A chronological timeline of how my engineering evolved.
          </span>
        </div>

        {/* Map Projects */}
        <div className="relative">
          <div className="flex flex-col gap-24 mb-36 max-w-[900px] mx-auto">
            {PROJECTS.map((project, pIdx) => {
              const isFocused =
                hoveredId !== null
                  ? hoveredId === project.id
                  : activeId === project.id;

              return (
                <motion.div
                  key={project.id}
                  className="transition-all duration-700 ease-out origin-left"
                  style={{
                    opacity: isFocused ? 1 : 0.3,
                    filter: isFocused ? "blur(0px)" : "blur(4px)",
                    transform: isFocused ? "scale(1)" : "scale(0.98)",
                  }}
                  onViewportEnter={() => setActiveId(project.id)}
                  viewport={{ amount: 0.5, margin: "-20% 0px -20% 0px" }}
                  onMouseEnter={() => setHoveredId(project.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <ProjectNode project={project} index={pIdx} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
