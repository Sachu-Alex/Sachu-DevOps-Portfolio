"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";

const stats = [
  {
    value: 99.9,
    suffix: "%",
    label: "Uptime SLA",
    sub: "across production clusters",
    color: "#c8f04c",
  },
  {
    value: 340,
    suffix: "+",
    label: "Deployments / Month",
    sub: "zero-downtime releases",
    color: "#7DF9FF",
  },
  {
    value: 62,
    suffix: "%",
    label: "Cost Reduction",
    sub: "via infrastructure optimisation",
    color: "#BF9FFF",
  },
  {
    value: 5,
    suffix: "+",
    label: "Years Experience",
    sub: "cloud-native & platform engineering",
    color: "#FF8A65",
  },
  {
    value: 120,
    suffix: "+",
    label: "Microservices Managed",
    sub: "across multi-cloud environments",
    color: "#c8f04c",
  },
  {
    value: 15,
    suffix: "min",
    label: "MTTR",
    sub: "mean time to recovery",
    color: "#7DF9FF",
  },
];

function CountUp({
  target,
  suffix,
  color,
  decimals = 0,
}: {
  target: number;
  suffix: string;
  color: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) =>
    decimals > 0 ? v.toFixed(decimals) : Math.floor(v).toString()
  );

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, target, {
      duration: 2,
      ease: [0.22, 1, 0.36, 1],
    });
    return controls.stop;
  }, [inView, count, target]);

  return (
    <span ref={ref} className="font-bold tracking-tight" style={{ color }}>
      <motion.span>{rounded}</motion.span>
      <span className="ml-0.5">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  return (
    <section className="relative bg-[#080808] py-32 px-6 md:px-12 lg:px-24 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#7DF9FF]/20 to-transparent" />

      {/* Ambient blobs */}
      <div className="pointer-events-none absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-[#7DF9FF]/3 blur-[140px]" />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mb-20"
      >
        <span className="text-xs font-mono tracking-[0.3em] text-[#7DF9FF] uppercase">
          By the Numbers
        </span>
        <h2 className="mt-4 text-4xl md:text-6xl font-bold tracking-tight text-white">
          Impact & Scale.
        </h2>
        <p className="mt-4 text-white/40 max-w-md text-sm leading-relaxed">
          Real metrics from production environments — reliability and performance
          that speaks for itself.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="group glass glass-hover rounded-2xl p-8 relative overflow-hidden"
          >
            {/* Subtle corner accent */}
            <div
              className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{
                background: `radial-gradient(circle at top right, ${stat.color}18, transparent 70%)`,
              }}
            />

            {/* Dot indicator */}
            <div
              className="w-1.5 h-1.5 rounded-full mb-6"
              style={{ background: stat.color, boxShadow: `0 0 10px ${stat.color}` }}
            />

            {/* Number */}
            <div className="text-4xl md:text-5xl mb-3">
              <CountUp
                target={stat.value}
                suffix={stat.suffix}
                color={stat.color}
                decimals={stat.value % 1 !== 0 ? 1 : 0}
              />
            </div>

            <p className="text-sm font-semibold text-white/80 mb-1">{stat.label}</p>
            <p className="text-xs text-white/30 leading-relaxed">{stat.sub}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
