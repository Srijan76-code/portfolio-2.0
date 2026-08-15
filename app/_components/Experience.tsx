"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Image from "next/image";

const EXPERIENCES = [
  {
    company: "Shipd by Datacurve (YC W24)",
    url: "https://shipd.ai/",
    role: "AI Software Engineering Contributor",
    type: "Contract",
    date: "July 2026 - Present",
    location: "SF Bay Area - Remote",
    bullets: [
      "Worked with large open-source projects to create realistic software engineering challenges for AI coding agents (500+ GitHub stars).",
      "Designed coding challenges with automated tests, and reference solutions.",
      "Evaluated frontier AI coding agents on real-world debugging, feature implementation, and code reasoning tasks.",
    ],
    logoText: "S",
    logoImage: "/experience/shipd.png", // Add your image path here (e.g., "/logos/shipd.png")
  },
  {
    company: "AfterQuery Experts",
    url: "https://experts.afterquery.com/",
    role: "Software Engineering Expert",
    type: "Contract",
    date: "May 2026 - Present",
    location: "San Francisco, CA - Remote",
    bullets: [
      "Designed real-world software engineering tasks for evaluating frontier AI models.",
      "Created automated test suites and benchmarks to validate AI-generated code.",
      "Evaluated model outputs for correctness, reasoning, and software engineering quality.",
    ],
    logoText: "A",
    logoImage: "/experience/afterq.png", // Add your image path here
  },
  {
    company: "Get Interview Confidence",
    url: "https://in.linkedin.com/company/get-inteview-confidence",
    role: "Fullstack Developer",
    type: "Internship",
    date: "Apr 2025 - May 2025",
    location: "Remote Work",
    bullets: [
      "Led frontend development using Next.js, improving UI scalability and performance.",
      "Mentored peers via code reviews and debugging sessions.",
      "Delivered production-ready platform within 2-month deadline.",
    ],
    logoText: "G",
    logoImage: "/experience/gic.jpeg", // Add your image path here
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
            Recent Work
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
                    className="object-cover"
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

                {/* Second Row: Role & Location */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full mt-1 mb-5">
                  <div className="text-[#a3a3a3] text-xs font-light">
                    {exp.role}
                  </div>
                  <div className="text-[#737373] text-[11px] font-light mt-1 sm:mt-0">
                    {exp.location}
                  </div>
                </div>

                {/* Bullets */}
                <ul className="space-y-2.5">
                  {exp.bullets.map((b, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-[13px] font-light text-[#a3a3a3] leading-relaxed"
                    >
                      <div className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#333]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
