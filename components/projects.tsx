"use client"

import { motion } from "framer-motion"

const projects = [
  {
    title: "API Monitoring Dashboard",
    description: "Enterprise-grade real-time API monitoring platform tracking 4,800+ API requests across 6 microservices with advanced distributed tracing and intelligent alerting.",
    tech: ["Next.js", "TypeScript", "Express.js", "PostgreSQL", "Server-Sent Events", "OpenTelemetry", "Threshold Alerting"],
    achievements: [
      "99.98% uptime accuracy with real-time metrics",
      "60% reduction in incident detection and response time",
      "Distributed tracing with OpenTelemetry integration",
      "Server-Sent Events for real-time dashboard updates",
      "Production-ready monitoring system",
    ],
    period: "Jan 2025 – May 2025",
  },
  {
    title: "TalentSync AI",
    description: "Scalable multi-tenant AI recruitment platform automating candidate screening, resume parsing, and real-time coding assessments with LLM integration.",
    tech: ["Next.js", "Node.js", "MongoDB", "Redis", "Gemini AI LLM", "Socket.io", "LiveKit", "Upstash"],
    achievements: [
      "40% reduction in candidate screening time using Gemini LLM",
      "Automated ATS benchmarking and intelligent resume parsing",
      "Real-time notifications under 200ms via Upstash Redis caching",
      "Interactive coding assessment pipeline with Socket.io",
      "Multi-tenant architecture with role-based access control",
    ],
    period: "Oct 2025 – Jan 2026",
  },
  {
    title: "AdvancePay — Payment Gateway",
    description: "Production-grade payment gateway built with Clean Architecture, handling 10,000+ TPS with comprehensive payment lifecycle management across 150+ payment methods.",
    tech: ["Go (Gin)", "Next.js", "PostgreSQL", "Redis", "Apache Kafka", "JWT", "Clean Architecture"],
    achievements: [
      "10,000+ TPS capacity with p95 API response under 200ms",
      "Support for 150+ payment methods (UPI, cards, net banking)",
      "Complete payment lifecycle: create, capture, refund",
      "Merchant onboarding with KYC verification and JWT auth",
      "Real-time transaction monitoring with admin dashboard",
      "Mock traffic simulation and load testing infrastructure",
    ],
    period: "Feb 2025 – May 2025",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

export function Projects() {
  return (
    <section className="relative py-28 px-8 md:px-12 lg:px-16 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-accent/6 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/4 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <p className="font-mono text-xs tracking-[0.3em] text-accent/80 mb-4">04 — FEATURED PROJECTS</p>
          <h2 className="font-sans text-5xl md:text-6xl font-light text-balance leading-tight">
            Notable Works
            <span className="block text-accent/70">& Solutions</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mt-6 leading-relaxed">
            Enterprise systems handling millions of transactions and advanced AI integrations
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-8 lg:gap-10"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative"
            >
              {/* Project Card */}
              <div className="relative backdrop-blur-xl bg-gradient-to-br from-card/60 to-card/30 border border-accent/15 rounded-2xl overflow-hidden hover:border-accent/40 transition-all duration-500 hover:shadow-2xl hover:shadow-accent/5">
                {/* Gradient accent on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-accent/0 via-accent/5 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative p-8 md:p-10 lg:p-12">
                  {/* Header */}
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8">
                    <div className="flex-1">
                      <div className="inline-flex items-center gap-3 mb-4">
                        <div className="w-1 h-8 bg-gradient-to-b from-accent to-accent/50 rounded-full" />
                        <div>
                          <p className="text-sm font-mono text-accent/80 tracking-wider">PROJECT {index + 1}</p>
                          <h3 className="text-3xl md:text-4xl font-semibold text-foreground mt-1">{project.title}</h3>
                        </div>
                      </div>
                      <p className="text-muted-foreground/90 leading-relaxed text-base md:text-lg max-w-2xl mt-4">
                        {project.description}
                      </p>
                    </div>
                    <div className="flex-shrink-0 text-right">
                      <p className="text-sm font-mono text-muted-foreground/80 bg-secondary/40 px-4 py-2 rounded-lg inline-block">
                        {project.period}
                      </p>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-gradient-to-r from-accent/20 via-accent/10 to-transparent mb-8" />

                  {/* Tech Stack */}
                  <div className="mb-8">
                    <p className="text-sm font-mono text-muted-foreground/70 tracking-widest mb-4">TECH STACK</p>
                    <div className="flex flex-wrap gap-3">
                      {project.tech.map((tech, i) => (
                        <motion.span
                          key={i}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.05 }}
                          viewport={{ once: true }}
                          className="px-4 py-2 rounded-lg bg-accent/10 text-accent/90 font-mono text-xs font-medium hover:bg-accent/20 hover:text-accent transition-all duration-300 cursor-default"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Key Achievements */}
                  <div>
                    <p className="text-sm font-mono text-muted-foreground/70 tracking-widest mb-4">KEY ACHIEVEMENTS</p>
                    <ul className="grid gap-3">
                      {project.achievements.map((achievement, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.08 }}
                          viewport={{ once: true }}
                          className="flex gap-4 items-start group/achievement"
                        >
                          <div className="flex-shrink-0 mt-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-accent/60 group-hover/achievement:bg-accent group-hover/achievement:scale-150 transition-all duration-300" />
                          </div>
                          <span className="text-muted-foreground/85 leading-relaxed group-hover/achievement:text-foreground/90 transition-colors">
                            {achievement}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
