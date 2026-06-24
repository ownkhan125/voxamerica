'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import SplitWords from '@/components/SplitWords'

const ISSUES = [
  {
    num: '01',
    label: 'Constitutional Liberty',
    headline: 'The Bill of Rights is the floor, not the ceiling.',
    body: 'We defend First, Second, and Fourth Amendment protections in our courts, schools, and statehouses — without compromise and without spin.',
    points: [
      'Pro bono legal aid for free-speech and religious-liberty cases.',
      'Local training for parents, teachers, and pastors on constitutional rights.',
      'Active monitoring of state and federal legislation affecting civil liberties.',
    ],
    image:
      'https://images.unsplash.com/photo-1583468982228-19f19164aee2?q=80&w=1600&auto=format&fit=crop',
  },
  {
    num: '02',
    label: 'Main Street Economy',
    headline: 'A small business should not need a Washington lawyer to survive.',
    body: 'From the family farm to the corner shop, we fight tax burden, inflation pressure, and regulation that punishes those who build.',
    points: [
      'County-level red-tape audits with our 380+ small business partners.',
      'Affordable accounting and HR resources for new entrepreneurs.',
      'Coordinated advocacy on tax simplification and regulatory rollback.',
    ],
    image:
      'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1600&auto=format&fit=crop',
  },
  {
    num: '03',
    label: 'Borders & Security',
    headline: 'A nation without secure borders is a nation in name only.',
    body: 'We support law enforcement, demand sovereign borders, and stand with the communities most impacted by drug trafficking and trans-border crime.',
    points: [
      'Direct partnership with 22 county sheriffs and border-state communities.',
      'Recovery and re-entry support for families affected by trafficking.',
      'Public briefings and town halls on real, local impact.',
    ],
    image:
      'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=1600&auto=format&fit=crop',
  },
  {
    num: '04',
    label: 'Parent-Led Education',
    headline: 'Parents — not bureaucrats — direct their child\'s learning.',
    body: 'School choice, curriculum transparency, and a return to core academics: reading, writing, history, civics, character.',
    points: [
      'Parent organizing toolkits and school board readiness workshops.',
      'After-school programs anchored in civics, trades, and the classics.',
      'Statewide push for transparent curriculum and parental notification.',
    ],
    image:
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1600&auto=format&fit=crop',
  },
  {
    num: '05',
    label: 'American Energy',
    headline: 'Reliable, affordable energy made here at home.',
    body: 'We back domestic production, grid resilience, and rural energy independence — keeping the lights on and prices fair.',
    points: [
      'Local energy resilience forums in nine rural counties.',
      'Coalition work to expand affordable, baseload domestic production.',
      'Family-scale efficiency programs that lower bills, not freedoms.',
    ],
    image:
      'https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1600&auto=format&fit=crop',
  },
  {
    num: '06',
    label: 'Faith & Community',
    headline: 'Where faith leads, communities thrive.',
    body: 'We stand with churches, civic groups, and volunteer networks that have always been the safety net of American life.',
    points: [
      'Volunteer coordination for 210+ faith and civic partners.',
      'Funding pipelines for community ministries serving the vulnerable.',
      'A weekly briefing for community leaders across denominations.',
    ],
    image:
      'https://images.unsplash.com/photo-1492321936769-b49830bc1d1e?q=80&w=1600&auto=format&fit=crop',
  },
  {
    num: '07',
    label: 'Veterans & Service',
    headline: 'A debt we will always pay forward.',
    body: 'We build the on-ramps for veterans into civic leadership — and the safety net that catches them when life turns hard.',
    points: [
      'Civic leadership cohort for transitioning service members.',
      'Mental health and reintegration partnerships in five regions.',
      'Annual Veterans Summit with policy roundtables and field training.',
    ],
    image:
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=1600&auto=format&fit=crop',
  },
]

export default function IssuesList() {
  return (
    <section className="relative bg-[var(--cream)] py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="inline-block h-px w-10 bg-[var(--wine)]/50" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--wine)]/80">
              The Platform
            </span>
          </div>
          <h2 className="mt-6 font-display text-[clamp(1.9rem,4vw,3.4rem)] leading-[1.02] tracking-tight text-[var(--wine)]">
            <SplitWords text="Seven priorities." />
            <br />
            <span className="text-[var(--crimson)]">
              <SplitWords text="Practical, durable, local." delay={0.2} />
            </span>
          </h2>
        </div>

        <div className="mt-20 flex flex-col gap-24 md:gap-32">
          {ISSUES.map((issue, i) => (
            <IssueRow key={issue.num} issue={issue} reverse={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  )
}

function IssueRow({ issue, reverse }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '12%'])

  return (
    <article
      ref={ref}
      className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-14"
    >
      <div className={`relative md:col-span-7 ${reverse ? 'md:order-2' : ''}`}>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-[var(--paper)] shadow-[var(--shadow-soft)]">
          <motion.div style={{ y }} className="absolute inset-0 -top-[6%] -bottom-[12%]">
            <Image
              src={issue.image}
              alt={issue.label}
              fill
              sizes="(max-width:768px) 100vw, 60vw"
              className="object-cover"
            />
          </motion.div>
          <div className="absolute top-4 left-4 rounded-full bg-[var(--cream)]/95 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[var(--wine)]">
            {issue.num} · {issue.label}
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className={`md:col-span-5 ${reverse ? 'md:order-1' : ''}`}
      >
        <h3 className="font-display text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[1.1] tracking-tight text-[var(--wine)]">
          {issue.headline}
        </h3>
        <p className="mt-5 text-pretty text-base leading-relaxed text-[var(--ink-soft)]">
          {issue.body}
        </p>

        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
          }}
          className="mt-8 flex flex-col gap-3"
        >
          {issue.points.map((p) => (
            <motion.li
              key={p}
              variants={{
                hidden: { opacity: 0, x: -16 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
              }}
              className="flex gap-3 text-[15px] leading-relaxed text-[var(--wine)]"
            >
              <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--crimson)]" />
              <span>{p}</span>
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>
    </article>
  )
}
