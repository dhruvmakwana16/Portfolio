import React from 'react'
import { motion } from 'framer-motion'
import { FiCode, FiServer, FiShield, FiBarChart2 } from 'react-icons/fi'
import { services } from '../data.js'

const icons = {
  code: FiCode,
  server: FiServer,
  shield: FiShield,
  chart: FiBarChart2,
}

export default function Services() {
  return (
    <section id="services" className="relative bg-paper py-28 dark:bg-void">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-mono text-sm text-accent-blue"
        >
          // what-i-do
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="mt-2 font-display text-3xl font-semibold text-ink-dark dark:text-ink sm:text-4xl"
        >
          How I can help
        </motion.h2>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const Icon = icons[s.icon]
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="glass rounded-2xl p-6 transition-shadow hover:shadow-glow"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-blue/10 text-accent-blue">
                  <Icon size={20} />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-ink-dark dark:text-ink">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-darkmuted dark:text-ink-muted">
                  {s.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
