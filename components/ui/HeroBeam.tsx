"use client";

import { motion, type MotionValue } from "framer-motion";

import { PALETTE } from "@/lib/palette";

/** Soft cone of light from the top edge plus a thin lamp line, tinted with the palette. */
export function HeroBeam({ opacity }: { opacity: MotionValue<number> }) {
  return (
    <motion.div
      aria-hidden="true"
      style={{ opacity }}
      className="pointer-events-none absolute inset-x-0 top-0 h-[85%] overflow-hidden"
    >
      <div
        className="absolute left-1/2 top-[-12%] h-[120%] w-[150%] -translate-x-1/2 opacity-[0.28] blur-3xl dark:opacity-60 dark:mix-blend-screen"
        style={{
          backgroundImage: `conic-gradient(from 152deg at 50% 0%, transparent 0deg, ${PALETTE.emerald}66 10deg, ${PALETTE.blue}55 22deg, ${PALETTE.violet}66 34deg, ${PALETTE.crimson}33 44deg, transparent 56deg)`,
          maskImage: "radial-gradient(ellipse 60% 100% at 50% 0%, black 30%, transparent 85%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 100% at 50% 0%, black 30%, transparent 85%)",
        }}
      />
      <div className="absolute left-1/2 top-0 h-px w-[min(46rem,80%)] -translate-x-1/2 bg-gradient-to-r from-transparent via-brand-emerald to-transparent opacity-70 shadow-[0_0_28px_6px_rgb(16_185_129/0.35)]" />
    </motion.div>
  );
}
