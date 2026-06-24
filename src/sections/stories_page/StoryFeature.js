'use client'

import Image from 'next/image'
import { motion } from 'motion/react'

export default function StoryFeature() {
  return (
    <section className="relative bg-[var(--cream)] py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-7"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-[2px] shadow-[var(--shadow-soft)]">
              <Image
                src="https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=2000&auto=format&fit=crop"
                alt="Town hall feature story"
                fill
                priority
                sizes="(max-width:768px) 100vw, 60vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--noir)]/70 via-transparent to-transparent" />
              <div className="absolute left-5 top-5 rounded-full bg-[var(--cream)]/95 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[var(--wine)]">
                Field Report · This week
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
            <div className="text-[10px] tracking-[0.32em] uppercase text-[var(--crimson)]">
              Coquille · 6 min read
            </div>
            <h2 className="mt-4 font-display text-[clamp(1.8rem,3.2vw,2.8rem)] leading-[1.1] tracking-tight text-[var(--wine)]">
              Door by door, the silent majority is becoming organized — and visible.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[var(--ink-soft)]">
              Five precincts. 1,200 doors. Three weeks of conversation. What we
              heard surprised even our most experienced organizers — and shaped
              our entire 2026 plan.
            </p>
            <div className="mt-8 inline-flex items-center gap-3 font-display text-[12px] uppercase tracking-[0.22em] text-[var(--crimson)]">
              <span>Featured this week</span>
              <span className="inline-block h-px w-12 bg-[var(--crimson)]" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
