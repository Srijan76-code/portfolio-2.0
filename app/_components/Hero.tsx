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
  Download,
} from "lucide-react";
import dynamic from "next/dynamic";
const WarpText = dynamic(() => import("@/components/WarpText"), { ssr: false });
import NoiseBackground from "./NoiseBackground";
import ViewCounter from "./ViewCounter";
import ScrollIndicator from "./ScrollIndicator";
import Image from "next/image";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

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

      {/* 2. Bottom Bar: Visitor Count, Resume, & Socials */}
      <div className="absolute bottom-8 md:bottom-12 left-4 md:left-8 lg:left-12 right-4 md:right-8 lg:right-12 flex justify-between items-center z-50">
        
        {/* Left Side: View Counter & Resume */}
        <div className="flex items-center gap-4 md:gap-8">
          <div className="relative hidden md:flex text-[10px] md:text-[11px] font-medium tracking-[0.1em] text-[#a3a3a3] items-center gap-2 pb-1" style={{ fontFamily: "var(--font-figtree)" }}>
            <div className="w-1.5 h-1.5 rounded-full bg-neutral-400 animate-pulse shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
            <ViewCounter />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger
              className="relative group text-[10px] md:text-[11px] font-medium tracking-[0.2em] uppercase text-[#a3a3a3] hover:text-[#ededed] transition-colors pb-1 flex items-center gap-1.5 outline-none cursor-pointer"
              style={{ fontFamily: "var(--font-figtree)" }}
            >
              <Download className="w-4 h-4 md:w-3.5 md:h-3.5" />
              <span className="hidden md:inline">Resume</span>
              <span className="absolute left-0 bottom-0 w-full h-[1px] bg-[#ededed] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-out" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="bg-[#0a0a0a] border-white/10 text-[#a3a3a3] min-w-[140px] rounded-xl shadow-2xl p-1 z-[100]" style={{ fontFamily: "var(--font-figtree)" }}>
              <DropdownMenuItem className="focus:bg-white/10 cursor-pointer transition-colors rounded-lg group p-0">
                <a href="/Resume/fullstack.pdf" download="Srijan_Patel_Fullstack_Resume.pdf" className="w-full flex items-center text-[11px] tracking-wider font-medium px-2 py-1.5 text-[#a3a3a3] group-focus:!text-white group-hover:!text-white transition-colors">
                  Fullstack
                </a>
              </DropdownMenuItem>
              <DropdownMenuItem className="focus:bg-white/10 cursor-pointer transition-colors rounded-lg mt-1 group p-0">
                <a href="/Resume/genai.pdf" download="Srijan_Patel_GenAI_Resume.pdf" className="w-full flex items-center text-[11px] tracking-wider font-medium px-2 py-1.5 text-[#a3a3a3] group-focus:!text-white group-hover:!text-white transition-colors">
                  GenAI
                </a>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Right Side: Socials */}
        <div className="flex items-center gap-4 md:gap-8">
        <a
          href="https://github.com/Srijan76-code"
          target="_blank"
          rel="noopener noreferrer"
          className="relative group text-[10px] md:text-[11px] font-medium tracking-[0.2em] uppercase text-[#a3a3a3] hover:text-[#ededed] transition-colors pb-1 flex items-center gap-1.5"
          style={{ fontFamily: "var(--font-figtree)" }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 md:hidden"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
          <span className="hidden md:inline">GitHub</span>
          <svg
            className="hidden md:block w-3 h-3 transform transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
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
          href="https://leetcode.com/u/SrijanPatel/"
          target="_blank"
          rel="noopener noreferrer"
          className="relative group text-[10px] md:text-[11px] font-medium tracking-[0.1em] uppercase text-[#a3a3a3] hover:text-[#ededed] transition-colors pb-1 flex items-center gap-1.5"
          style={{ fontFamily: "var(--font-figtree)" }}
        >
          <Code className="w-4 h-4 md:hidden" />
          <span className="hidden md:inline">LeetCode</span>
          <svg
            className="hidden md:block w-3 h-3 transform transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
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
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 md:hidden"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
          <span className="hidden md:inline">LinkedIn</span>
          <svg
            className="hidden md:block w-3 h-3 transform transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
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
      </div>

      {/* 3. Scroll Indicator */}
      <ScrollIndicator />

      {/* Main Content Container */}
      <div className="relative z-10 flex flex-col items-center -mt-16 md:-mt-24">
        {/* Main Text Block */}
        <div className="flex flex-col items-center text-4xl md:text-6xl lg:text-[68px] font-medium tracking-tight leading-[1.1] md:leading-[1.15]">
          {/* Line 1 */}
          <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-2 md:gap-5">
            <HeroWarpText text="I'm Srijan Patel" />

            {/* Pill 1 - Headshot Placeholder */}
            <div className="relative w-24 h-12 md:w-[150px] md:h-[72px] rounded-full overflow-hidden bg-[#1A1A1A] border border-white/10 flex items-center justify-center shrink-0 group shadow-2xl transition-all duration-500 hover:border-white/30 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]">
              <Image
                src="/profile_image.jpg"
                alt="Profile"
                fill
                priority={true}
                quality={95}
                sizes="(max-width: 768px) 96px, 150px"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            {/* <HeroWarpText text="," /> */}
          </div>

          {/* Line 2 */}
          <div className="flex flex-wrap justify-center items-center gap-x-2 gap-y-2 md:gap-5 mt-2 md:mt-3">
            <HeroWarpText text="an AI Engineer " />
            {/* <ScrollingPill /> */}
            {/* <HeroWarpText text="" /> */}
          </div>

          {/* Line 3 */}
          <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-2 md:gap-5 mt-2 md:mt-3">
            <HeroWarpText text="based in" />
            <div className="relative w-24 h-12 md:w-64 md:h-16 rounded-4xl overflow-hidden flex items-center justify-center shrink-0 group shadow-2xl mb-5">
              <Image
                src="/city2.png"
                alt="City"
                fill
                priority={true}
                quality={95}
                sizes="(max-width: 768px) 96px, 256px"
                className="object-cover"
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
