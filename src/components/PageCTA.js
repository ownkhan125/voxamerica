'use client'

import Link from 'next/link'
import { motion } from 'motion/react'

export default function PageCTA({
  eyebrow = 'Get Involved',
  title,
  body,
  primaryHref = '/get-involved',
  primaryLabel = 'Join the movement',
  secondaryHref = '/contact',
  secondaryLabel = 'Send a note',
}) {
  return (
    <section className="relative overflow-hidden bg-[var(--cream)] py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="relative overflow-hidden rounded-3xl bg-[var(--wine)] px-8 py-16 text-[var(--cream)] shadow-[var(--shadow-soft)] md:px-14 md:py-20">
          {/* Soft accent gradient */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[var(--crimson)]/40 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[var(--noir)]/60 blur-3xl"
          />

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
            className="relative flex items-center gap-3"
          >
            <span className="inline-block h-px w-12 bg-[var(--cream)]/40" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--cream)]/70">
              {eyebrow}
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="relative mt-6 max-w-[18ch] font-display text-[clamp(2rem,4.4vw,3.6rem)] leading-[1] tracking-tight"
          >
            {title}
          </motion.h2>

          {body && (
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative mt-6 max-w-xl text-pretty text-base leading-relaxed text-[var(--cream)]/85"
            >
              {body}
            </motion.p>
          )}

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              href={primaryHref}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[var(--crimson)] px-7 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-[var(--cream)]"
            >
              <span
                aria-hidden
                className="absolute inset-0 -translate-y-full bg-[var(--cream)] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0"
              />
              <span className="relative z-10 transition-colors duration-500 group-hover:text-[var(--wine)]">
                {primaryLabel}
              </span>
              <svg
                className="relative z-10 transition-all duration-500 group-hover:translate-x-0.5 group-hover:text-[var(--wine)]"
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M3 7h8M7 3l4 4-4 4" />
              </svg>
            </Link>
            <Link
              href={secondaryHref}
              className="ink-link text-[12px] uppercase tracking-[0.22em] text-[var(--cream)]/85"
            >
              {secondaryLabel}
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
