"use client";

import { motion } from "framer-motion";

const repos = [
  {
    name: "k8s-cost-sentinel",
    description:
      "Real-time Kubernetes cost attribution tool. Breaks down spend per namespace, workload, and team using Prometheus metrics and custom cost models.",
    language: "Go",
    langColor: "#00ADD8",
    stars: 1240,
    forks: 87,
    prs: 34,
    topic: "kubernetes · cost-optimisation · prometheus",
    color: "#c8f04c",
  },
  {
    name: "tf-module-eks-platform",
    description:
      "Production-grade Terraform module for bootstrapping a complete EKS platform: VPC, IRSA, Karpenter, cluster add-ons, and observability stack.",
    language: "HCL",
    langColor: "#7B42BC",
    stars: 890,
    forks: 142,
    prs: 21,
    topic: "terraform · eks · aws · platform-engineering",
    color: "#7DF9FF",
  },
  {
    name: "gitops-fleet-manager",
    description:
      "Multi-cluster GitOps controller built on top of ArgoCD. Manages ApplicationSets, drift detection, and automated rollback across fleets.",
    language: "Python",
    langColor: "#3572A5",
    stars: 674,
    forks: 58,
    prs: 19,
    topic: "gitops · argocd · multi-cluster · automation",
    color: "#BF9FFF",
  },
  {
    name: "slo-burn-rate-exporter",
    description:
      "Prometheus exporter that computes multi-window burn rate alerts for SLO-based alerting following Google SRE book methodology.",
    language: "Go",
    langColor: "#00ADD8",
    stars: 430,
    forks: 39,
    prs: 12,
    topic: "sre · slos · prometheus · alerting",
    color: "#FF8A65",
  },
];

function StarIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z" />
    </svg>
  );
}

function ForkIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
      <path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z" />
    </svg>
  );
}

export default function OpenSource() {
  return (
    <section className="relative bg-[#080808] py-32 px-6 md:px-12 lg:px-24 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c8f04c]/15 to-transparent" />
      <div className="pointer-events-none absolute bottom-0 left-0 w-[500px] h-[400px] rounded-full bg-[#c8f04c]/3 blur-[130px]" />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div>
          <span className="text-xs font-mono tracking-[0.3em] text-[#c8f04c] uppercase">
            Open Source
          </span>
          <h2 className="mt-4 text-4xl md:text-6xl font-bold tracking-tight text-white">
            Built in Public.
          </h2>
          <p className="mt-4 text-white/40 max-w-md text-sm leading-relaxed">
            Tools I&apos;ve open-sourced that are actively used by DevOps and
            platform engineering teams worldwide.
          </p>
        </div>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 flex items-center gap-2 px-4 py-2.5 glass rounded-xl text-xs font-mono tracking-wider text-white/50 hover:text-white border border-white/10 hover:border-white/20 transition-all duration-200 cursor-pointer"
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" className="text-white/40">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
          </svg>
          View GitHub Profile ↗
        </a>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {repos.map((repo, i) => (
          <motion.div
            key={repo.name}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.01 }}
            className="group glass glass-hover rounded-2xl p-6 cursor-pointer relative overflow-hidden"
          >
            {/* Hover glow */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
              style={{
                background: `radial-gradient(circle at 0% 100%, ${repo.color}0e, transparent 60%)`,
              }}
            />

            {/* Repo name */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  className="text-white/30 shrink-0"
                >
                  <path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8Z" />
                </svg>
                <span
                  className="text-sm font-mono font-semibold group-hover:underline"
                  style={{ color: repo.color }}
                >
                  {repo.name}
                </span>
              </div>
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                className="text-white/20 group-hover:text-white/50 transition-colors"
              >
                <path
                  d="M2 2h8v8M10 2 2 10"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <p className="text-xs text-white/30 font-mono tracking-wider mb-3">
              {repo.topic}
            </p>
            <p className="text-sm text-white/50 leading-relaxed mb-6">
              {repo.description}
            </p>

            {/* Footer stats */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <div
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ background: repo.langColor }}
                />
                <span className="text-xs text-white/30 font-mono">{repo.language}</span>
              </div>
              <div className="flex items-center gap-1 text-white/30 text-xs font-mono">
                <StarIcon />
                <span>{repo.stars.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-1 text-white/30 text-xs font-mono">
                <ForkIcon />
                <span>{repo.forks}</span>
              </div>
              <div className="ml-auto text-[10px] font-mono text-white/20 tracking-wider">
                {repo.prs} merged PRs
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
