"use client";

import { motion } from "framer-motion";

export default function TechStack() {
  return (
    <section className="bg-[#050505] py-24 px-6 md:px-20 border-t border-white/[0.05] "       style={{ fontFamily: "var(--font-figtree)" }} >
      <div className="max-w-[1200px] mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
            {/* Label */}
            <div className="shrink-0 w-32 flex items-center lg:items-start gap-4 lg:gap-0 lg:flex-col pt-1">
              <div className="h-[1px] w-8 bg-[#333] lg:hidden" />
              <span
                className="text-[10px] font-semibold tracking-[0.3em] text-[#555] uppercase"
                style={{ fontFamily: "var(--font-figtree)" }}
              >
                Tech Stack
              </span>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12 flex-1">
              {/* Languages */}
              <div>
                <span
                  className="block text-[11px] font-medium text-[#ededed] mb-4 tracking-wider uppercase"
                  style={{ fontFamily: "var(--font-figtree)" }}
                >
                  Languages
                </span>
                <ul className="text-[14px] font-light text-[#737373] space-y-2.5 ">
                  <li>TypeScript</li>
                  <li>Python</li>
                  <li>Go</li>
                  <li>SQL</li>
                </ul>
              </div>

              {/* Frontend */}
              <div>
                <span
                  className="block text-[11px] font-medium text-[#ededed] mb-4 tracking-wider uppercase"
                        style={{ fontFamily: "var(--font-figtree)" }}
                >
                  Frontend
                </span>
                <ul className="text-[14px] font-light text-[#737373] space-y-2.5 ">
                  <li>Next.js</li>
                  <li>React</li>
                  <li>Tailwind CSS</li>
                  <li>Framer Motion</li>
                </ul>
              </div>

              {/* Backend */}
              <div>
                <span
                  className="block text-[11px] font-medium text-[#ededed] mb-4 tracking-wider uppercase"
                        style={{ fontFamily: "var(--font-figtree)" }}
                >
                  Backend & DB
                </span>
                <ul className="text-[14px] font-light text-[#737373] space-y-2.5 ">
                  <li>Node.js / Express</li>
                  <li>FastAPI</li>
                  <li>PostgreSQL</li>
                  <li>Prisma ORM</li>
                </ul>
              </div>

              {/* AI & Systems */}
              <div>
                <span
                  className="block text-[11px] font-medium text-[#ededed] mb-4 tracking-wider uppercase"
                        style={{ fontFamily: "var(--font-figtree)" }}
                >
                  AI & Infrastructure
                </span>
                <ul className="text-[14px] font-light text-[#737373] space-y-2.5 ">
                  <li>LangGraph</li>
                  <li>RAG Pipelines</li>
                  <li>Vector Databases</li>
                  <li>ML / DL</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
