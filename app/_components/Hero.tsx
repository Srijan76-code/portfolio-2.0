"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Palette,
  Sparkles,
  Video,
  Code,
  Hexagon,
  Boxes,
  Network,
  Server,
} from "lucide-react";
import WarpText from "@/components/WarpText";
import NoiseBackground from "./NoiseBackground";

const ROLES = [
  { text: "Builder", icon: Boxes },
  { text: "Learner", icon: Network },
  { text: "Creator", icon: Server },
];

function ScrollingPill() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % ROLES.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-12 md:h-[72px] w-40 md:w-56 rounded-full bg-neutral-950 text-black overflow-hidden flex items-center justify-center shadow-lg border border-white/10 shrink-0">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={index}
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -50, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="absolute flex items-center justify-center gap-2 md:gap-3 w-full"
        >
          <div className="bg-neutral-700  rounded-full p-1.5 md:p-2 shadow-sm">
            {React.createElement(ROLES[index].icon, {
              className: "w-3 h-3 md:w-5 md:h-5",
            })}
          </div>
          <span className="font-bold text-lg md:text-[28px] leading-none tracking-tight">
            {ROLES[index].text}
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// Wrapper to automatically size WarpText to its natural text size without scaling down
const HeroWarpText = ({ text }: { text: string }) => (
  <div className="relative inline-flex items-center justify-center">
    <span className="invisible whitespace-nowrap">{text}</span>
    <div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      style={{ width: "250%", height: "200%" }}
    >
      <WarpText
        text={text}
        color="#ffffff"
        warpStrength={0.0}
        warpScale={1.7}
        speed={0.75}
        pointerInfluence={0.42}
        pointerStrength={0.38}
        refraction={0.038}
        ripple
        fontSize="inherit"
        fontWeight={500}
        fontFamily="inherit"
        className="!min-h-0 w-full h-full"
      />
    </div>
  </div>
);

const Hero = () => {
  const [visits, setVisits] = useState<number>(1492);
  const hasIncremented = useRef(false);

  useEffect(() => {
    if (hasIncremented.current) return;
    hasIncremented.current = true;

    const baseDate = new Date("2026-08-01").getTime();
    const now = new Date().getTime();
    const daysSince = Math.floor((now - baseDate) / (1000 * 60 * 60 * 24));
    const simulatedBase = 1492 + daysSince * 12;

    const localVisits = localStorage.getItem("portfolio_visits");
    if (!localVisits) {
      const newCount = simulatedBase + 1;
      localStorage.setItem("portfolio_visits", newCount.toString());
      setVisits(newCount);
    } else {
      const current = parseInt(localVisits, 10);
      const newCount =
        current < simulatedBase ? simulatedBase + 1 : current + 1;
      localStorage.setItem("portfolio_visits", newCount.toString());
      setVisits(newCount);
    }
  }, []);

  return (
    <div id="home" className="relative flex flex-col items-center justify-center min-h-screen bg-[#050505] font-heading px-4 selection:bg-blue-500/30">
      {/* Noise grain — top portion of hero only, fades out toward bottom */}
      <div
        className="absolute top-0 bottom-0 left-1/2 w-[100vw] -translate-x-1/2 overflow-hidden pointer-events-none z-0"
        style={{
          maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 40%, rgba(0,0,0,0) 70%)",
          WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 40%, rgba(0,0,0,0) 70%)",
        }}
      >
        <NoiseBackground />
      </div>

      {/* 1. Left vertical: Availability */}
      <div className="hidden md:flex absolute -left-8 lg:-left-12 top-1/2 -translate-y-1/2 -rotate-90 origin-left items-center gap-3 text-[10px] md:text-[12px] font-medium tracking-[0.1em]  text-[#a3a3a3] z-50" style={{ fontFamily: "var(--font-figtree)" }}>
        <div className="w-1.5 h-1.5 rounded-full bg-neutral-400 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
        Available for Opportunities
      </div>

      {/* 2. Bottom Left: Visitor Count */}
      <div className="absolute bottom-12 -left-8 lg:-left-12 flex items-center gap-8 z-50">
        <div className="relative text-[10px] md:text-[11px] font-medium tracking-[0.1em]  text-[#a3a3a3] flex items-center gap-2 pb-1" style={{ fontFamily: "var(--font-figtree)" }}>
          <div className="w-1.5 h-1.5 rounded-full bg-neutral-400 animate-pulse shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
          <span>Visits: {visits.toLocaleString()}</span>
        </div>
        <div className="relative text-[10px] md:text-[11px] font-medium tracking-[0.1em]  text-[#a3a3a3] flex items-center pb-1" style={{ fontFamily: "var(--font-figtree)" }}>
          <span>Aug 2026</span>
        </div>
      </div>

      {/* 3. Bottom Right: Socials with Slide Underline */}
      <div className="absolute bottom-12 -right-8 lg:-right-12 flex items-center gap-8 z-50">
        <a
          href="https://github.com/Srijan76-code"
          target="_blank"
          rel="noopener noreferrer"
          className="relative group text-[10px] md:text-[11px] font-medium tracking-[0.2em] uppercase text-[#a3a3a3] hover:text-[#ededed] transition-colors pb-1 flex items-center gap-1.5"
          style={{ fontFamily: "var(--font-figtree)" }}
        >
          <span>GitHub</span>
          <svg
            className="w-3 h-3 transform transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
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
          <span className="absolute left-0 bottom-0 w-full h-[1px] bg-[#ededed] scale-x-0 origin-right group-hover:scale-x-100 group-hover:origin-left transition-transform duration-500 ease-out" />
        </a>

        <a
          href="https://www.linkedin.com/in/srijan-patel-46a548323/"
          target="_blank"
          rel="noopener noreferrer"
          className="relative group text-[10px] md:text-[11px] font-medium tracking-[0.2em] uppercase text-[#a3a3a3] hover:text-[#ededed] transition-colors pb-1 flex items-center gap-1.5"
          style={{ fontFamily: "var(--font-figtree)" }}
        >
          <span>LinkedIn</span>
          <svg
            className="w-3 h-3 transform transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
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
          <span className="absolute left-0 bottom-0 w-full h-[1px] bg-[#ededed] scale-x-0 origin-right group-hover:scale-x-100 group-hover:origin-left transition-transform duration-500 ease-out" />
        </a>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 flex flex-col items-center -mt-16 md:-mt-24">
        {/* Main Text Block */}
        <div className="flex flex-col items-center text-4xl md:text-6xl lg:text-[68px] font-medium tracking-tight leading-[1.1] md:leading-[1.15]">
          {/* Line 1 */}
          <div className="flex items-center gap-3 md:gap-5">
            <HeroWarpText text="I'm Srijan Patel" />

            {/* Pill 1 - Headshot Placeholder */}
            <div className="relative w-24 h-12 md:w-[150px] md:h-[72px] rounded-full overflow-hidden bg-[#1A1A1A] border border-white/10 flex items-center justify-center shrink-0 group shadow-2xl">
              <img
                src="/profile_image.jpg"
                alt="Profile"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>

            <HeroWarpText text="," />
          </div>

          {/* Line 2 */}
          <div className="flex items-center gap-2 md:gap-5 mt-2 md:mt-3">
            <HeroWarpText text="an AI Engineer " />
            {/* <ScrollingPill /> */}
            {/* <HeroWarpText text="" /> */}
          </div>

          {/* Line 3 */}
          <div className="flex items-center gap-3 md:gap-5 mt-2 md:mt-3">
            <HeroWarpText text="based in" />
            <div className="relative w-24 h-12 md:w-sm md:h-22 rounded-full overflow-hidden  flex items-center justify-center shrink-0 group shadow-2xl">
              <img
                src="/city2.png"
                alt="Profile"
                className="absolute inset-0 w-full h-full object-fill"
              />
            </div>
          </div>
        </div>

        {/* Subtitle */}
        <p className="mt-8 md:mt-12 text-[13px] md:text-sm text-[#a3a3a3] font-light tracking-wide">
          Currently building{" "}
          <a
            href="#devin-section"
            className="text-zinc-200 relative inline-block group cursor-pointer transition-colors hover:text-white"
          >
            Devin
            <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-zinc-600 group-hover:bg-zinc-400 transition-colors"></span>
          </a>{" "}
          - cloud infrastructure for teams and AI agents to build software
          together.
        </p>

        {/* Action Buttons */}
        {/* <div className="flex flex-col sm:flex-row items-center gap-4 mt-10 md:mt-12">
          <button className="px-8 py-3.5 rounded-full bg-[#0066FF] hover:bg-[#0052CC]  text-sm md:text-[15px] font-medium transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(0,102,255,0.25)]">
            Let's work together
          </button>
          <button className="px-8 py-3.5 rounded-full bg-[#1A1A1A] hover:bg-[#2A2A2A]  text-sm md:text-[15px] font-medium transition-all duration-300 hover:scale-105 active:scale-95 border border-[#333333]">
            Explore my work
          </button>
        </div> */}
      </div>
    </div>
  );
};

export default Hero;
