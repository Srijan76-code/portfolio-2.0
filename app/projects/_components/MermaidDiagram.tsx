"use client";

import React, { useEffect, useRef, useState } from "react";
import mermaid from "mermaid";
import { motion } from "framer-motion";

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
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="w-full overflow-x-auto py-8 rounded-2xl bg-[#0a0a0a] border border-white/[0.05] flex items-center justify-center"
    >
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
  );
}
