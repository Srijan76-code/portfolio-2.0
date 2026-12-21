"use client";

import React, { useEffect, useRef, useState } from "react";
import mermaid from "mermaid";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, X } from "lucide-react";

interface MermaidDiagramProps {
  chart: string;
}

mermaid.initialize({
  startOnLoad: false,
  theme: "base",
  themeVariables: {
    fontFamily: "var(--font-figtree), sans-serif",
    primaryColor: "#0a0a0a",
    primaryTextColor: "#ededed",
    primaryBorderColor: "#333",
    lineColor: "#555",
    secondaryColor: "#111",
    tertiaryColor: "#1a1a1a",
  },
  securityLevel: "loose",
  flowchart: {
    curve: "bumpX",
    padding: 20,
  },
});

export default function MermaidDiagram({ chart }: MermaidDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svgContent, setSvgContent] = useState<string>("");
  const [hasError, setHasError] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpanded(false);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [expanded]);

  useEffect(() => {
    let isMounted = true;

    const renderDiagram = async () => {
      try {
        if (!chart || !containerRef.current) return;
        
        const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;
        const { svg } = await mermaid.render(id, chart);
        
        if (isMounted) {
          setSvgContent(svg);
          setHasError(false);
        }
      } catch (err) {
        console.error("Failed to render mermaid diagram:", err);
        if (isMounted) {
          setHasError(true);
        }
      }
    };

    renderDiagram();

    return () => {
      isMounted = false;
    };
  }, [chart]);

  if (hasError) {
    return (
      <div className="w-full p-8 border border-red-500/20 bg-red-500/5 rounded-xl text-red-400 text-sm font-mono flex items-center justify-center">
        Diagram failed to render.
      </div>
    );
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative w-full overflow-x-auto py-8 rounded-2xl bg-[#0a0a0a] border border-white/[0.05] flex items-center justify-center"
      >
        {svgContent && (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            aria-label="Expand diagram"
            title="Expand diagram"
            className="absolute top-3 right-3 z-10 w-8 h-8 inline-flex items-center justify-center rounded-md border border-white/10 bg-[#050505]/80 text-[#737373] hover:text-white hover:border-white/30 transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        )}
        {svgContent ? (
          <div
            ref={containerRef}
            className="w-full max-w-3xl flex justify-center mermaid-container px-4"
            dangerouslySetInnerHTML={{ __html: svgContent }}
          />
        ) : (
          <div className="h-32 flex items-center justify-center text-[#555] text-sm animate-pulse" ref={containerRef}>
            Rendering architecture...
          </div>
        )}
      </motion.div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Expanded diagram"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[200] bg-[#050505]/95 backdrop-blur-sm flex items-center justify-center p-6 sm:p-12"
            onClick={() => setExpanded(false)}
          >
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Close diagram"
              autoFocus
              className="absolute top-5 right-5 w-9 h-9 inline-flex items-center justify-center rounded-md border border-white/10 text-[#a3a3a3] hover:text-white hover:border-white/30 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div
              className="w-full h-full flex items-center justify-center overflow-auto [&_svg]:!max-w-none [&_svg]:w-full [&_svg]:h-auto [&_svg]:max-h-full"
              onClick={(e) => e.stopPropagation()}
              dangerouslySetInnerHTML={{ __html: svgContent }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
