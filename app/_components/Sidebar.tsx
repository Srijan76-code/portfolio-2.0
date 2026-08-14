"use client";

import { motion } from "framer-motion";

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-20 flex-col items-center justify-between py-10 bg-[#050505] border-r border-white/[0.04] z-50 hidden md:flex">
      
      {/* Top: Logo */}
      <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black font-bold tracking-tighter text-sm hover:scale-105 transition-transform duration-300">
        SP
      </a>

      {/* Middle: Navigation Icons (Naked, no pills) */}
      <nav className="flex flex-col gap-10">
        <a href="#" className="text-[#555] hover:text-white transition-colors group relative flex items-center justify-center">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
        </a>
        <a href="#about" className="text-[#555] hover:text-white transition-colors group relative flex items-center justify-center">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        </a>
        <a href="#work" className="text-[#555] hover:text-white transition-colors group relative flex items-center justify-center">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
        </a>
        <a href="mailto:contact@example.com" className="text-[#555] hover:text-white transition-colors group relative flex items-center justify-center">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
        </a>
      </nav>

      {/* Bottom: Text block matching image reference */}
      <div className="flex flex-col mb-4">
        <span className="text-[10px] font-bold tracking-widest text-[#ededed] uppercase leading-tight" style={{ fontFamily: "var(--font-figtree)" }}>
          Build<br/>Better
        </span>
      </div>

    </aside>
  );
}
