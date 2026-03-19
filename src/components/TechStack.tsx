"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const categories = [
  {
    label: "Cloud",
    color: "#7DF9FF",
    tools: [
      { name: "AWS", level: 92 },
      { name: "Google Cloud", level: 78 },
      { name: "Azure", level: 65 },
    ],
  },
  {
    label: "Containers",
    color: "#c8f04c",
    tools: [
      { name: "Kubernetes", level: 88 },
      { name: "Docker", level: 95 },
      { name: "Helm", level: 80 },
    ],
  },
  {
    label: "CI/CD",
    color: "#BF9FFF",
    tools: [
      { name: "GitHub Actions", level: 93 },
      { name: "ArgoCD", level: 82 },
      { name: "Jenkins", level: 74 },
    ],
  },
  {
    label: "IaC",
    color: "#FF8A65",
    tools: [
      { name: "Terraform", level: 90 },
      { name: "Ansible", level: 84 },
      { name: "Pulumi", level: 68 },
    ],
  },
  {
    label: "Observability",
    color: "#7DF9FF",
    tools: [
      { name: "Prometheus + Grafana", level: 87 },
      { name: "ELK Stack", level: 79 },
      { name: "Datadog", level: 72 },
    ],
  },
  {
    label: "Scripting",
    color: "#c8f04c",
    tools: [
      { name: "Python", level: 91 },
      { name: "Bash / Shell", level: 96 },
      { name: "Go", level: 70 },
    ],
  },
];

function SkillBar({
  name,
  level,
  color,
  delay,
}: {
  name: string;
  level: number;
  color: string;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-xs text-white/60 font-mono tracking-wide">{name}</span>
        <span className="text-xs font-mono" style={{ color }}>
          {level}%
        </span>
      </div>
      <div className="h-px w-full bg-white/8 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}60, ${color})` }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function TechStack() {
  return (
    <section className="relative bg-[#080808] py-32 px-6 md:px-12 lg:px-24 overflow-hidden">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-[#c8f04c]/4 blur-[120px]" />

      {/* Section divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mb-20"
      >
        <span className="text-xs font-mono tracking-[0.3em] text-[#c8f04c] uppercase">
          Skills & Stack
        </span>
        <h2 className="mt-4 text-4xl md:text-6xl font-bold tracking-tight text-white">
          Tech Arsenal.
        </h2>
        <p className="mt-4 text-white/40 max-w-md text-sm leading-relaxed">
          Tools and platforms I use daily to build, ship, and scale resilient
          infrastructure.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.label}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="group glass glass-hover rounded-2xl p-6 cursor-default"
          >
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: cat.color, boxShadow: `0 0 8px ${cat.color}80` }}
              />
              <span
                className="text-xs font-mono tracking-[0.25em] uppercase"
                style={{ color: cat.color }}
              >
                {cat.label}
              </span>
            </div>

            {/* Skill bars */}
            <div className="space-y-4">
              {cat.tools.map((tool, j) => (
                <SkillBar
                  key={tool.name}
                  name={tool.name}
                  level={tool.level}
                  color={cat.color}
                  delay={i * 0.08 + j * 0.12}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom badge strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mt-16 flex flex-wrap gap-2"
      >
        {[
          "Linux", "Nginx", "Redis", "PostgreSQL", "MongoDB", "Vault",
          "Istio", "Cilium", "Karpenter", "KEDA", "OpenTelemetry", "Fluentd",
        ].map((tag) => (
          <span
            key={tag}
            className="px-3 py-1.5 text-[10px] font-mono tracking-widest text-white/30 border border-white/8 rounded-full hover:border-white/20 hover:text-white/50 transition-all duration-200 cursor-default"
          >
            {tag}
          </span>
        ))}
      </motion.div>
    </section>
  );
}
