import React from 'react'
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from 'react-icons/fi'
import { profile } from '../data.js'

export default function Footer() {
  return (
    <footer className="relative border-t border-black/5 bg-paper py-10 dark:border-white/10 dark:bg-void">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <p className="font-mono text-xs text-ink-darkmuted dark:text-ink-muted">
          © {new Date().getFullYear()} {profile.name}. Built with React, Tailwind CSS & Framer Motion.
        </p>

        <div className="flex items-center gap-4">
          <a href={profile.github} target="_blank" rel="noreferrer" className="text-ink-darkmuted transition hover:text-accent-blue dark:text-ink-muted">
            <FiGithub size={18} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-ink-darkmuted transition hover:text-accent-blue dark:text-ink-muted">
            <FiLinkedin size={18} />
          </a>
          <a href={`mailto:${profile.email}`} className="text-ink-darkmuted transition hover:text-accent-blue dark:text-ink-muted">
            <FiMail size={18} />
          </a>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-black/10 text-ink-darkmuted transition hover:border-accent-blue hover:text-accent-blue dark:border-white/10 dark:text-ink-muted"
          >
            <FiArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  )
}
