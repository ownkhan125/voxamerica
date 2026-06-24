'use client'

import { useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'

const VOICES = [
  {
    id: 1,
    name: 'Eleanor M.',
    role: 'Small business owner · Coquille',
    quote: 'For the first time in years, I feel like there is a place where my voice actually goes somewhere. Not a slogan — a community.',
    img: 'https://images.unsplash.com/photo-1573497019418-b400bb3ab074?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Major (Ret.) David W.',
    role: 'Veteran · North Bend',
    quote: 'I served because I believed in something. Vox America is the first organization that makes that belief feel current again.',
    img: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Pastor R. Hollis',
    role: 'Community leader · Bandon',
    quote: 'It’s the work that convinced me — meals delivered, neighbors organized, principles lived. Not preached.',
    img: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 4,
    name: 'Maya & Jordan T.',
    role: 'Parents · Myrtle Point',
    quote: 'They listened to us before they asked anything from us. That is the difference. That is why we’re in.',
    img: 'https://images.unsplash.com/photo-1605408499391-6368c628ef42?q=80&w=800&auto=format&fit=crop',
  },
]

export default function Voices() {
  const [i, setI] = useState(0)
  const v = VOICES[i]

  return (
    <section className="relative bg-[var(--wine)] py-28 md:py-40 text-[var(--cream)]">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <span className="inline-block h-px w-12 bg-[var(--cream)]/40" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--cream)]/70">Voices</span>
          </div>
          <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.6rem)] leading-[1.02] tracking-tight">
            Why neighbors <br />
            <span className="text-[var(--crimson)]">stand with us.</span>
          </h2>
          <p className="mt-6 max-w-md text-pretty text-[var(--cream)]/75">
            The most powerful organizing tool we have is the truth, told plainly,
            by people you already trust.
          </p>

          <div className="mt-12 flex gap-3">
            {VOICES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                aria-label={`Voice ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-500 ${idx === i ? 'w-12 bg-[var(--crimson)]' : 'w-6 bg-[var(--cream)]/25'}`}
              />
            ))}
          </div>
          <div className="mt-6 flex gap-3">
            <button
              onClick={() => setI((i - 1 + VOICES.length) % VOICES.length)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--cream)]/30 transition-colors hover:bg-[var(--cream)] hover:text-[var(--wine)]"
              aria-label="Previous"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M11 7H3M7 3L3 7l4 4" />
              </svg>
            </button>
            <button
              onClick={() => setI((i + 1) % VOICES.length)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--cream)]/30 transition-colors hover:bg-[var(--cream)] hover:text-[var(--wine)]"
              aria-label="Next"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 7h8M7 3l4 4-4 4" />
              </svg>
            </button>
          </div>
        </div>

        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.figure
              key={v.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="pointer-events-none absolute -top-20 -left-2 hidden md:block font-display text-[160px] leading-none text-[var(--crimson)]/15 select-none">“</div>
              <blockquote className="relative font-sans text-[clamp(1.6rem,2.8vw,2.4rem)] leading-[1.3] tracking-tight text-[var(--cream)] font-medium">
                “{v.quote}”
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-5">
                <div className="relative h-14 w-14 overflow-hidden rounded-full ring-1 ring-[var(--cream)]/40">
                  <Image src={v.img} alt={v.name} fill sizes="56px" className="object-cover" />
                </div>
                <div>
                  <div className="font-display text-lg">{v.name}</div>
                  <div className="text-[11px] uppercase tracking-[0.22em] text-[var(--cream)]/65">
                    {v.role}
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
