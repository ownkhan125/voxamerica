'use client'

import { useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'

const PRIORITIES = [
  {
    id: 'liberty',
    label: 'Constitutional Liberty',
    headline: 'Defending the Bill of Rights for every American.',
    body: 'We champion First, Second, and Fourth Amendment protections in our courts, schools, and statehouses — without compromise.',
    image:
      'https://images.unsplash.com/photo-1583468982228-19f19164aee2?q=80&w=1600&auto=format&fit=crop',
    stats: [{ k: 'Bills tracked', v: '47' }, { k: 'Counties briefed', v: '36' }],
  },
  {
    id: 'economy',
    label: 'Main Street Economy',
    headline: 'Cutting red tape so small business can rise again.',
    body: 'From the family farm to the corner shop, we fight tax burden, inflation, and regulation that punishes those who build.',
    image:
      'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1600&auto=format&fit=crop',
    stats: [{ k: 'Local biz partners', v: '380+' }, { k: 'Avg. tax reform', v: '12%' }],
  },
  {
    id: 'border',
    label: 'Borders & Security',
    headline: 'A nation without secure borders is a nation in name only.',
    body: 'We support law enforcement, demand sovereign borders, and stand with the communities most impacted by drug trafficking.',
    image:
      'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=1600&auto=format&fit=crop',
    stats: [{ k: 'LE partnerships', v: '22' }, { k: 'Border briefings', v: '14' }],
  },
  {
    id: 'education',
    label: 'Parent-Led Education',
    headline: 'Parents — not bureaucrats — direct their child’s learning.',
    body: 'School choice, curriculum transparency, and a return to core academics: reading, writing, history, civics, character.',
    image:
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1600&auto=format&fit=crop',
    stats: [{ k: 'School boards engaged', v: '58' }, { k: 'Choice wins', v: '11' }],
  },
  {
    id: 'energy',
    label: 'American Energy',
    headline: 'Reliable, affordable energy made here at home.',
    body: 'We back domestic production, grid resilience, and rural energy independence — keeping the lights on and prices fair.',
    image:
      'https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1600&auto=format&fit=crop',
    stats: [{ k: 'Energy forums', v: '9' }, { k: 'Counties served', v: '28' }],
  },
  {
    id: 'faith',
    label: 'Faith & Community',
    headline: 'Where faith leads, communities thrive.',
    body: 'We stand with churches, civic groups, and volunteer networks that have always been the safety net of American life.',
    image:
      'https://images.unsplash.com/photo-1492321936769-b49830bc1d1e?q=80&w=1600&auto=format&fit=crop',
    stats: [{ k: 'Community partners', v: '210+' }, { k: 'Service hours', v: '14K' }],
  },
]

export default function Priorities() {
  const [active, setActive] = useState(PRIORITIES[0].id)
  const item = PRIORITIES.find((p) => p.id === active) ?? PRIORITIES[0]

  return (
    <section className="relative bg-[var(--wine)] py-28 md:py-40 text-[var(--cream)]">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="inline-block h-px w-12 bg-[var(--cream)]/40" />
              <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--cream)]/70">Priorities</span>
            </div>
            <h2 className="mt-6 max-w-[14ch] font-display text-[clamp(2rem,4.4vw,3.8rem)] leading-[1] tracking-tight">
              Seven priorities. <span className="text-[var(--crimson)]">One country.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--cream)]/75 md:text-base">
            The issues guiding our work in 2026 are practical, durable, and shaped
            by the families and small businesses we serve every day.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Tabs */}
          <div className="lg:col-span-5 flex lg:flex-col lg:gap-1 gap-2 overflow-x-auto no-scrollbar pb-2 lg:pb-0">
            {PRIORITIES.map((p, i) => {
              const isActive = p.id === active
              return (
                <button
                  key={p.id}
                  onClick={() => setActive(p.id)}
                  className="group relative shrink-0 lg:shrink text-left"
                >
                  <div className={`flex items-center justify-between gap-6 border-t border-[var(--cream)]/15 py-4 transition-all duration-500 lg:py-6 ${isActive ? 'lg:border-[var(--crimson)]/60' : ''}`}>
                    <div className="flex items-baseline gap-4 lg:gap-6">
                      <span className={`font-display text-[11px] tracking-[0.32em] uppercase transition-colors ${isActive ? 'text-[var(--crimson)]' : 'text-[var(--tan)]/60'}`}>
                        ✦
                      </span>
                      <span className={`font-display text-xl leading-tight transition-colors lg:text-2xl ${isActive ? 'text-[var(--cream)]' : 'text-[var(--tan)]/85'}`}>
                        {p.label}
                      </span>
                    </div>
                    <span className={`hidden lg:inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-500 ${isActive ? 'border-[var(--crimson)] bg-[var(--crimson)] text-[var(--cream)]' : 'border-[var(--cream)]/30 text-[var(--cream)]/60 group-hover:border-[var(--cream)]'}`}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M3 6h6M6 3l3 3-3 3" />
                      </svg>
                    </span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Active panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-[2px] bg-[var(--noir)]/40"
              >
                <div className="relative aspect-[5/4] sm:aspect-[16/10]">
                  <Image
                    src={item.image}
                    alt={item.label}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--noir)]/85 via-[var(--noir)]/35 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="font-display text-2xl leading-snug text-[var(--cream)] md:text-3xl">
                      {item.headline}
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-5 md:p-8">
                  <p className="text-sm leading-relaxed text-[var(--cream)]/85 md:col-span-3 md:text-base">
                    {item.body}
                  </p>
                  <div className="md:col-span-2 grid grid-cols-2 gap-4">
                    {item.stats.map((s) => (
                      <div key={s.k} className="border-l border-[var(--cream)]/20 pl-3">
                        <div className="font-display text-2xl text-[var(--cream)]">{s.v}</div>
                        <div className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[var(--cream)]/60">
                          {s.k}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
