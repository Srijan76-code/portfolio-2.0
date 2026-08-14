"use client";

import { useEffect, useRef } from "react";

/**
 * NoiseBackground — Tiled grain overlay for Hero section.
 *
 * Generates a 256x256 noise tile, converts to dataURL, tiles it as a
 * repeating CSS background. Positioned absolutely to fill its parent
 * container. A slow stepped CSS animation shifts the position for
 * organic variation.
 */
export default function NoiseBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    const size = 256;
    canvas.width = size;
    canvas.height = size;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const imageData = ctx.createImageData(size, size);
    const data = imageData.data;

    for (let i = 0; i < data.length; i += 4) {
      const value = Math.random() * 255;
      data[i] = value;
      data[i + 1] = value;
      data[i + 2] = value;
      data[i + 3] = 255;
    }

    ctx.putImageData(imageData, 0, 0);

    if (containerRef.current) {
      containerRef.current.style.backgroundImage = `url(${canvas.toDataURL("image/png")})`;
    }
  }, []);

  return (
    <>
      <div
        ref={containerRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: "-50%",
          width: "200%",
          height: "200%",
          pointerEvents: "none",
          opacity: 0.055,
          backgroundRepeat: "repeat",
          backgroundSize: "256px 256px",
          animation: "grainDrift 8s steps(10) infinite",
        }}
      />
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes grainDrift {
              0%, 100% { transform: translate(0, 0); }
              10% { transform: translate(-5%, -5%); }
              20% { transform: translate(-10%, 5%); }
              30% { transform: translate(5%, -10%); }
              40% { transform: translate(-5%, 15%); }
              50% { transform: translate(-10%, 5%); }
              60% { transform: translate(15%, 0); }
              70% { transform: translate(0, 10%); }
              80% { transform: translate(3%, 20%); }
              90% { transform: translate(-10%, 10%); }
            }
          `,
        }}
      />
    </>
  );
}
