'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import SplitWords from '@/components/SplitWords'
import { fadeUp } from '@/animations/fadeIn'

export default function Mission() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const imgY = useTransform(scrollYProgress, [0, 1], ['-10%', '15%'])
  const wordX = useTransform(scrollYProgress, [0, 1], ['-3%', '3%'])

  return (
    <section
      ref={ref}
      className="relative bg-[var(--cream)] py-28 md:py-44"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-3"
        >
          <span className="inline-block h-px w-12 bg-[var(--wine)]/50" />
          <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--wine)]/80">Our Mission</span>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-7">
            <h2 className="font-display text-[clamp(2rem,4.6vw,4rem)] leading-[1] tracking-tight text-[var(--wine)]">
              <SplitWords text="Rebuilding trust" />
              <br />
              <SplitWords text="from the" delay={0.2} />{' '}
              <span className="text-[var(--crimson)]">
                <SplitWords text="ground up." delay={0.35} />
              </span>
            </h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mt-10 max-w-xl text-pretty text-base leading-relaxed text-[var(--ink-soft)] md:text-lg"
            >
              We believe America is strongest when neighbors lead, families thrive,
              and government stays close to the people it serves. Vox America exists
              to gather the silent majority — to listen first, organize honestly,
              and act decisively for the country we love.
            </motion.p>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
              }}
              className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3"
            >
              {VALUES.map((v) => (
                <motion.div
                  key={v.title}
                  variants={fadeUp}
                  className="group relative cursor-default"
                >
                  <div className="overflow-hidden">
                    <span className="block font-display text-3xl text-[var(--crimson)] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-1">
                      {v.numeral}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl text-[var(--wine)]">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                    {v.body}
                  </p>
                  <span className="mt-5 block h-px w-10 bg-[var(--crimson)] transition-all duration-700 group-hover:w-24" />
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="relative md:col-span-5">
            <motion.div
              style={{ y: imgY }}
              className="relative aspect-[3/4] overflow-hidden rounded-[2px] shadow-[var(--shadow-soft)]"
            >
              <Image
                src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=1600&auto=format&fit=crop"
                alt="Community gathering on courthouse steps"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--wine)]/40 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-[var(--cream)]">
                <div>
                  <div className="font-display text-2xl leading-tight">Coos County Rally</div>
                  <div className="text-[10px] tracking-[0.3em] uppercase opacity-80">Spring 2026</div>
                </div>
                <span className="inline-flex items-center justify-center rounded-full border border-[var(--cream)]/40 h-10 w-10">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 9L9 3M5 3h4v4" />
                  </svg>
                </span>
              </div>
            </motion.div>

            <motion.div
              style={{ x: wordX }}
              className="pointer-events-none absolute -top-6 -right-2 hidden md:block font-display text-[120px] leading-none text-[var(--wine)]/8"
            >
              ★
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

const VALUES = [
  {
    numeral: '01',
    title: 'Liberty First',
    body: 'Freedom of speech, conscience, and enterprise is non-negotiable — it is the soil our communities grow in.',
  },
  {
    numeral: '02',
    title: 'Family Anchored',
    body: 'Strong families build strong towns. We support the institutions that have raised generations.',
  },
  {
    numeral: '03',
    title: 'Locally Led',
    body: 'Decisions about your county should be made by your county. Power belongs as close to home as possible.',
  },
]
