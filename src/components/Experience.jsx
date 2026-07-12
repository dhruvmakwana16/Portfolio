import React from 'react'
import { motion } from 'framer-motion'
import { experience, certificates } from '../data.js'

export default function Experience() {
  return (
    <section id="experience" className="relative bg-paper py-28 dark:bg-void">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-mono text-sm text-accent-blue"
        >
          // education-and-certifications
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="mt-2 font-display text-3xl font-semibold text-ink-dark dark:text-ink sm:text-4xl"
        >
          The commit history
        </motion.h2>

        <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative border-l border-black/10 pl-8 dark:border-white/10">
            {experience.map((e, i) => (
              <motion.div
                key={e.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="relative pb-12 last:pb-0"
              >
                <span className="absolute -left-[calc(2rem+5px)] top-1 h-3 w-3 rounded-full border-2 border-accent-blue bg-paper dark:bg-void" />
                <span className="font-mono text-xs text-accent-blue">{e.year}</span>
                <h3 className="mt-1 font-display text-lg font-semibold text-ink-dark dark:text-ink">
                  {e.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-ink-darkmuted dark:text-ink-muted">{e.org}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-darkmuted dark:text-ink-muted">
                  {e.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass h-fit rounded-2xl p-6"
          >
            <div className="font-mono text-xs text-ink-darkmuted dark:text-ink-muted">certifications.log</div>
            <ul className="mt-4 space-y-3">
              {certificates.map((c, i) => (
                <motion.li
                  key={c}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-start gap-3 text-sm text-ink-dark dark:text-ink"
                >
                  <span className="mt-1 text-accent-green">✓</span>
                  <span>{c}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
