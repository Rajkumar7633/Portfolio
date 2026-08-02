"use client"

import { motion } from "framer-motion"

const experiences = [
  {
    company: "EPAM Systems",
    role: "Junior Software Engineer",
    period: "Jan 2026 – Jun 2026",
    location: "Hyderabad, Telangana",
    highlights: [
      "Completed enterprise engineering training in Core Java, OOP, Multithreading, LLD with SOLID principles",
      "Developed Spring Boot microservices for E-Commerce platform, resolving 50+ backend issues",
      "Built Travel Agency Platform (AWS) with Tour Booking Management, RBAC for 3 roles, 5+ production features",
      "Engineered AI Agent using MCP (Model Context Protocol), designated EPAM AI Native Engineer",
      "Certified Anthropic Claude Architect – Foundations (840/1000, Top 5K globally)",
    ],
  },
  {
    company: "McKinsey & Company",
    role: "Forward Program",
    period: "Sep 2025 – Dec 2025",
    location: "India",
    highlights: [
      "Strategic consulting and business acumen development",
      "Case study analysis and problem-solving methodology",
      "Leadership and analytical skills training",
    ],
  },
  {
    company: "Workfall",
    role: "Software Development Engineer Intern",
    period: "Jul 2025 – Sep 2025",
    location: "Remote - Singapore",
    highlights: [
      "Developed hospital backend system using Spring Boot and Java with PostgreSQL",
      "Engineered bulk email service capable of sending 200+ emails simultaneously",
      "Reduced notification delivery time by 85%",
      "Built secure REST APIs for healthcare data management",
    ],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

export function Experience() {
  return (
    <section className="relative py-28 px-8 md:px-12 lg:px-16 overflow-hidden">
      {/* Animated background gradients */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-40 right-0 w-96 h-96 bg-accent/8 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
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
          <p className="font-mono text-xs tracking-[0.3em] text-accent/80 mb-4">03 — PROFESSIONAL JOURNEY</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 md:gap-8">
            <div>
              <h2 className="font-sans text-5xl md:text-6xl font-light text-balance leading-tight">
                Experience &
                <span className="block text-accent/80">Impact</span>
              </h2>
            </div>
            <p className="text-muted-foreground max-w-lg leading-relaxed">Building scalable systems and AI solutions that drive measurable business impact</p>
          </div>
        </motion.div>

        {/* Experience Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-8"
        >
          {experiences.map((exp, index) => (
            <motion.div key={index} variants={itemVariants} className="group relative">
              {/* Timeline connector */}
              <div className="absolute -left-4 top-0 flex flex-col items-center">
                <div className="w-3 h-3 rounded-full bg-accent/60 ring-4 ring-background/50 group-hover:ring-accent/30 group-hover:w-4 group-hover:h-4 transition-all duration-300" />
                {index < experiences.length - 1 && (
                  <div className="w-0.5 h-40 bg-gradient-to-b from-accent/40 to-accent/0 mt-4" />
                )}
              </div>

              {/* Experience Card */}
              <div className="pl-8 md:pl-12">
                <div className="backdrop-blur-xl bg-gradient-to-br from-card/60 to-card/30 border border-accent/20 rounded-2xl p-8 md:p-10 hover:border-accent/50 hover:from-card/80 hover:to-card/50 transition-all duration-500 hover:shadow-2xl hover:shadow-accent/10 group-hover:translate-x-2">
                  {/* Header with company and role */}
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-1.5 h-8 bg-gradient-to-b from-accent to-accent/50 rounded-full" />
                        <div>
                          <h3 className="text-2xl md:text-3xl font-semibold text-foreground tracking-tight">{exp.company}</h3>
                          <p className="text-base md:text-lg text-accent/90 font-medium mt-1">{exp.role}</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-mono text-muted-foreground/80 bg-secondary/50 px-3 py-1 rounded-lg inline-block">{exp.period}</p>
                      <p className="text-sm text-muted-foreground mt-2">📍 {exp.location}</p>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-gradient-to-r from-accent/20 via-accent/10 to-transparent mb-6" />

                  {/* Highlights */}
                  <div className="grid gap-3">
                    {exp.highlights.map((highlight, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        viewport={{ once: true }}
                        className="flex gap-4 items-start group/item"
                      >
                        <div className="flex-shrink-0 mt-1">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent/60 group-hover/item:bg-accent group-hover/item:scale-125 transition-all duration-300" />
                        </div>
                        <p className="text-muted-foreground/90 leading-relaxed text-base group-hover/item:text-foreground/80 transition-colors">{highlight}</p>
                      </motion.div>
                    ))}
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
