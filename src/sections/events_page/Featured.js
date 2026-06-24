'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'

export default function Featured() {
  return (
    <section className="relative bg-[var(--cream)] py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative md:col-span-7"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-[2px] shadow-[var(--shadow-soft)]">
              <Image
                src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2000&auto=format&fit=crop"
                alt="Lincoln-Reagan Annual Dinner"
                fill
                priority
                sizes="(max-width:768px) 100vw, 60vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--noir)]/80 via-[var(--noir)]/15 to-transparent" />
              <div className="absolute left-5 top-5 flex gap-2">
                <span className="rounded-full bg-[var(--cream)]/95 px-3 py-1 font-display text-[11px] tracking-[0.18em] text-[var(--wine)]">
                  AUG · 14
                </span>
                <span className="rounded-full bg-[var(--crimson)] px-3 py-1 text-[10px] tracking-[0.18em] uppercase text-[var(--cream)]">
                  Headliner
                </span>
              </div>
              <div className="absolute bottom-6 left-6 right-6 text-[var(--cream)]">
                <div className="text-[10px] tracking-[0.32em] uppercase opacity-80">
                  Charleston · The Mill Casino · 6:00 PM
                </div>
                <h2 className="mt-3 font-display text-3xl leading-tight md:text-4xl">
                  Lincoln-Reagan Annual Dinner
                </h2>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-center md:col-span-5"
          >
            <div className="flex items-center gap-3">
              <span className="inline-block h-px w-10 bg-[var(--wine)]/50" />
              <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--wine)]/80">
                Featured event
              </span>
            </div>
            <p className="mt-6 text-lg leading-relaxed text-[var(--ink-soft)]">
              Our signature evening of the year. Live auction, principled
              speakers, and the most influential gathering of organizers,
              candidates, and patrons in the region.
            </p>

            <ul className="mt-8 flex flex-col divide-y divide-[var(--wine)]/15 border-y border-[var(--wine)]/15 text-sm text-[var(--wine)]">
              {[
                ['Date', 'Friday, August 14'],
                ['Doors', '6:00 PM · Program 7:00 PM'],
                ['Venue', 'The Mill Casino · Charleston'],
                ['Attire', 'Business · Patriotic'],
                ['Tickets', '$95 individual · Tables from $750'],
              ].map(([k, v]) => (
                <li key={k} className="flex items-center justify-between py-3">
                  <span className="text-[10px] uppercase tracking-[0.28em] text-[var(--ink-soft)]">
                    {k}
                  </span>
                  <span>{v}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/get-involved"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[var(--crimson)] px-7 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-[var(--cream)]"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 -translate-y-full bg-[var(--wine)] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0"
                />
                <span className="relative z-10">Reserve seats</span>
                <svg className="relative z-10" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 7h8M7 3l4 4-4 4" />
                </svg>
              </Link>
              <Link href="/contact" className="ink-link text-[12px] uppercase tracking-[0.22em] text-[var(--wine)]">
                Questions? Contact us
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
