"use client";

import { motion } from "framer-motion";

const socials = [
  {
    label: "GitHub",
    href: "#",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
        <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z" />
      </svg>
    ),
  },
  {
    label: "Twitter / X",
    href: "#",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
        <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z" />
      </svg>
    ),
  },
  {
    label: "Blog / Medium",
    href: "#",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
        <path d="M9.025 8c0 2.485-1.99 4.5-4.45 4.5A4.475 4.475 0 0 1 .125 8c0-2.486 1.99-4.5 4.45-4.5A4.475 4.475 0 0 1 9.025 8zm4.95 0c0 2.34-1 4.236-2.225 4.236S9.525 10.339 9.525 8c0-2.34 1-4.236 2.225-4.236S13.975 5.661 13.975 8zM16 8c0 2.096-.35 3.795-.78 3.795-.43 0-.78-1.7-.78-3.795 0-2.096.35-3.795.78-3.795.43 0 .78 1.699.78 3.795z" />
      </svg>
    ),
  },
];

const services = [
  "Cloud Architecture",
  "Kubernetes Consulting",
  "CI/CD Pipeline Design",
  "FinOps & Cost Optimisation",
  "SRE & Incident Response",
  "Platform Engineering",
];

export default function Footer() {
  return (
    <footer className="relative bg-[#080808] overflow-hidden">
      {/* Divider glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c8f04c]/25 to-transparent" />

      {/* Ambient */}
      <div className="pointer-events-none absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[#c8f04c]/3 blur-[150px]" />

      {/* CTA block */}
      <div className="relative px-6 md:px-12 lg:px-24 pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          {/* Availability pill */}
          <div className="flex items-center gap-2 mb-8">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c8f04c] opacity-60" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#c8f04c]" />
            </span>
            <span className="text-xs font-mono tracking-[0.3em] text-[#c8f04c] uppercase">
              Available for new opportunities
            </span>
          </div>

          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-[1.05] mb-8">
            Let&apos;s build
            <br />
            <span className="text-[#c8f04c]">something reliable.</span>
          </h2>

          <p className="text-base md:text-lg text-white/40 max-w-xl leading-relaxed mb-12">
            Whether you need to scale your infrastructure, reduce cloud costs, or
            accelerate your deployment pipeline — I&apos;d love to help.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4">
            <motion.a
              href="mailto:aneesh@example.com"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group flex items-center gap-3 px-6 py-3.5 bg-[#c8f04c] text-[#080808] font-semibold text-sm rounded-xl hover:bg-[#d4f55a] transition-colors duration-200 cursor-pointer"
            >
              Send me an email
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="group-hover:translate-x-0.5 transition-transform">
                <path d="M1 7h12M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-3 px-6 py-3.5 glass rounded-xl text-sm text-white/60 hover:text-white border border-white/10 hover:border-white/20 transition-all duration-200 cursor-pointer font-medium"
            >
              Download Resume
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Services + Socials row */}
      <div className="relative border-t border-white/5 px-6 md:px-12 lg:px-24 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Services */}
          <div className="md:col-span-2">
            <p className="text-xs font-mono tracking-[0.3em] text-white/30 uppercase mb-6">
              Services
            </p>
            <div className="flex flex-wrap gap-2">
              {services.map((s, i) => (
                <motion.span
                  key={s}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.5 }}
                  className="px-3 py-1.5 text-xs font-mono tracking-wide text-white/40 border border-white/8 rounded-full hover:border-white/20 hover:text-white/60 transition-all duration-200 cursor-default"
                >
                  {s}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Socials */}
          <div>
            <p className="text-xs font-mono tracking-[0.3em] text-white/30 uppercase mb-6">
              Connect
            </p>
            <div className="flex flex-col gap-3">
              {socials.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 0.5 }}
                  className="flex items-center gap-3 text-sm text-white/35 hover:text-white transition-colors duration-200 group cursor-pointer"
                >
                  <span className="text-white/20 group-hover:text-white/60 transition-colors">
                    {link.icon}
                  </span>
                  {link.label}
                  <span className="ml-auto text-white/20 group-hover:text-white/40 text-xs">↗</span>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 px-6 md:px-12 lg:px-24 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-white/20 font-mono">
          © 2024 Aneesh S — All rights reserved
        </p>
        <p className="text-xs text-white/15 font-mono">
          Next.js · Framer Motion · Canvas · Tailwind
        </p>
      </div>
    </footer>
  );
}
