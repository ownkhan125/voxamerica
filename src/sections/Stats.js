'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'motion/react'

const STATS = [
  { value: 42150, label: 'Active members', suffix: '+', display: '42,150+' },
  { value: 120, label: 'Counties engaged', suffix: '+', display: '120+' },
  { value: 380, label: 'Local partners', suffix: '+', display: '380+' },
  { value: 14000, label: 'Service hours given', suffix: '+', display: '14,000+' },
]

function useCount(target, start) {
  const [value, setValue] = useState(start ? target : 0)
  useEffect(() => {
    if (!start) return
    const duration = 1800
    const t0 = performance.now()
    let raf
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setValue(Math.round(target * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [start, target])
  return value
}

function StatItem({ stat, inView, index }) {
  const v = useCount(stat.value, inView)
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: index * 0.12 }}
      className="group relative"
    >
      <div className="font-display text-[clamp(2.4rem,4.6vw,4.4rem)] leading-[1] tracking-tight text-[var(--wine)]">
        {v.toLocaleString()}{stat.suffix}
      </div>
      <div className="mt-4 flex items-center gap-3">
        <span className="inline-block h-px w-8 bg-[var(--crimson)] transition-all duration-700 group-hover:w-16" />
        <span className="text-[11px] uppercase tracking-[0.28em] text-[var(--ink-soft)]">
          {stat.label}
        </span>
      </div>
    </motion.div>
  )
}

export default function Stats() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.15 })

  return (
    <section ref={ref} className="relative bg-[var(--paper)] py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="inline-block h-px w-12 bg-[var(--wine)]/50" />
              <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--wine)]/80">Impact</span>
            </div>
            <h2 className="mt-6 font-display text-[clamp(2rem,3.6vw,3.4rem)] leading-[1.05] tracking-tight text-[var(--wine)]">
              Real numbers.<br /> Real neighbors.
            </h2>
            <p className="mt-6 max-w-sm text-pretty text-base text-[var(--ink-soft)]">
              Every figure here is a porch light turned on, a town hall packed, a candidate
              door-knocked, a family helped. This is what showing up looks like.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2">
            {STATS.map((s, i) => (
              <StatItem key={s.label} stat={s} inView={inView} index={i} />
            ))}
          </div>
        </div>

        <div className="relative mt-24 -mx-5 md:-mx-10 overflow-hidden border-y border-[var(--wine)]/15 py-7">
          <div className="marquee-track flex gap-12 whitespace-nowrap font-display text-2xl tracking-tight text-[var(--wine)] md:text-4xl">
            {[...Array(2)].map((_, k) => (
              <div key={k} className="flex items-center gap-12">
                {['Liberty', '★', 'Faith', '★', 'Family', '★', 'Community', '★', 'Country', '★', 'Service', '★'].map((w, i) => (
                  <span key={`${k}-${i}`} className="opacity-80">{w}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
