"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Image from "next/image";

const NOW_PROJECT = {
  id: "reach",
  title: "REACH AI",
  subtitle: "Agentic Influencer Marketing Platform",
  description:
    "An agentic influencer marketing platform that finds creators across YouTube, X, Instagram and LinkedIn, runs Gmail outreach end to end, and plugs into any AI agent through MCP.",
  image: "/projects/reach-hero.webp",
  demo: "https://reach-ai-influencer-marketing.vercel.app/",
  github: "https://github.com/Srijan76-code/ReachAi-InfluencerMarketing",
  bullets: [
    "Parallelized influencer search across YouTube, X, Instagram and LinkedIn in LangGraph, cutting it from 4+ min to 10–30s.",
    "Automated Gmail outreach with Inngest workflows: pitches, follow-ups and replies to 40 creators/day at $0 data cost.",
    "Built an MCP server (16 tools) any agent adds in 1 command; Claude, ChatGPT or Cursor write pitches at $0 AI cost.",
  ],
};

export default function Projects() {
  const [activeId, setActiveId] = useState<string>("reach");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      id="reach"
      className="relative min-h-screen bg-[#050505]  px-6 md:px-20 selection:bg-blue-500/30 overflow-hidden"
      style={{ fontFamily: "var(--font-figtree)" }}
    >
      <div className="max-w-[1000px] mx-auto relative z-10">
        {/* The Timeline Container */}
        <div className="relative">
          {/* NOW: REACH AI (Hero Project - Awwwards Style Editorial) */}
          <motion.div
            id="reach-section"
            className=" py-30 mb-24 border-y border-white/[0.05] relative scroll-mt-24 transition-all duration-700 ease-out origin-left"
            style={{
              opacity: (
                hoveredId !== null
                  ? hoveredId === NOW_PROJECT.id
                  : activeId === NOW_PROJECT.id
              )
                ? 1
                : 0.3,
              filter: (
                hoveredId !== null
                  ? hoveredId === NOW_PROJECT.id
                  : activeId === NOW_PROJECT.id
              )
                ? "blur(0px)"
                : "blur(4px)",
              transform: (
                hoveredId !== null
                  ? hoveredId === NOW_PROJECT.id
                  : activeId === NOW_PROJECT.id
              )
                ? "scale(1)"
                : "scale(0.98)",
            }}
            onViewportEnter={() => setActiveId(NOW_PROJECT.id)}
            viewport={{ amount: 0.3, margin: "-20% 0px -20% 0px" }}
            onMouseEnter={() => setHoveredId(NOW_PROJECT.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            {/* Section Label */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-16 pt-10"
            >
              <div className="h-[1px] w-12 bg-[#ededed]" />
              <span
                className="text-[10px] font-semibold tracking-[0.3em] text-[#ededed] uppercase"
                style={{ fontFamily: "var(--font-geist-mono, monospace)" }}
              >
                Currently Building
              </span>
            </motion.div>

            <div className="flex flex-col gap-16">
              {/* Typography & Details Grid */}
              <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-20 ">
                {/* Left: Huge Title & Intro */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
                  className="flex-1 max-w-2xl"
                >
                  <h3
                    className="text-6xl md:text-8xl font-semibold text-white tracking-tighter mb-6 leading-none"
                    style={{
                      fontFamily: "var(--font-heading, var(--font-figtree))",
                    }}
                  >
                    {NOW_PROJECT.title}
                  </h3>
                  <p className="text-[15px] md:text-[15px] font-light text-[#a3a3a3] leading-relaxed mb-10 text-balance max-w-[480px]">
                    {NOW_PROJECT.description}
                  </p>

                  {/* Action Links */}
                  <div className="flex flex-wrap items-center gap-6 md:gap-8">
                    <a
                      href="/projects/reach"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 px-6 py-3 bg-white/90 text-black text-[11px] font-semibold tracking-widest uppercase hover:bg-white transition-colors rounded-sm"
                    >
                      View Engineering Log
                      <svg
                        className="w-3.5 h-3.5 transform transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="7" y1="17" x2="17" y2="7"></line>
                        <polyline points="7 7 17 7 17 17"></polyline>
                      </svg>
                    </a>

                    <a
                      href={NOW_PROJECT.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-[13px] font-medium tracking-wide text-white hover:text-[#a3a3a3] transition-colors "
                    >
                      <svg
                        className="w-4 h-4"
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
                      Live Demo
                    </a>

                    <a
                      href={NOW_PROJECT.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-[13px] font-medium tracking-wide text-white hover:text-[#a3a3a3] transition-colors "
                    >
                      <svg
                        className="w-4 h-4"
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
                      View Code
                    </a>
                  </div>
                </motion.div>

                {/* Right: Technical Focus (Numbered List) */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.8,
                    ease: [0.25, 0.1, 0.25, 1],
                    delay: 0.2,
                  }}
                  className="w-full lg:w-[320px] shrink-0 pt-4"
                >
                  <span
                    className="text-[10px] font-medium text-[#555] tracking-widest uppercase block mb-6"
                    style={{ fontFamily: "var(--font-geist-mono, monospace)" }}
                  >
                    What I Built
                  </span>
                  <ul className="flex flex-col gap-5">
                    {NOW_PROJECT.bullets.map((b, i) => (
                      <li
                        key={i}
                        className="flex gap-4 text-[13px] font-light text-[#737373] leading-relaxed border-b border-white/[0.03] pb-5 last:border-0 last:pb-0"
                      >
                        <span
                          className="text-[#333] font-medium"
                          style={{
                            fontFamily: "var(--font-geist-mono, monospace)",
                          }}
                        >
                          0{i + 1}
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>

              {/* Cinematic Image Container */}
              {NOW_PROJECT.image && (
                <motion.div
                  initial={{ filter: "blur(10px)", opacity: 0, y: 15 }}
                  whileInView={{ filter: "blur(0px)", opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
                  className="relative w-full aspect-[16/9] md:aspect-[2.3/1] overflow-hidden bg-[#050505] rounded-none md:rounded-xl group mt-8"
                >
                  <Image
                    src={NOW_PROJECT.image}
                    alt={NOW_PROJECT.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 800px"
                    className="object-cover opacity-80 transition-all duration-[1.5s] ease-out group-hover:scale-[1.03] group-hover:opacity-100"
                  />
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
