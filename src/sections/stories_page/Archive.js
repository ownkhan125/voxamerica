'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'

const CATEGORIES = ['All', 'Field', 'Story', 'Initiative', 'Briefing']

const ARTICLES = [
  {
    id: 1,
    tag: 'Field',
    location: 'Coquille',
    minutes: 6,
    title: 'Door by door, the silent majority is becoming organized.',
    image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 2,
    tag: 'Story',
    location: 'North Bend',
    minutes: 4,
    title: 'A family bakery, four generations, and the policy fight that almost ended it.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 3,
    tag: 'Initiative',
    location: 'Seven counties',
    minutes: 8,
    title: 'Independent grids, rural resilience, and the long road back to American energy.',
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 4,
    tag: 'Briefing',
    location: 'Statewide',
    minutes: 3,
    title: 'What the spring legislative session means for the cycle ahead.',
    image: 'https://images.unsplash.com/photo-1583468982228-19f19164aee2?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 5,
    tag: 'Field',
    location: 'Bandon',
    minutes: 5,
    title: 'Why our Saturday training drew twice as many parents as expected.',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 6,
    tag: 'Story',
    location: 'Myrtle Point',
    minutes: 4,
    title: 'One school board, one ordinance, twelve weeks of organizing.',
    image: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 7,
    tag: 'Briefing',
    location: 'Border counties',
    minutes: 7,
    title: 'A community-led approach to safety, told by the sheriffs we work with.',
    image: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 8,
    tag: 'Initiative',
    location: 'Faith partners',
    minutes: 5,
    title: 'How 210 community groups built the largest mutual-aid network in the region.',
    image: 'https://images.unsplash.com/photo-1492321936769-b49830bc1d1e?q=80&w=1600&auto=format&fit=crop',
  },
]

export default function Archive() {
  const [filter, setFilter] = useState('All')

  const list = useMemo(
    () => (filter === 'All' ? ARTICLES : ARTICLES.filter((a) => a.tag === filter)),
    [filter],
  )

  return (
    <section className="relative bg-[var(--paper)] py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="inline-block h-px w-10 bg-[var(--wine)]/50" />
              <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--wine)]/80">
                Archive
              </span>
            </div>
            <h2 className="mt-6 max-w-[22ch] font-display text-[clamp(1.9rem,4vw,3.4rem)] leading-[1] tracking-tight text-[var(--wine)]">
              Every report, every story, <span className="text-[var(--crimson)]">in one place.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 ${
                  filter === c
                    ? 'border-[var(--crimson)] bg-[var(--crimson)] text-[var(--cream)]'
                    : 'border-[var(--wine)]/25 text-[var(--wine)] hover:border-[var(--wine)]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {list.map((a) => (
              <motion.li
                key={a.id}
                layout
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
                }}
                exit={{ opacity: 0, y: -10, transition: { duration: 0.25 } }}
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-[2px] bg-[var(--cream)]">
                  <div className="relative aspect-[5/3] overflow-hidden">
                    <Image
                      src={a.image}
                      alt={a.title}
                      fill
                      sizes="(max-width:768px) 100vw, 33vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--noir)]/40 to-transparent" />
                    <div className="absolute left-4 top-4 rounded-full bg-[var(--cream)]/95 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[var(--wine)]">
                      {a.tag}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="text-[10px] tracking-[0.28em] uppercase text-[var(--ink-soft)]">
                      {a.location} · {a.minutes} min read
                    </div>
                    <h3 className="mt-3 font-display text-lg leading-tight text-[var(--wine)] md:text-xl">
                      {a.title}
                    </h3>
                    <p className="mt-auto pt-6 text-[11px] uppercase tracking-[0.22em] text-[var(--ink-soft)]">
                      Filed by a Vox America organizer
                    </p>
                  </div>
                </article>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  )
}
