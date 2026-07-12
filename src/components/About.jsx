import React from 'react'
import { motion } from 'framer-motion'
import { profile } from '../data.js'

const stats = [
  { label: 'Projects shipped', value: '3+' },
  { label: 'Core languages', value: '4' },
  { label: 'Certifications', value: '5' },
]

export default function About() {
  return (
    <section id="about" className="relative bg-paper py-28 dark:bg-void">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-mono text-sm text-accent-blue"
        >
          // about-me
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="mt-2 font-display text-3xl font-semibold text-ink-dark dark:text-ink sm:text-4xl"
        >
          A developer who reads the whole stack trace
        </motion.h2>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_0.8fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <p className="whitespace-pre-line text-base leading-relaxed text-ink-darkmuted dark:text-ink-muted sm:text-lg">
              {profile.bio}
            </p>

            <div className="mt-10 grid grid-cols-3 gap-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.08 }}
                  className="glass rounded-xl p-4 text-center"
                >
                  <div className="font-display text-2xl font-semibold text-accent-blue">{s.value}</div>
                  <div className="mt-1 font-mono text-[11px] text-ink-darkmuted dark:text-ink-muted">
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="glass rounded-2xl p-6"
          >
            <div className="font-mono text-xs text-ink-darkmuted dark:text-ink-muted">quick-facts.json</div>
            <dl className="mt-4 space-y-4 font-mono text-sm">
              <div className="flex justify-between border-b border-black/5 pb-3 dark:border-white/10">
                <dt className="text-ink-darkmuted dark:text-ink-muted">location</dt>
                <dd className="text-ink-dark dark:text-ink">{profile.location}</dd>
              </div>
              <div className="flex justify-between border-b border-black/5 pb-3 dark:border-white/10">
                <dt className="text-ink-darkmuted dark:text-ink-muted">focus</dt>
                <dd className="text-ink-dark dark:text-ink">Backend & full-stack</dd>
              </div>
              <div className="flex justify-between border-b border-black/5 pb-3 dark:border-white/10">
                <dt className="text-ink-darkmuted dark:text-ink-muted">education</dt>
                <dd className="text-ink-dark dark:text-ink">B.Tech CE, 2026</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-darkmuted dark:text-ink-muted">status</dt>
                <dd className="text-accent-green">open to work</dd>
              </div>
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
