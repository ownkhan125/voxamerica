'use client'

import Image from 'next/image'
import { motion } from 'motion/react'

const PATHS = [
  {
    id: 'volunteer',
    eyebrow: 'Path 01',
    title: 'Volunteer',
    body:
      'Join the field team that knocks doors, organizes neighbors, and shows up where it counts.',
    image:
      'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=1600&auto=format&fit=crop',
    cta: 'Sign up to volunteer',
  },
  {
    id: 'donate',
    eyebrow: 'Path 02',
    title: 'Donate',
    body:
      'Every dollar funds field organizing, voter contact, and community programs in your county — and ours.',
    image:
      'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1600&auto=format&fit=crop',
    cta: 'Make a donation',
  },
  {
    id: 'run',
    eyebrow: 'Path 03',
    title: 'Run for Office',
    body:
      'From school board to state house, we recruit, train, and support candidates of character.',
    image:
      'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=1600&auto=format&fit=crop',
    cta: 'Start the conversation',
  },
  {
    id: 'host',
    eyebrow: 'Path 04',
    title: 'Host an Event',
    body:
      'Open your porch, your church, or your business for a Vox America gathering. We provide the rest.',
    image:
      'https://images.unsplash.com/photo-1530541930197-ff16ac917b0e?q=80&w=1600&auto=format&fit=crop',
    cta: 'Host an event',
  },
]

export default function Paths() {
  return (
    <section className="relative bg-[var(--cream)] py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="inline-block h-px w-10 bg-[var(--wine)]/50" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--wine)]/80">
              Four ways in
            </span>
          </div>
          <h2 className="mt-6 font-display text-[clamp(1.9rem,4vw,3.4rem)] leading-[1.02] tracking-tight text-[var(--wine)]">
            Pick the one that <span className="text-[var(--crimson)]">fits this week.</span>
          </h2>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
          className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {PATHS.map((p) => (
            <motion.article
              key={p.id}
              variants={{
                hidden: { opacity: 0, y: 36 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="group relative overflow-hidden rounded-[2px] bg-[var(--paper)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(max-width:768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--noir)]/70 via-transparent to-transparent" />
                <div className="absolute left-5 top-5 rounded-full bg-[var(--cream)]/95 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[var(--wine)]">
                  {p.eyebrow}
                </div>
              </div>
              <div className="p-8">
                <h3 className="font-display text-2xl leading-tight text-[var(--wine)] md:text-3xl">
                  {p.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[var(--ink-soft)]">
                  {p.body}
                </p>
                <div className="mt-6 inline-flex items-center gap-3 font-display text-[12px] uppercase tracking-[0.22em] text-[var(--crimson)]">
                  <span className="inline-block h-px w-10 bg-[var(--crimson)]" />
                  {p.cta} below
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
