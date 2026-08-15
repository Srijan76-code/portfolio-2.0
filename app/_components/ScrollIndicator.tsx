"use client";

import { motion } from "framer-motion";

export default function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 1 }}
      className="absolute bottom-6 md:bottom-26 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 md:gap-4 z-50"
    >
      <span
        className="text-[9px] md:text-[10px] font-medium tracking-[0.2em] text-[#808080] uppercase"
        style={{ fontFamily: "var(--font-figtree)" }}
      >
        Scroll
      </span>
      <div className="w-[1.5px] h-8 md:h-10 bg-white/10 relative overflow-hidden rounded-full">
        <motion.div
          className="absolute left-0 w-full bg-white/80 rounded-full"
          style={{ height: "30%" }}
          animate={{
            top: ["-30%", "100%"],
          }}
          transition={{
            duration: 1.3,
            repeat: Infinity,
            ease: "easeIn",
          }}
        />
      </div>
    </motion.div>
  );
}
