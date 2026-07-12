import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { testimonials } from '../data.js'

// NOTE: These are placeholder quotes — swap in real references before publishing.
export default function Testimonials() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 5000)
    return () => clearInterval(id)
  }, [])

  const next = () => setIndex((i) => (i + 1) % testimonials.length)
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)

  return (
    <section id="testimonials" className="relative bg-paper py-28 dark:bg-void">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center font-mono text-sm text-accent-blue"
        >
          // kind-words
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="mt-2 text-center font-display text-3xl font-semibold text-ink-dark dark:text-ink sm:text-4xl"
        >
          What people say
        </motion.h2>

        <div className="relative mt-14 min-h-[220px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
              className="glass rounded-2xl p-8 text-center sm:p-10"
            >
              <p className="font-display text-xl leading-relaxed text-ink-dark dark:text-ink sm:text-2xl">
                “{testimonials[index].quote}”
              </p>
              <div className="mt-6 font-mono text-sm text-accent-blue">{testimonials[index].name}</div>
              <div className="text-xs text-ink-darkmuted dark:text-ink-muted">{testimonials[index].role}</div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-ink-darkmuted transition hover:border-accent-blue hover:text-accent-blue dark:border-white/10 dark:text-ink-muted"
          >
            <FiChevronLeft />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-2 w-2 rounded-full transition-all ${
                  i === index ? 'w-6 bg-accent-blue' : 'bg-ink-darkmuted/30 dark:bg-ink-muted/30'
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            aria-label="Next testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-ink-darkmuted transition hover:border-accent-blue hover:text-accent-blue dark:border-white/10 dark:text-ink-muted"
          >
            <FiChevronRight />
          </button>
        </div>
      </div>
    </section>
  )
}
