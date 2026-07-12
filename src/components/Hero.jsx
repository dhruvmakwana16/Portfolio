import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiArrowDown, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import ParticlesBackground from './ParticlesBackground.jsx'
import { profile } from '../data.js'

const roles = ['Full Stack Developer', 'MERN Stack Engineer', 'Backend & API Builder', 'Problem Solver']

function useTypewriter(words, speed = 70, pause = 1400) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex % words.length]
    let timeout

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), speed)
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), speed / 2)
    } else if (deleting && text.length === 0) {
      setDeleting(false)
      setWordIndex((i) => i + 1)
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, wordIndex, words, speed, pause])

  return text
}

export default function Hero() {
  const typed = useTypewriter(roles)

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-paper pt-28 dark:bg-void"
    >
      <div className="absolute inset-0 bg-grid-light bg-grid dark:bg-grid-dark [mask-image:radial-gradient(ellipse_60%_60%_at_50%_30%,black,transparent)]" />
      <ParticlesBackground />

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent-green/30 bg-accent-green/10 px-3 py-1 font-mono text-xs text-accent-green">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-green" />
            available for opportunities
          </span>

          <h1 className="font-display text-4xl font-semibold leading-[1.1] text-ink-dark dark:text-ink sm:text-5xl lg:text-6xl">
            Hi, I'm {profile.name.split(' ')[0]} —
            <br />
            <span className="text-gradient">{typed}</span>
            <span className="ml-1 inline-block w-[2px] animate-blink bg-accent-blue align-middle" style={{ height: '0.85em' }} />
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-darkmuted dark:text-ink-muted sm:text-lg">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="rounded-xl bg-accent-blue px-6 py-3 font-medium text-white shadow-glow transition hover:brightness-110"
            >
              View my work
            </button>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="rounded-xl border border-black/10 px-6 py-3 font-medium text-ink-dark transition hover:border-accent-blue hover:text-accent-blue dark:border-white/15 dark:text-ink"
            >
              Get in touch
            </button>
          </div>

          <div className="mt-8 flex items-center gap-4 text-ink-darkmuted dark:text-ink-muted">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="transition hover:text-accent-blue">
              <FiGithub size={20} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition hover:text-accent-blue">
              <FiLinkedin size={20} />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="transition hover:text-accent-blue">
              <FiMail size={20} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
          className="relative hidden lg:block"
        >
          <div className="glass animate-float rounded-2xl p-1 shadow-2xl">
            <div className="flex items-center gap-1.5 rounded-t-xl bg-black/5 px-4 py-3 dark:bg-white/5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
              <span className="ml-3 font-mono text-xs text-ink-darkmuted dark:text-ink-muted">profile.py</span>
            </div>
            <pre className="overflow-x-auto rounded-b-xl px-5 py-6 font-mono text-[13px] leading-7 text-ink-darkmuted dark:text-ink-muted">
<span className="text-accent-blue">class</span> <span className="text-accent-green">Developer</span>:{'\n'}
{'    '}<span className="text-accent-blue">def</span> <span className="text-accent-amber">__init__</span>(self):{'\n'}
{'        '}self.name = <span className="text-accent-green">"{profile.name}"</span>{'\n'}
{'        '}self.role = <span className="text-accent-green">"Full Stack Dev"</span>{'\n'}
{'        '}self.stack = [<span className="text-accent-green">"React"</span>, <span className="text-accent-green">"Node"</span>,{'\n'}
{'                      '}<span className="text-accent-green">"Python"</span>, <span className="text-accent-green">"SQL"</span>]{'\n'}
{'        '}self.learning = <span className="text-accent-blue">True</span>{'\n\n'}
{'    '}<span className="text-accent-blue">def</span> <span className="text-accent-amber">ship</span>(self):{'\n'}
{'        '}<span className="text-accent-blue">return</span> <span className="text-accent-green">"clean, working code"</span>
            </pre>
          </div>
        </motion.div>
      </div>

      <motion.button
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        aria-label="Scroll to About"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-ink-darkmuted dark:text-ink-muted"
      >
        <FiArrowDown size={22} />
      </motion.button>
    </section>
  )
}
