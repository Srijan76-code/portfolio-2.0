"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Image from "next/image";

const EXPERIENCES = [
  {
    company: "Mercor (Benchmark-backed)",
    url: "https://mercor.com/",
    type: "Contract",
    date: "October 2026 - Present",
    location: "San Francisco, California, US · Remote",
    roles: [
      {
        role: "AI Data Quality Reviewer",
        date: "November 2026 - Present",
        bullets: [
          "Evaluated 80+ expert coding tasks across 15+ stacks (Go, Swift, Kotlin, Laravel, AWS IAM, Postgres...) on an 18-point rubric.",
          "Verified results in 70% of reviews through tests, benchmarking, and AutoQC audits, catching hidden shortcuts and false claims.",
          "Coached writers with 172+ timestamped, actionable fixes, turning pre-planned or shallow work (68% of send-backs) into genuinely complex workflows.",
        ],
      },
      {
        role: "AI Trainer",
        date: "October 2026 - Present",
        bullets: [
          "Engineered 10+ multi-step professional workflows in RL environments for training advanced automation based AI agents.",
          "Created contextual demonstrations, teaching models application interactions, error recovery and complete professional workflows.",
          "Validated end-to-end execution, interaction sequences, and deliverables against strict agent evaluation guidelines.",
        ],
      },
    ],
    logoText: "M",
    logoImage: "/experience/mercor.svg",
  },
  {
    company: "Shipd by Datacurve (YC W24)",
    url: "https://shipd.ai/",
    type: "Contract",
    date: "July 2026 - September 2026",
    location: "San Francisco, Bay Area, US · Remote",
    roles: [
      {
        role: "Applied AI Engineer",
        date: "July 2026 - September 2026",
        bullets: [
          "Authored 17+ progressively difficult software-engineering tasks in Docker-based RL environments.",
          "Benchmarked six advanced coding agents per task, calibrating difficulty so at least one—but no more than half—succeeded.",
          "Built reproducible evaluation scenarios and validation suites for debugging, feature development, and code modifications.",
        ],
      },
    ],
    logoText: "S",
    logoImage: "/experience/shipd.png",
  },
  {
    company: "AfterQuery Experts (YC W25)",
    url: "https://experts.afterquery.com/",
    type: "Contract",
    date: "May 2026 - October 2026",
    location: "San Francisco, California, US · Remote",
    roles: [
      {
        role: "AI Engineer - Agentic Evaluation",
        date: "May 2026 - October 2026",
        bullets: [
          "Injected subtle, interconnected bugs into existing 12+ codebases to expose weaknesses in advanced AI coding agents.",
          "Crafted adversarial debugging scenarios in Python and TypeScript involving edge cases and hidden dependencies.",
          "Validated injected defects through reproducible tests and functional correctness criteria.",
        ],
      },
    ],
    logoText: "A",
    logoImage: "/experience/afterq.png",
  },
  {
    company: "Get Interview Confidence",
    url: "https://in.linkedin.com/company/get-inteview-confidence",
    type: "Internship",
    date: "March 2025 - June 2025",
    location: "Remote",
    roles: [
      {
        role: "FullStack Developer",
        date: "March 2025 - June 2025",
        bullets: [
          "Delivered 6+ full-stack features (linkedin based product) using Next.js, improving platform functionality and user experience.",
          "Shipped a production-ready LinkedIn-based platform within 3 months, delivering all planned core features.",
          "Mentored 5+ developers through code reviews and debugging, improving implementation quality and development practices.",
        ],
      },
    ],
    logoText: "G",
    logoImage: "/experience/gic.jpeg",
  },
];

export default function Experience() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end end"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      id="work"
      ref={containerRef}
      className="relative  bg-[#050505] py-30  px-6 md:px-20 selection:bg-blue-500/30 border-t border-white/5"
      style={{ fontFamily: "var(--font-figtree)" }}
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-16 pt-10"
        >
          <div className="h-[1px] w-12 bg-[#ededed]" />
          <span
            className="text-[10px] font-semibold tracking-[0.2em] text-[#ededed] uppercase"
            style={{ fontFamily: "var(--font-geist-mono, monospace)" }}
          >
            Experience
          </span>
        </motion.div>

        {/* Vertical Experience List with Timeline */}
        <div className="relative flex flex-col gap-12">
          {/* Static Timeline Background */}
          {/* <div className="absolute left-[19px] top-8 bottom-0 w-[2px] bg-white/5 rounded-full" /> */}

          {/* Animated Timeline Fill */}
          <motion.div
            style={{ scaleY, originY: 0 }}
            className="absolute left-[19px] top-8 bottom-0 w-[1px] bg-neutral-700  rounded-full z-0"
          />

          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, ease: "easeOut", delay: idx * 0.1 }}
              className="relative flex gap-6 group z-10"
            >
              {/* Logo */}
              <div className="z-10 w-10 h-10 shrink-0 rounded-xl bg-[#0a0a0a] flex items-center justify-center border border-white/10 text-[#ededed] font-medium text-lg overflow-hidden relative shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                {exp.logoImage ? (
                  <Image
                    src={exp.logoImage}
                    alt={`${exp.company} logo`}
                    fill
                    sizes="40px"
                    className={
                      exp.logoImage.endsWith(".svg")
                        ? "object-contain p-1 bg-[#e6e6e6]"
                        : "object-cover"
                    }
                  />
                ) : (
                  exp.logoText
                )}
              </div>

              {/* Content */}
              <div className="flex-1 pt-1 pb-4">
                {/* Top Row: Company & Date */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full">
                  <div className="flex items-center gap-2">
                    <a
                      href={exp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#ededed] text-sm font-medium tracking-wide hover:text-white transition-colors"
                    >
                      {exp.company}
                    </a>
                    <span className="text-[10px] font-medium bg-white/5 border border-white/5 text-[#a3a3a3] px-2 py-0.5 rounded-full whitespace-nowrap">
                      {exp.type}
                    </span>
                  </div>

                  {/* Horizontal Line Connector (Hidden on mobile) */}
                  <div className="hidden sm:flex   h-px w-full flex-1 flex-row gap-2 bg-gradient-to-r from-transparent via-transparent to-white/10 mx-4" />

                  <div
                    className="text-[#737373] text-xs font-light tracking-tight mt-1 sm:mt-0 whitespace-nowrap"
                    style={{ fontFamily: "var(--font-geist-mono, monospace)" }}
                  >
                    {exp.date}
                  </div>
                </div>

                {exp.roles.length === 1 ? (
                  <>
                    {/* Second Row: Role & Location */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full mt-1 mb-5">
                      <div className="text-[#a3a3a3] text-xs font-light">
                        {exp.roles[0].role}
                      </div>
                      <div className="text-[#737373] text-[11px] font-light mt-1 sm:mt-0">
                        {exp.location}
                      </div>
                    </div>
                    <Bullets bullets={exp.roles[0].bullets} />
                  </>
                ) : (
                  <>
                    {/* Second Row: Role count & Location */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full mt-1 mb-6">
                      <div className="text-[#a3a3a3] text-xs font-light">
                        {exp.roles.length} roles
                      </div>
                      <div className="text-[#737373] text-[11px] font-light mt-1 sm:mt-0">
                        {exp.location}
                      </div>
                    </div>

                    {/* Roles, LinkedIn-style */}
                    <div className="relative flex flex-col gap-8 pl-5 border-l border-white/10">
                      {exp.roles.map((r) => (
                        <div key={r.role} className="relative">
                          <div className="absolute -left-[24.5px] top-[5px] h-2 w-2 rounded-full bg-[#555] ring-4 ring-[#050505]" />
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full mb-4">
                            <div className="text-[#ededed] text-[13px] font-medium">
                              {r.role}
                            </div>
                            <div
                              className="text-[#737373] text-xs font-light tracking-tight mt-1 sm:mt-0 whitespace-nowrap"
                              style={{ fontFamily: "var(--font-geist-mono, monospace)" }}
                            >
                              {r.date}
                            </div>
                          </div>
                          <Bullets bullets={r.bullets} />
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Bullets({ bullets }: { bullets: string[] }) {
  return (
    <ul className="space-y-2.5">
      {bullets.map((b, i) => (
        <li
          key={i}
          className="flex items-start gap-2.5 text-[13px] font-light text-[#a3a3a3] leading-relaxed"
        >
          <div className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#333]" />
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}
