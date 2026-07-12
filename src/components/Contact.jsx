import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi'
import { profile } from '../data.js'

// NOTE: This form is UI-only. Wire the onSubmit handler up to a real
// endpoint (e.g. Formspree, EmailJS, or your own API route) before going live.
export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')
    setTimeout(() => {
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    }, 1200)
  }

  return (
    <section id="contact" className="relative bg-paper py-28 dark:bg-void">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-mono text-sm text-accent-blue"
        >
          // lets-talk
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="mt-2 font-display text-3xl font-semibold text-ink-dark dark:text-ink sm:text-4xl"
        >
          Have a project in mind?
        </motion.h2>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-5"
          >
            <a href={`mailto:${profile.email}`} className="glass flex items-center gap-4 rounded-xl p-4 transition hover:shadow-glow">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-blue/10 text-accent-blue">
                <FiMail />
              </span>
              <div>
                <div className="text-xs text-ink-darkmuted dark:text-ink-muted">Email</div>
                <div className="text-sm font-medium text-ink-dark dark:text-ink">{profile.email}</div>
              </div>
            </a>
            <a href={`tel:${profile.phone}`} className="glass flex items-center gap-4 rounded-xl p-4 transition hover:shadow-glow">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-blue/10 text-accent-blue">
                <FiPhone />
              </span>
              <div>
                <div className="text-xs text-ink-darkmuted dark:text-ink-muted">Phone</div>
                <div className="text-sm font-medium text-ink-dark dark:text-ink">{profile.phone}</div>
              </div>
            </a>
            <div className="glass flex items-center gap-4 rounded-xl p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-blue/10 text-accent-blue">
                <FiMapPin />
              </span>
              <div>
                <div className="text-xs text-ink-darkmuted dark:text-ink-muted">Location</div>
                <div className="text-sm font-medium text-ink-dark dark:text-ink">{profile.location}</div>
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="glass flex h-11 w-11 items-center justify-center rounded-xl transition hover:text-accent-blue"
              >
                <FiGithub />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="glass flex h-11 w-11 items-center justify-center rounded-xl transition hover:text-accent-blue"
              >
                <FiLinkedin />
              </a>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="glass rounded-2xl p-6 sm:p-8"
          >
            <div className="flex items-center gap-1.5 pb-4">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
              <span className="ml-3 font-mono text-xs text-ink-darkmuted dark:text-ink-muted">
                ~/send_message.sh
              </span>
            </div>

            <label className="block font-mono text-xs text-accent-blue">
              $ name
              <input
                required
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="mt-1.5 w-full rounded-lg border border-black/10 bg-transparent px-4 py-2.5 font-body text-sm text-ink-dark outline-none transition focus:border-accent-blue dark:border-white/10 dark:text-ink"
              />
            </label>

            <label className="mt-4 block font-mono text-xs text-accent-blue">
              $ email
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-lg border border-black/10 bg-transparent px-4 py-2.5 font-body text-sm text-ink-dark outline-none transition focus:border-accent-blue dark:border-white/10 dark:text-ink"
              />
            </label>

            <label className="mt-4 block font-mono text-xs text-accent-blue">
              $ message
              <textarea
                required
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                className="mt-1.5 w-full resize-none rounded-lg border border-black/10 bg-transparent px-4 py-2.5 font-body text-sm text-ink-dark outline-none transition focus:border-accent-blue dark:border-white/10 dark:text-ink"
              />
            </label>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-accent-blue px-6 py-3 font-medium text-white transition hover:brightness-110 disabled:opacity-60"
            >
              {status === 'sending' ? (
                'sending...'
              ) : status === 'sent' ? (
                'message sent ✓'
              ) : (
                <>
                  <FiSend /> run send_message()
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
