"use client"

import { motion } from "framer-motion"

const contactLinks = [
  { label: "Email", value: "raj.kumarcse58@gmail.com", href: "mailto:raj.kumarcse58@gmail.com", icon: "✉️" },
  { label: "Mobile", value: "+91 7633023155", href: "tel:+917633023155", icon: "📱" },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/raj-kumar-56174422b",
    href: "https://www.linkedin.com/in/raj-kumar-56174422b",
    icon: "💼",
  },
  { label: "GitHub", value: "github.com/Rajkumar7633", href: "https://github.com/Rajkumar7633", icon: "🔧" },
  { label: "LeetCode", value: "LeetCode.com/u/RajKumar7633", href: "https://leetcode.com/u/RajKumar7633", icon: "💻" },
  { label: "CodeChef", value: "codechef.com/users/epam_code", href: "https://codechef.com/users/epam_code", icon: "🏆" },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

export function Contact() {
  return (
    <section className="relative py-28 px-8 md:px-12 lg:px-16 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-1/3 w-96 h-96 bg-accent/6 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="font-mono text-xs tracking-[0.3em] text-accent/80 mb-4">06 — GET IN TOUCH</p>
          <h2 className="font-sans text-5xl md:text-6xl font-light text-balance leading-tight mb-6">
            Let&apos;s
            <span className="block text-accent/70">Connect</span>
          </h2>
          <p className="text-lg text-muted-foreground/90 max-w-2xl mx-auto leading-relaxed">
            Open to collaborations, opportunities, and interesting conversations. Reach out via any of these channels.
          </p>
        </motion.div>

        {/* Contact Links Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {contactLinks.map((link, index) => (
            <motion.a
              key={index}
              href={link.href}
              target={link.href.startsWith("mailto") || link.href.startsWith("tel") ? undefined : "_blank"}
              rel="noopener noreferrer"
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="group relative"
            >
              {/* Card */}
              <div className="relative h-full backdrop-blur-xl bg-gradient-to-br from-card/60 to-card/30 border border-accent/15 rounded-2xl p-8 hover:border-accent/40 transition-all duration-500 hover:shadow-2xl hover:shadow-accent/10">
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/5 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />

                <div className="relative space-y-4">
                  {/* Icon */}
                  <div className="text-4xl group-hover:scale-110 transition-transform duration-300">
                    {link.icon}
                  </div>

                  {/* Label */}
                  <p className="font-mono text-xs text-accent/80 tracking-widest uppercase">
                    {link.label}
                  </p>

                  {/* Value */}
                  <p className="text-lg md:text-xl font-semibold text-foreground break-all group-hover:text-accent transition-colors duration-300">
                    {link.value}
                  </p>

                  {/* Divider */}
                  <div className="h-px bg-gradient-to-r from-accent/20 to-transparent pt-4" />

                  {/* Hover indicator */}
                  <div className="flex items-center gap-2 text-accent/0 group-hover:text-accent/70 transition-all duration-300 text-sm font-mono">
                    <span>CLICK TO CONNECT</span>
                    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-accent/10 border border-accent/30">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <p className="text-sm font-mono text-accent/90">Open to opportunities</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
