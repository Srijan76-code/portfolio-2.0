"use client";

import { useState, useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const FEATURED_PROJECTS = [
  {
    slug: "nextflow",
    title: "NextFlow",
    description:
      "Visual AI Workflow Builder — a DAG-based workflow engine that runs independent nodes concurrently.",
    tech: [
      "Next.js",
      "React Flow",
      "Prisma",
      "Gemini",
      "Stability AI",
      "Trigger.dev",
      "PostgreSQL",
    ],
    link: "https://nextflow-main.vercel.app/",
    github: "https://github.com/Srijan76-code/nextflow-main",
    image: "/projects/project1.png",
    year: "Apr 2026",
    bullets: [
      "Built a DAG-based workflow engine using Next.js, React Flow, and Trigger.dev, executing independent nodes concurrently.",
      "Implemented selective execution across 6 node types, rerunning selected nodes instead of the entire workflow.",
      "Added workflow versioning, PostgreSQL-backed execution history, and node-level logs for debugging.",
    ],
  },
  {
    slug: "orbyt",
    title: "Orbyt",
    description:
      "Unified AI API Gateway — 5+ SDKs behind one OpenAI-compatible endpoint, with dynamic routing and provider fallbacks.",
    tech: ["TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma", "Redis"],
    link: "https://openrouter-clone-dashboard.vercel.app/",
    github: "https://github.com/Srijan76-code/openrouter-clone",
    image: "/projects/project2.png",
    year: "Feb 2026",
    bullets: [
      "Architected a 4-service system in a 4-member team, building the gateway, primary backend, dashboard, and tracing interface.",
      "Built a unified API gateway using Node.js and TypeScript, providing 5+ SDKs behind one OpenAI-compatible endpoint.",
      "Implemented dynamic model routing, retries, and provider fallbacks, with Redis-backed API-key selection, and rate limiting.",
    ],
  },
  {
    slug: "haven",
    title: "Haven",
    description:
      "College-exclusive dating platform with profile discovery and engagement-focused social features.",
    tech: ["Next.js", "Prisma", "PostgreSQL", "Cloudinary"],
    link: "https://haven.singles/",
    github: "https://github.com/Srijan76-code/dating-app",
    image: "/projects/project3.png",
    year: "Sep 2025",
    bullets: [
      "Developed and launched a college-exclusive dating platform with profile discovery and engagement-focused social features.",
      "Sustained 100+ active users over multiple months.",
      "Achieved 17,000+ Instagram views in one month, driving organic traffic and user sign-ups.",
    ],
  },
];

function FeaturedCard({
  project,
  index,
}: {
  project: (typeof FEATURED_PROJECTS)[0];
  index: number;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.7,
        ease: [0.25, 0.1, 0.25, 1],
        delay: index * 0.15,
      }}
      className="group relative z-10"
    >
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative w-full"
      >
        <Link
        target="_blank"
          href={`/projects/${project.slug}`}
          className="relative w-full block group/link"
        >
        {/* Image Container */}
        <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-[#0e0e0e] border border-white/[0.04]">
          {/* Subtle inner glow on hover */}
          <motion.div
            className="absolute inset-0 rounded-2xl z-10 pointer-events-none"
            animate={{
              boxShadow: isHovered
                ? "inset 0 0 80px rgba(255,255,255,0.03)"
                : "inset 0 0 0px rgba(255,255,255,0)",
            }}
            transition={{ duration: 0.4 }}
          />

          {project.image ? (
            <Image
              src={project.image}
              alt={project.title}
              fill
              loading="lazy"
              quality={85}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 60vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:2rem_2rem]" />
            </div>
          )}

          {/* Hover Glass Overlay */}
          <div 
            className={`absolute inset-0 z-20 pointer-events-none transition-all duration-700 bg-black/40 backdrop-blur-md ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Hover Button */}
          <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
            <motion.div
              className="flex items-center gap-3 text-[#ededed] text-[11px] font-bold tracking-widest uppercase bg-[#050505] border border-white/5 px-8 py-4 rounded-md shadow-2xl"
              animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 15, scale: isHovered ? 1 : 0.95 }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            >
              View Case Study
              <svg 
                className="w-3.5 h-3.5" 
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
            </motion.div>
          </div>

          {/* Bottom gradient fade */}
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none" />
        </div>
      </Link>

        {/* Project Info */}
        <div className="mt-5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 px-1">
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h3 className="text-[#ededed] text-sm font-medium tracking-wide">
                {project.title}
              </h3>
              <div className="hidden sm:flex h-px flex-1 bg-gradient-to-r from-transparent via-transparent to-white/10" />
              <span
                className="text-[#555] text-[11px] font-light tracking-tight whitespace-nowrap"
                style={{ fontFamily: "var(--font-geist-mono, monospace)" }}
              >
                {project.year}
              </span>
            </div>
            <p className="mt-1.5 text-[13px] font-light text-[#777] leading-relaxed max-w-lg">
              {project.description}
            </p>
          </div>

          {/* Links */}
          <div className="flex items-center gap-3 sm:pt-0.5 shrink-0">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-light text-[#888] hover:text-[#ededed] transition-colors duration-200 flex items-center gap-1.5"
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              Live
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-light text-[#888] hover:text-[#ededed] transition-colors duration-200 flex items-center gap-1.5"
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              Code
            </a>
          </div>
        </div>

        {/* Bullets */}
        <ul className="mt-4 space-y-2 px-1">
          {project.bullets.map((b, i) => (
            <li
              key={i}
              className="flex items-start gap-2.5 text-[13px] font-light text-[#a3a3a3] leading-relaxed"
            >
              <div className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#333]" />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        {/* Tech Stack Pills */}
        <div className="mt-4 flex flex-wrap gap-2 px-1">
          {project.tech.map((t, i) => (
            <motion.span
              key={i}
              className="text-[10px] font-light text-[#666] bg-white/[0.03] border border-white/[0.05] px-2.5 py-1 rounded-full"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.08, duration: 0.4 }}
            >
              {t}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function FeaturedProjects() {
  const containerRef = useRef(null);

  // Track scroll progress for the SVG timeline
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 85%", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const clipPath = useTransform(
    smoothProgress,
    (val) => `inset(0 0 ${100 - val * 100}% 0)`,
  );

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative min-h-screen bg-[#050505] pb-32  px-6 md:px-20 selection:bg-blue-500/30"
      style={{ fontFamily: "var(--font-figtree)" }}
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-24 pt-10"
        >
          <div className="h-[1px] w-12 bg-[#ededed]" />
          <span
            className="text-[10px] font-semibold tracking-[0.2em] text-[#ededed] uppercase"
            style={{ fontFamily: "var(--font-figtree)" }}
          >
            Featured Projects
          </span>
        </motion.div>

        {/* Projects List - Staggered Layout */}
        <div className="relative flex flex-col gap-[10rem] md:gap-[15rem]">
          {/* SVG Animated Timeline connecting all projects (Curved S-shape in background) */}
          <div className="hidden md:block absolute inset-0 z-10 pointer-events-none">
            {/* Animated Solid Line (Revealed via Clip Path) */}
            <motion.div
              className="absolute inset-0 w-full h-full"
              style={{ clipPath }}
            >
              <svg
                className="w-full h-full opacity-60"
                preserveAspectRatio="none"
                viewBox="0 0 100 300"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M 25,20 C 25,110 85,60 85,150 C 85,240 50,190 50,280"
                  stroke="url(#timeline-grad)"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
                <defs>
                  <linearGradient
                    id="timeline-grad"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#404040" stopOpacity="0" />
                    <stop offset="10%" stopColor="#555555" stopOpacity="1" />
                    <stop offset="50%" stopColor="#555555" stopOpacity="1" />
                    <stop offset="90%" stopColor="#555555" stopOpacity="1" />
                    <stop offset="100%" stopColor="#404040" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>
          </div>

          {FEATURED_PROJECTS.map((project, idx) => {
            // Determine the staggered alignment classes
            let alignmentClass = "w-full relative z-10 bg-[#050505]";
            if (idx === 0) {
              alignmentClass =
                "w-full md:w-[75%] mr-auto relative z-10 bg-[#050505]";
            } else if (idx === 1) {
              alignmentClass =
                "w-full md:w-[75%] ml-auto relative z-10 bg-[#050505]";
            } else {
              alignmentClass =
                "w-full md:w-[85%] mx-auto relative z-10 bg-[#050505]";
            }

            return (
              <div key={idx} className={alignmentClass}>
                <FeaturedCard project={project} index={idx} />
              </div>
            );
          })}

          <div className="w-full flex justify-center relative z-10 bg-[#050505] -mt-28">
            <Link
            target="_blank"
              href="/projects"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-neutral-300 text-black text-xs font-semibold tracking-widest uppercase hover:bg-[#e5e5e5] transition-colors rounded-sm"
            >
              Explore All Projects
              <svg
                className="w-4 h-4 transform transition-transform duration-300 group-hover:translate-x-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
