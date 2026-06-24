'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import SplitWords from '@/components/SplitWords'

export default function CTA() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-12%', '15%'])

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden bg-[var(--noir)] py-28 md:py-40 text-[var(--cream)]"
    >
      <motion.div style={{ y: imgY }} className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1466721591366-2d5fba72006d?q=80&w=2000&auto=format&fit=crop"
          alt="A gathering of neighbors at golden hour"
          fill
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--noir)]/85 via-[var(--noir)]/65 to-[var(--noir)]/95" />
      </motion.div>

      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="inline-block h-px w-12 bg-[var(--cream)]/40" />
              <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--cream)]/70">Join the movement</span>
            </div>
            <h2 className="mt-8 font-display text-[clamp(2.4rem,5.6vw,5rem)] leading-[0.98] tracking-tight">
              <SplitWords text="Your voice." />
              <br />
              <span className="text-[var(--crimson)]">
                <SplitWords text="Our country." delay={0.2} />
              </span>
              <br />
              <SplitWords text="One movement." delay={0.4} />
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-[var(--cream)]/80">
              You don’t have to wait for an election to do something that matters.
              Join Vox America today, and you’ll hear from a neighbor — not an
              algorithm — within 48 hours.
            </p>

            <form className="mt-10 flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field placeholder="First name" />
                <Field placeholder="Last name" />
              </div>
              <Field placeholder="Email address" type="email" />
              <Field placeholder="ZIP / county" />
              <button
                type="submit"
                className="group relative mt-2 inline-flex items-center justify-between overflow-hidden rounded-full bg-[var(--crimson)] px-7 py-4 text-[12px] uppercase tracking-[0.2em] text-[var(--cream)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--crimson)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--noir)]"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 -translate-x-full bg-[var(--cream)] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-0"
                />
                <span className="relative z-10 transition-colors duration-500 group-hover:text-[var(--wine)]">
                  Count me in
                </span>
                <span className="relative z-10 inline-flex items-center transition-colors duration-500 group-hover:text-[var(--wine)]">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 7h8M7 3l4 4-4 4" />
                  </svg>
                </span>
              </button>
              <p className="text-[11px] tracking-[0.15em] uppercase text-[var(--cream)]/55">
                We never sell your information. Ever.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({ placeholder, type = 'text' }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className="w-full rounded-full border border-[var(--cream)]/25 bg-transparent px-6 py-4 text-sm text-[var(--cream)] placeholder:text-[var(--cream)]/45 outline-none transition-colors focus:border-[var(--crimson)]"
    />
  )
}
