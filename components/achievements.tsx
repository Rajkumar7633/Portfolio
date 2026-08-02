"use client"

import { motion } from "framer-motion"

const achievements = [
  {
    title: "LeetCode Competitive Programmer",
    subtitle: "4★ Rating (1755)",
    description: "2050+ problems solved across all platforms with 500-day coding streak. Advanced data structures & algorithms mastery.",
    icon: "💻",
  },
  {
    title: "Anthropic Claude Certified Architect",
    subtitle: "Foundations — 840/1000",
    description: "Top 5K globally. Expert in AI architecture, agentic pipelines, MCP, and enterprise-grade generative AI design patterns.",
    icon: "🤖",
  },
  {
    title: "CodeChef Competitive Programmer",
    subtitle: "4★ Rating (1975)",
    description: "Advanced algorithmic problem-solving with expertise in dynamic programming, graph algorithms, and optimization techniques.",
    icon: "⚡",
  },
  {
    title: "Codeforces Specialist",
    subtitle: "Rating 1431",
    description: "Competitive programming expertise across contest formats and problem complexity levels.",
    icon: "🎯",
  },
  {
    title: "ServiceNow Certified",
    subtitle: "CSA & CAD",
    description: "System Administrator & Application Developer. IT service management, workflow automation, and enterprise application development.",
    icon: "⚙️",
  },
  {
    title: "Google Cloud & AWS Certified",
    subtitle: "ML, AI, Cloud Ops",
    description: "Google Cloud Computing Foundations, AI Essentials, AWS Getting Started with Cloud Ops, Goldman Sachs Job Simulation.",
    icon: "☁️",
  },
  {
    title: "Hackathon Finalist",
    subtitle: "HACK-X-NIET 2023",
    description: "Top team among 200+ teams in 24-hour hackathon competition showcasing innovation and technical execution.",
    icon: "🏆",
  },
  {
    title: "Social Winter of Code Contributor",
    subtitle: "Open Source Developer",
    description: "Contributed to open-source projects using React.js and Node.js, collaborating with developers globally.",
    icon: "🌍",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

export function Achievements() {
  return (
    <section className="relative py-28 px-8 md:px-12 lg:px-16 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/3 -left-40 w-80 h-80 bg-accent/6 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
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
          <p className="font-mono text-xs tracking-[0.3em] text-accent/80 mb-4">05 — ACHIEVEMENTS & CERTIFICATIONS</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 md:gap-8">
            <h2 className="font-sans text-5xl md:text-6xl font-light text-balance leading-tight">
              Recognition
              <span className="block text-accent/70">& Credentials</span>
            </h2>
            <p className="text-muted-foreground max-w-sm leading-relaxed">Certifications and accolades across competitive programming, cloud, and enterprise platforms</p>
          </div>
        </motion.div>

        {/* Achievements Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group"
            >
              {/* Achievement Card */}
              <div className="relative h-full backdrop-blur-xl bg-gradient-to-br from-card/60 to-card/30 border border-accent/15 rounded-2xl p-8 hover:border-accent/40 transition-all duration-500 hover:shadow-2xl hover:shadow-accent/10 hover:-translate-y-1">
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/5 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />

                <div className="relative space-y-5">
                  {/* Icon Badge */}
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-accent/15 group-hover:bg-accent/25 transition-all duration-300 group-hover:scale-110">
                    <span className="text-2xl">{achievement.icon}</span>
                  </div>

                  {/* Title and Subtitle */}
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold text-foreground leading-tight group-hover:text-accent transition-colors duration-300">
                      {achievement.title}
                    </h3>
                    <p className="text-sm font-mono text-accent/80 mt-2 tracking-wider">
                      {achievement.subtitle}
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-gradient-to-r from-accent/20 to-transparent" />

                  {/* Description */}
                  <p className="text-sm md:text-base text-muted-foreground/90 leading-relaxed group-hover:text-muted-foreground transition-colors duration-300">
                    {achievement.description}
                  </p>

                  {/* Hover indicator */}
                  <div className="flex items-center gap-2 text-accent/0 group-hover:text-accent/80 transition-all duration-300">
                    <span className="text-xs font-mono">CREDENTIAL</span>
                    <div className="w-6 h-px bg-accent/0 group-hover:bg-accent/50 transition-all duration-300" />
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
