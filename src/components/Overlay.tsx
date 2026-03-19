"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import type { RefObject } from "react";

interface Props {
  sectionRef: RefObject<HTMLElement | null>;
}

export default function Overlay({ sectionRef }: Props) {
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const s1Opacity = useTransform(scrollYProgress, [0, 0.05, 0.25, 0.32], [0, 1, 1, 0]);
  const s1Y = useTransform(scrollYProgress, [0, 0.32], ["0%", "-6%"]);

  const s2Opacity = useTransform(scrollYProgress, [0.28, 0.38, 0.54, 0.62], [0, 1, 1, 0]);
  const s2X = useTransform(scrollYProgress, [0.28, 0.62], ["-3%", "0%"]);

  const s3Opacity = useTransform(scrollYProgress, [0.58, 0.68, 0.86, 0.94], [0, 1, 1, 0]);
  const s3X = useTransform(scrollYProgress, [0.58, 0.94], ["3%", "0%"]);

  return (
    <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/60" />

      {/* Section 1 — Center */}
      <motion.div
        style={{ opacity: s1Opacity, y: s1Y }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
      >
        <span className="text-xs font-mono tracking-[0.3em] text-[#c8f04c] uppercase mb-4 opacity-80">
          Available for work
        </span>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] text-white drop-shadow-2xl">
          Aneesh S.
          <br />
          <span className="text-[#c8f04c]">DevOps Engineer.</span>
        </h1>
        <p className="mt-6 text-sm md:text-base text-white/50 font-light tracking-widest uppercase">
          Scroll to explore
        </p>
        <div className="mt-8 flex flex-col items-center gap-1">
          <div className="w-px h-10 bg-gradient-to-b from-transparent to-[#c8f04c]/80 animate-pulse" />
        </div>
      </motion.div>

      {/* Section 2 — Left */}
      <motion.div
        style={{ opacity: s2Opacity, x: s2X }}
        className="absolute inset-0 flex flex-col items-start justify-center px-8 md:px-20 lg:px-32"
      >
        <span className="text-xs font-mono tracking-[0.3em] text-[#c8f04c] uppercase mb-4 opacity-80">
          02 — Craft
        </span>
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-white drop-shadow-2xl max-w-2xl">
          I build digital
          <br />
          <span className="text-[#c8f04c]">experiences.</span>
        </h2>
        <p className="mt-6 text-sm text-white/40 max-w-sm leading-relaxed">
          Interaction design, motion engineering, and performance-first
          architecture—shipped together.
        </p>
      </motion.div>

      {/* Section 3 — Right */}
      <motion.div
        style={{ opacity: s3Opacity, x: s3X }}
        className="absolute inset-0 flex flex-col items-end justify-center px-8 md:px-20 lg:px-32 text-right"
      >
        <span className="text-xs font-mono tracking-[0.3em] text-[#c8f04c] uppercase mb-4 opacity-80">
          03 — Philosophy
        </span>
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-white drop-shadow-2xl max-w-2xl">
          Bridging design
          <br />
          <span className="text-[#c8f04c]">and engineering.</span>
        </h2>
        <p className="mt-6 text-sm text-white/40 max-w-sm leading-relaxed">
          Where pixel-perfect precision meets technical depth. The seam between
          art and code disappears.
        </p>
      </motion.div>
    </div>
  );
}
