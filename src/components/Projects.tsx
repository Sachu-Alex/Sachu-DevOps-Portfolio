"use client";

import { motion } from "framer-motion";
import { useRef } from "react";

const projects = [
  {
    id: "01",
    title: "Zero-Trust Platform",
    category: "Security · Networking",
    description:
      "Designed and implemented a zero-trust network architecture using Cilium and Istio across 12 production clusters, eliminating implicit trust boundaries.",
    tags: ["Cilium", "Istio", "mTLS", "OPA"],
    year: "2024",
    color: "#c8f04c",
  },
  {
    id: "02",
    title: "Multi-Cloud DR Pipeline",
    category: "Resilience · IaC",
    description:
      "Automated disaster recovery across AWS and GCP with RTO < 5 min. Velero-backed PVs, cross-region DNS failover, and chaos engineering suite.",
    tags: ["Terraform", "Velero", "Route53", "Chaos Mesh"],
    year: "2024",
    color: "#7DF9FF",
  },
  {
    id: "03",
    title: "FinOps Automation Suite",
    category: "Cost · Observability",
    description:
      "Built a real-time cloud cost attribution system saving $280K/year. Auto-rightsizing Karpenter nodes based on custom Prometheus metrics.",
    tags: ["Karpenter", "KEDA", "Python", "Grafana"],
    year: "2023",
    color: "#FF8A65",
  },
  {
    id: "04",
    title: "Internal Developer Platform",
    category: "Platform Engineering",
    description:
      "Self-service IDP built on Backstage + ArgoCD + Crossplane. Reduced new service time-to-production from 2 weeks to under 4 hours.",
    tags: ["Backstage", "Crossplane", "ArgoCD", "Go"],
    year: "2023",
    color: "#c8f04c",
  },
  {
    id: "05",
    title: "Observability Overhaul",
    category: "SRE · Monitoring",
    description:
      "Migrated from Datadog to OpenTelemetry-native stack: Tempo, Loki, Mimir. Full traces, metrics, and logs with exemplars—80% cost reduction.",
    tags: ["OpenTelemetry", "Grafana", "Tempo", "Loki"],
    year: "2023",
    color: "#BF9FFF",
  },
  {
    id: "06",
    title: "Secrets Lifecycle Automation",
    category: "Security · Vault",
    description:
      "Dynamic secret injection via HashiCorp Vault with Kubernetes Auth. Auto-rotation for DB creds, AWS keys, and TLS certs across all workloads.",
    tags: ["Vault", "Cert-Manager", "ESO", "Bash"],
    year: "2022",
    color: "#7DF9FF",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Projects() {
  return (
    <section className="relative bg-[#080808] py-32 px-6 md:px-12 lg:px-24 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c8f04c]/30 to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mb-20"
      >
        <span className="text-xs font-mono tracking-[0.3em] text-[#c8f04c] uppercase">
          Selected Work
        </span>
        <h2 className="mt-4 text-4xl md:text-6xl font-bold tracking-tight text-white">
          Projects.
        </h2>
        <p className="mt-4 text-white/40 max-w-md text-sm leading-relaxed">
          Infrastructure and platform engineering work that moved the needle on
          reliability, velocity, and cost.
        </p>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </motion.div>
    </section>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[0] }) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={ref}
      variants={cardVariants}
      whileHover={{ scale: 1.015 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      className="group relative rounded-2xl p-6 cursor-pointer overflow-hidden glass glass-hover"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${project.color}12 0%, transparent 70%)`,
        }}
      />

      <div className="flex items-start justify-between mb-8">
        <span className="text-xs font-mono tracking-widest" style={{ color: project.color }}>
          {project.id}
        </span>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full opacity-60" style={{ background: project.color }} />
          <span className="text-xs text-white/30 font-mono">{project.year}</span>
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-xs text-white/30 tracking-widest uppercase font-mono">
          {project.category}
        </p>
        <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-[#f0ede8] transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-white/40 leading-relaxed">{project.description}</p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 text-[10px] font-mono tracking-wider rounded-full border border-white/10 text-white/40 group-hover:border-white/20 transition-colors"
          >
            {tag}
          </span>
        ))}
      </div>

      <motion.div
        className="mt-6 flex items-center gap-2 text-xs font-mono tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ color: project.color }}
      >
        <span>View case study</span>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path
            d="M1 6h10M7 2l4 4-4 4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>
    </motion.div>
  );
}
