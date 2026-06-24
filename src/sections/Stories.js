'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

const STORIES = [
  {
    eyebrow: 'Field Report · Coquille',
    title: 'Door by door, the silent majority is becoming organized — and visible.',
    body: 'Five precincts. 1,200 doors. Three weeks of conversation. What we heard surprised even our most experienced organizers — and shaped our entire 2026 plan.',
    img: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=1600&auto=format&fit=crop',
    tag: 'Field',
  },
  {
    eyebrow: 'Story · Small Business',
    title: 'A family bakery, four generations, and the policy fight that almost ended it.',
    body: 'The Hollis family has baked bread on Main Street since 1932. This year, a single county ordinance nearly closed them. Here is how we showed up — and what it changed.',
    img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1600&auto=format&fit=crop',
    tag: 'Story',
  },
  {
    eyebrow: 'Initiative · Energy',
    title: 'Independent grids, rural resilience, and the long road back to American energy.',
    body: 'A new partnership across seven counties is helping working families lower their bills and protect their power — literally — through local energy initiatives.',
    img: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1600&auto=format&fit=crop',
    tag: 'Initiative',
  },
]

export default function Stories() {
  return (
    <section className="relative bg-[var(--cream)] py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="inline-block h-px w-12 bg-[var(--wine)]/50" />
              <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--wine)]/80">From the field</span>
            </div>
            <h2 className="mt-6 max-w-[20ch] font-display text-[clamp(1.9rem,3.8vw,3.4rem)] leading-[1.05] tracking-tight text-[var(--wine)]">
              Reports, stories, and what we’re hearing on the ground.
            </h2>
          </div>
          <Link href="/stories" className="ink-link text-[12px] uppercase tracking-[0.22em] text-[var(--wine)]">
            All reports
          </Link>
        </div>

        <div className="mt-20 flex flex-col gap-24">
          {STORIES.map((s, i) => (
            <StoryRow key={s.title} story={s} reverse={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  )
}

function StoryRow({ story, reverse }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '12%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['10%', '-10%'])

  return (
    <article ref={ref} className="grid grid-cols-1 gap-10 items-center md:grid-cols-12 md:gap-14">
      <div className={`relative md:col-span-7 ${reverse ? 'md:order-2' : ''}`}>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-[var(--paper)] shadow-[var(--shadow-soft)]">
          <motion.div style={{ y }} className="absolute inset-0 -top-[6%] -bottom-[12%]">
            <Image src={story.img} alt={story.title} fill sizes="(max-width:768px) 100vw, 60vw" className="object-cover" />
          </motion.div>
          <div className="absolute top-4 left-4 rounded-full bg-[var(--cream)]/95 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[var(--wine)]">
            {story.tag}
          </div>
        </div>
      </div>

      <motion.div style={{ y: textY }} className={`md:col-span-5 ${reverse ? 'md:order-1' : ''}`}>
        <div className="text-[10px] tracking-[0.32em] uppercase text-[var(--crimson)]">{story.eyebrow}</div>
        <h3 className="mt-5 font-display text-[clamp(1.4rem,2.2vw,2rem)] leading-[1.15] tracking-tight text-[var(--wine)]">
          {story.title}
        </h3>
        <p className="mt-5 text-pretty text-base leading-relaxed text-[var(--ink-soft)]">
          {story.body}
        </p>
        <Link href="/stories" className="group mt-8 inline-flex items-center gap-3 font-display text-[12px] uppercase tracking-[0.22em] text-[var(--wine)]">
          Read more reports
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--wine)] transition-all duration-500 group-hover:bg-[var(--wine)] group-hover:text-[var(--cream)]">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 9L9 3M5 3h4v4" />
            </svg>
          </span>
        </Link>
      </motion.div>
    </article>
  )
}
