import React from 'react'
import { motion } from 'framer-motion'
import { FiArrowUpRight } from 'react-icons/fi'
import { projects } from '../data.js'

export default function Projects() {
  return (
    <section id="projects" className="relative bg-paper py-28 dark:bg-void">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-mono text-sm text-accent-blue"
        >
          // selected-work
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="mt-2 font-display text-3xl font-semibold text-ink-dark dark:text-ink sm:text-4xl"
        >
          Projects worth a closer look
        </motion.h2>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {projects.map((p, i) => (
            <motion.a
              key={p.title}
              href={p.link}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass group flex flex-col rounded-2xl p-6 transition-shadow hover:shadow-glow"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-xs text-ink-darkmuted dark:text-ink-muted">
                  0{i + 1}
                </span>
                <FiArrowUpRight
                  className="text-ink-darkmuted transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent-blue dark:text-ink-muted"
                  size={18}
                />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-ink-dark dark:text-ink">
                {p.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-darkmuted dark:text-ink-muted">
                {p.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-accent-blue/10 px-2.5 py-1 font-mono text-[11px] text-accent-blue"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
