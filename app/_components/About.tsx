"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="relative bg-[#050505] py-32 px-6 md:px-20 selection:bg-blue-500/30 overflow-hidden border-t border-white/[0.05] ">
      {/* Background oversized text for aesthetic */}
      <div className="absolute top-[20%] left-0 w-full overflow-hidden pointer-events-none opacity-[0.02] flex justify-center">
        <h2 className="text-[15rem] md:text-[25rem] font-bold whitespace-nowrap leading-none tracking-tighter mix-blend-overlay pointer-events-none select-none">
          SRIJAN
        </h2>
      </div>

      <div className="max-w-[1200px] mx-auto w-full relative z-10 flex flex-col gap-24">
        {/* TOP: Intro & Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-start">
          {/* Text Column (Now on the left) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-7 flex flex-col justify-start lg:order-1 order-2"
          >
            <div className="flex items-center gap-4 mb-8 mt-4">
              <div className="h-[1px] w-12 bg-[#ededed]" />
              <span
                className="text-[10px] font-semibold tracking-[0.2em] text-[#ededed] uppercase"
                style={{ fontFamily: "var(--font-figtree)" }}
              >
                About Me
              </span>
            </div>

            <h3
              className="text-3xl md:text-4xl lg:text-5xl font-medium text-white tracking-tight leading-[1.1] mb-10"
              style={{ fontFamily: "var(--font-heading, var(--font-figtree))" }}
            >
              I build, explore, and like to understand{" "}
              <span className="text-[#a3a3a3]">how things work.</span>
            </h3>

            <div
              className="flex flex-col gap-6 text-[15px] md:text-base font-light text-[#737373] leading-relaxed max-w-2xl"
              style={{ fontFamily: "var(--font-figtree)" }}
            >
              <p>
                I&apos;m a software engineer working on AI training and
                evaluation. I build Docker-based RL environments and
                software-engineering tasks that test advanced coding agents,
                benchmark how they perform, and review expert coding work
                across 15+ technology stacks.
              </p>
              <p>
                I like finding where agents break: adversarial debugging,
                hidden dependencies, and reproducible test environments. I work
                mostly in Python, TypeScript and Go, and build agentic
                workflows of my own.
              </p>
              <p>
                Outside of code, I like reading novels, playing badminton, and
                exploring new technology. 
              </p>
            </div>

            {/* Signature / Details Grid */}
            <div className="mt-14 pt-8 border-t border-white/[0.05] grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-md">
              <div className="flex flex-col gap-1.5">
                <span
                  className="text-[10px] text-[#555] uppercase tracking-widest"
                  style={{ fontFamily: "var(--font-figtree)" }}
                >
                  Core Focus
                </span>
                <span
                  className="text-[13px] text-[#ededed] font-light"
                  style={{ fontFamily: "var(--font-figtree)" }}
                >
                  AI Training &amp; Evaluation &middot; RL Environments &middot; Coding Agents
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <span
                  className="text-[10px] text-[#555] uppercase tracking-widest"
                  style={{ fontFamily: "var(--font-figtree)" }}
                >
                  Exploring
                </span>
                <span
                  className="text-[13px] text-[#ededed] font-light leading-relaxed"
                  style={{ fontFamily: "var(--font-figtree)" }}
                >
                  RL Environment Hubs &middot; Hierarchical Environments for Agents
                </span>
              </div>
            </div>

          </motion.div>

          {/* Image Column (Now on the right) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-5 relative group lg:order-2 order-1"
          >
            <div className="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden bg-[#0a0a0a] border border-white/[0.04]">
              {/* Profile Image */}
              <motion.img
                src="/profile_image.jpg"
                alt="Srijan Patel"
                className="w-full h-full object-cover grayscale opacity-80 transition-all duration-700 ease-out group-hover:grayscale-0 group-hover:scale-105 group-hover:opacity-100"
              />

              {/* Minimal UI elements over image */}
              <div className="absolute bottom-6 left-6 flex items-center gap-3 bg-[#050505]/50 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full">
                <div className="w-2 h-2 rounded-full bg-neutral-400 animate-pulse shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
                <span
                  className="text-[10px] font-medium text-white/90 uppercase tracking-widest"
                  style={{ fontFamily: "var(--font-geist-mono, monospace)" }}
                >
                  Products → AI → RL Environments
                </span>
              </div>
            </div>

            {/* Identifier Stamp */}
            <div className="mt-8 flex items-center justify-end gap-4 mr-8">
              <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#555]" />
              <span
                className="text-[10px] md:text-[11px] text-[#555] font-semibold tracking-[0.3em] uppercase"
                style={{ fontFamily: "var(--font-figtree)" }}
              >
                21 · CSAI @28
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
