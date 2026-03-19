"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    role: "Senior DevOps Engineer",
    company: "Zephyr Cloud",
    period: "2023 — Present",
    type: "Full-time",
    description:
      "Leading platform engineering for a hyper-growth SaaS company. Architected a multi-region EKS infrastructure serving 50M+ daily requests. Reduced deployment frequency from weekly to 40+ deploys/day via GitOps-driven pipelines.",
    tags: ["Kubernetes", "AWS", "ArgoCD", "Terraform", "Prometheus"],
    color: "#c8f04c",
    current: true,
  },
  {
    role: "DevOps Engineer",
    company: "Nexum Systems",
    period: "2021 — 2023",
    type: "Full-time",
    description:
      "Built CI/CD pipelines from scratch for a legacy monolith migration to microservices. Implemented blue-green and canary deployments, reducing rollback time by 80%. Managed 200+ node Kubernetes clusters across 3 cloud providers.",
    tags: ["GKE", "Docker", "Jenkins", "Ansible", "Grafana"],
    color: "#7DF9FF",
    current: false,
  },
  {
    role: "Cloud Infrastructure Engineer",
    company: "Orbis Data",
    period: "2020 — 2021",
    type: "Full-time",
    description:
      "Managed data pipeline infrastructure on GCP for a real-time analytics platform. Automated provisioning with Terraform, reducing environment spin-up from 3 days to 15 minutes. Achieved SOC2 compliance for cloud workloads.",
    tags: ["GCP", "Terraform", "BigQuery", "Pub/Sub", "Python"],
    color: "#BF9FFF",
    current: false,
  },
  {
    role: "Systems & Infrastructure Intern",
    company: "ByteForge Labs",
    period: "2019 — 2020",
    type: "Internship",
    description:
      "First exposure to large-scale Linux systems administration and on-prem virtualisation. Wrote automation scripts in Bash and Python that saved 8+ hours of manual ops per week.",
    tags: ["Linux", "VMware", "Bash", "Python", "Nagios"],
    color: "#FF8A65",
    current: false,
  },
];

export default function Timeline() {
  return (
    <section className="relative bg-[#080808] py-32 px-6 md:px-12 lg:px-24 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#BF9FFF]/20 to-transparent" />
      <div className="pointer-events-none absolute top-0 left-1/4 w-[400px] h-[400px] rounded-full bg-[#BF9FFF]/3 blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mb-20"
      >
        <span className="text-xs font-mono tracking-[0.3em] text-[#BF9FFF] uppercase">
          Experience
        </span>
        <h2 className="mt-4 text-4xl md:text-6xl font-bold tracking-tight text-white">
          Career Path.
        </h2>
        <p className="mt-4 text-white/40 max-w-md text-sm leading-relaxed">
          Five years building and scaling infrastructure across startups and
          scale-ups.
        </p>
      </motion.div>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#BF9FFF]/40 via-white/10 to-transparent" />

        <div className="space-y-12">
          {experiences.map((exp, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative flex flex-col md:flex-row items-start gap-8 ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div
                  className="absolute left-4 md:left-1/2 top-6 w-3 h-3 rounded-full border-2 border-[#080808] -translate-x-1/2 z-10"
                  style={{
                    background: exp.color,
                    boxShadow: `0 0 16px ${exp.color}80`,
                  }}
                />

                {/* Spacer for centering */}
                <div className="hidden md:block md:w-1/2" />

                {/* Card */}
                <div className="ml-10 md:ml-0 md:w-1/2 md:px-8">
                  <div className="group glass glass-hover rounded-2xl p-6 relative overflow-hidden">
                    {/* Glow */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                      style={{
                        background: `radial-gradient(circle at 0% 0%, ${exp.color}10, transparent 60%)`,
                      }}
                    />

                    {/* Top meta */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <span
                          className="text-[10px] font-mono tracking-[0.3em] uppercase"
                          style={{ color: exp.color }}
                        >
                          {exp.period}
                        </span>
                        {exp.current && (
                          <span className="ml-3 px-2 py-0.5 text-[9px] font-mono tracking-wider rounded-full bg-[#c8f04c]/10 text-[#c8f04c] border border-[#c8f04c]/20">
                            Current
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] font-mono text-white/25 tracking-wider">
                        {exp.type}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white mb-0.5">
                      {exp.role}
                    </h3>
                    <p
                      className="text-sm font-medium mb-4"
                      style={{ color: exp.color }}
                    >
                      {exp.company}
                    </p>
                    <p className="text-sm text-white/40 leading-relaxed mb-5">
                      {exp.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 text-[10px] font-mono tracking-wide rounded-full border border-white/10 text-white/35"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
