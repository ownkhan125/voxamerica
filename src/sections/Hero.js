'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'motion/react'
import SplitWords from '@/components/SplitWords'
import { fadeIn, fadeUp, stagger } from '@/animations/fadeIn'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08])
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '-20%'])
  const veilOpacity = useTransform(scrollYProgress, [0, 1], [0.6, 0.85])

  return (
    <section
      ref={ref}
      className="relative isolate flex h-screen min-h-[640px] w-full flex-col overflow-hidden bg-[var(--wine)] text-[var(--cream)]"
    >
      {/* Image layer */}
      <motion.div
        style={{ y: imgY, scale: imgScale }}
        className="absolute inset-0 -z-10"
      >
        <Image
          src="https://images.unsplash.com/photo-1494172961521-33799ddd43a5?q=80&w=2000&auto=format&fit=crop"
          alt="American flag in motion against dramatic light"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <motion.div
          style={{ opacity: veilOpacity }}
          className="absolute inset-0 bg-gradient-to-b from-[var(--wine)]/55 via-[var(--wine)]/70 to-[var(--noir)]/90"
        />
        <div className="absolute inset-0 mix-blend-overlay opacity-25 bg-[radial-gradient(circle_at_20%_20%,rgba(241,226,209,0.5),transparent_55%)]" />
      </motion.div>

      {/* Subtle grid */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(var(--cream) 1px, transparent 1px), linear-gradient(90deg, var(--cream) 1px, transparent 1px)',
          backgroundSize: '90px 90px',
        }}
      />

      {/* Main composition */}
      <motion.div
        style={{ y: titleY }}
        className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-between px-5 pt-24 pb-8 sm:px-6 md:px-10 md:pt-28 md:pb-10"
      >
        {/* Eyebrow row */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-between"
        >
          <span className="hidden items-center gap-3 text-[10px] tracking-[0.4em] uppercase text-[var(--cream)]/70 md:flex">
            <span className="inline-block h-px w-8 bg-[var(--cream)]/40" />
            Est. 1776 · For The Republic
          </span>
          <span className="hidden items-center gap-3 text-[10px] tracking-[0.4em] uppercase text-[var(--cream)]/70 md:flex">
            A Movement, Not A Moment
            <span className="inline-block h-px w-8 bg-[var(--cream)]/40" />
          </span>
        </motion.div>

        {/* Centerpiece — vertically centered */}
        <div className="flex flex-col">
          <motion.div
            variants={stagger(0.06, 0.3)}
            initial="hidden"
            animate="visible"
            className="max-w-[20ch]"
          >
            <motion.span
              variants={fadeIn}
              className="pill border-[var(--cream)]/30 bg-[var(--cream)]/10 text-[var(--cream)]"
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--crimson)]" />
              Voice of the People
            </motion.span>
          </motion.div>

          <h1 className="mt-6 font-display text-[clamp(2.6rem,7.2vw,6.5rem)] leading-[0.95] tracking-[-0.01em]">
            <SplitWords text="The Voice" delay={0.15} stagger={0.07} className="block" />
            <SplitWords
              text="That Built America."
              delay={0.5}
              stagger={0.06}
              className="block text-[var(--crimson)]"
            />
          </h1>

          <div className="mt-8 grid grid-cols-1 items-end gap-8 md:grid-cols-12 md:gap-10">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-md text-pretty text-[15px] leading-relaxed text-[var(--cream)]/85 md:col-span-5 md:text-base"
            >
              We are families, veterans, small business owners and neighbors — united around
              liberty, faith, and the everyday work of making our communities thrive.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.35, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-4 md:col-span-7 md:col-start-6 md:justify-end"
            >
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--crimson)] px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-[var(--cream)] transition-transform hover:-translate-y-0.5"
              >
                Discover Our Mission
                <svg
                  className="transition-transform duration-500 group-hover:translate-x-1"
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
                href="/stories"
                className="ink-link text-[12px] uppercase tracking-[0.22em] text-[var(--cream)]/85"
              >
                Hear From Neighbors
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Bottom bar */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.6 }}
          className="flex items-end justify-between gap-6 pt-6"
        >
          <div className="flex items-center gap-3">
            <span className="dot-pulse inline-block h-2 w-2 rounded-full bg-[var(--crimson)]" />
            <span className="text-[10px] tracking-[0.3em] uppercase text-[var(--cream)]/75">
              Now Mobilizing · 2026 Cycle
            </span>
          </div>

          {/* Pillar mini-stats — kept compact */}
          <div className="hidden gap-6 lg:flex">
            {HERO_PILLARS.map((p) => (
              <div key={p.label} className="border-l border-[var(--cream)]/25 pl-3">
                <div className="font-display text-lg leading-none text-[var(--cream)]">
                  {p.value}
                </div>
                <div className="mt-1.5 text-[9px] uppercase tracking-[0.22em] text-[var(--cream)]/65">
                  {p.label}
                </div>
              </div>
            ))}
          </div>

          <span className="hidden text-right text-[10px] uppercase tracking-[0.3em] text-[var(--cream)]/60 md:block">
            Est. 1776 · Made in America
          </span>
        </motion.div>
      </motion.div>
    </section>
  )
}

const HERO_PILLARS = [
  { value: '42K+', label: 'Members' },
  { value: '120+', label: 'Counties' },
  { value: '7', label: 'Priorities' },
]
