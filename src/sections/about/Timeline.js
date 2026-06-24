'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

const MOMENTS = [
  {
    year: '2024',
    season: 'Winter',
    title: 'A kitchen-table conversation.',
    body: 'Four neighbors. Four hours. The first words about what would become Vox America.',
  },
  {
    year: '2025',
    season: 'Spring',
    title: 'The first county chapter.',
    body: 'Twelve volunteers, one church basement, and a list of 38 doors to knock on Saturday.',
  },
  {
    year: '2025',
    season: 'Summer',
    title: 'The first community win.',
    body: 'A school board reverses a decision after 230 parents — organized in six weeks — show up to speak.',
  },
  {
    year: '2025',
    season: 'Fall',
    title: 'Twenty-two counties strong.',
    body: 'The first regional summit fills a gymnasium. Field organizers from 22 counties trade tactics for a weekend.',
  },
  {
    year: '2026',
    season: 'Spring',
    title: 'Mobilizing for the cycle.',
    body: 'Vox America announces its 2026 commitments — and a hundred-county field operation to back them up.',
  },
]

export default function Timeline() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const lineScale = useTransform(scrollYProgress, [0.05, 0.9], [0, 1])

  return (
    <section ref={ref} className="relative bg-[var(--paper)] py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="inline-block h-px w-10 bg-[var(--wine)]/50" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--wine)]/80">
              Timeline
            </span>
          </div>
          <h2 className="mt-6 font-display text-[clamp(1.9rem,4vw,3.4rem)] leading-[1.02] tracking-tight text-[var(--wine)]">
            How we got here, <br />
            <span className="text-[var(--crimson)]">step by step.</span>
          </h2>
        </div>

        <div className="relative mt-20 pl-8 md:pl-0">
          {/* Vertical animated line */}
          <div className="absolute left-3 top-0 h-full w-px bg-[var(--wine)]/15 md:left-1/2 md:-translate-x-1/2">
            <motion.div
              style={{ scaleY: lineScale, transformOrigin: 'top' }}
              className="absolute inset-0 bg-[var(--crimson)]"
            />
          </div>

          <ul className="flex flex-col gap-16 md:gap-24">
            {MOMENTS.map((m, i) => {
              const right = i % 2 === 1
              return (
                <li key={m.title} className="relative">
                  {/* Dot */}
                  <span className="absolute left-3 top-2 z-10 inline-block h-3 w-3 -translate-x-1/2 rounded-full bg-[var(--crimson)] ring-4 ring-[var(--paper)] md:left-1/2" />

                  <motion.div
                    initial={{ opacity: 0, x: right ? 40 : -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className={`md:w-[46%] ${
                      right ? 'md:ml-auto md:pl-8' : 'md:mr-auto md:pr-8 md:text-right'
                    } pl-8 md:pl-0`}
                  >
                    <div className="text-[10px] tracking-[0.32em] uppercase text-[var(--crimson)]">
                      {m.year} · {m.season}
                    </div>
                    <h3 className="mt-3 font-display text-2xl leading-tight text-[var(--wine)] md:text-3xl">
                      {m.title}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--ink-soft)] md:ml-auto md:text-base">
                      {m.body}
                    </p>
                  </motion.div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
