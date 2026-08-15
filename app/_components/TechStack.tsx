"use client";

import { motion } from "framer-motion";

export default function TechStack() {
  return (
    <section
      className="bg-[#050505] py-24 px-6 md:px-20 border-t border-white/[0.05] "
      style={{ fontFamily: "var(--font-figtree)" }}
    >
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
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-x-6 gap-y-12 flex-1">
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
                  <li>Go · C++</li>
             
                </ul>
              </div>



              {/* Backend & Distributed Systems */}
              <div className="md:col-span-1">
                <span
                  className="block text-[11px] font-medium text-[#ededed] mb-4 tracking-wider uppercase"
                  style={{ fontFamily: "var(--font-figtree)" }}
                >
                  Backend
                </span>
                <ul className="text-[14px] font-light text-[#737373] space-y-2.5 ">
                  <li>Node.js · FastAPI</li>
                  <li>PostgreSQL · Redis</li>
                  <li>Kafka</li>
                </ul>
              </div>

              {/* Cloud & DevOps */}
              <div>
                <span
                  className="block text-[11px] font-medium text-[#ededed] mb-4 tracking-wider uppercase"
                  style={{ fontFamily: "var(--font-figtree)" }}
                >
                  Cloud & DevOps
                </span>
                <ul className="text-[14px] font-light text-[#737373] space-y-2.5 ">
                  <li>Docker · Kubernetes</li>
                  <li>AWS · Terraform</li>
                  <li>GitHub Actions</li>
                </ul>
              </div>

              {/* Systems & Networking */}
              <div>
                <span
                  className="block text-[11px] font-medium text-[#ededed] mb-4 tracking-wider uppercase"
                  style={{ fontFamily: "var(--font-figtree)" }}
                >
                  Systems & Network
                </span>
                <ul className="text-[14px] font-light text-[#737373] space-y-2.5 ">
                  <li>REST · gRPC</li>
                  <li>WebSockets</li>
                  <li>Linux</li>
                </ul>
              </div>

                            {/* AI & ML */}
              <div>
                <span
                  className="block text-[11px] font-medium text-[#ededed] mb-4 tracking-wider uppercase"
                  style={{ fontFamily: "var(--font-figtree)" }}
                >
                  AI & ML
                </span>
                <ul className="text-[14px] font-light text-[#737373] space-y-2.5 ">
                  <li>LLMs · RAG · MCP</li>
                  <li>Knowledge Graphs</li>
                  <li>Agents · LangGraph </li>
                  <li>LLMOps · PyTorch</li>
               
                
                </ul>
              </div>

              
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
