'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion } from 'motion/react'

const EVENTS = [
  {
    id: 1,
    date: 'JUL · 04',
    time: '6:30 PM',
    title: 'Independence Day Rally on the Square',
    location: 'Coquille · Courthouse Plaza',
    type: 'Rally',
    image: 'https://images.unsplash.com/photo-1530541930197-ff16ac917b0e?q=80&w=1600&auto=format&fit=crop',
    body: 'Live music, local speakers, and a renewed pledge to the country we love. Bring the family. Bring a neighbor.',
  },
  {
    id: 2,
    date: 'JUL · 18',
    time: '7:00 PM',
    title: 'Town Hall: Securing Our Communities',
    location: 'North Bend · Civic Center',
    type: 'Town Hall',
    image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1600&auto=format&fit=crop',
    body: 'A practical conversation with sheriffs, parents, and small business owners on safety and community resilience.',
  },
  {
    id: 3,
    date: 'AUG · 02',
    time: '10:00 AM',
    title: 'Volunteer Field Day & Canvassing',
    location: 'Bandon · HQ',
    type: 'Volunteer',
    image: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=1600&auto=format&fit=crop',
    body: 'Doors, signs, signs, doors. Coffee, lunch, and our most active volunteer briefing of the cycle.',
  },
  {
    id: 4,
    date: 'AUG · 14',
    time: '6:00 PM',
    title: 'Lincoln-Reagan Annual Dinner',
    location: 'Charleston · The Mill Casino',
    type: 'Dinner',
    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=1600&auto=format&fit=crop',
    body: 'Our signature evening. Live auction, principled speakers, and the most influential gathering of the year.',
  },
]

export default function Events() {
  const [open, setOpen] = useState(null)

  return (
    <section className="relative bg-[var(--cream)] py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="inline-block h-px w-12 bg-[var(--wine)]/50" />
              <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--wine)]/80">Calendar</span>
            </div>
            <h2 className="mt-6 max-w-[18ch] font-display text-[clamp(2rem,4.4vw,3.8rem)] leading-[1] tracking-tight text-[var(--wine)]">
              Where we’ll be. <span className="text-[var(--crimson)]">Come stand with us.</span>
            </h2>
          </div>
          <Link href="/events" className="ink-link text-[12px] uppercase tracking-[0.22em] text-[var(--wine)]">
            Full calendar
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {EVENTS.map((ev, i) => (
            <motion.button
              key={ev.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setOpen(ev)}
              className="group relative flex flex-col overflow-hidden bg-[var(--paper)] text-left"
            >
              <div className="relative aspect-[5/6] overflow-hidden">
                <Image
                  src={ev.image}
                  alt={ev.title}
                  fill
                  sizes="(max-width:768px) 100vw, 25vw"
                  className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--noir)]/85 via-[var(--noir)]/15 to-transparent" />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="rounded-full bg-[var(--cream)]/95 px-3 py-1 font-display text-[11px] tracking-[0.18em] text-[var(--wine)]">
                    {ev.date}
                  </span>
                  <span className="rounded-full bg-[var(--crimson)] px-3 py-1 text-[10px] tracking-[0.18em] uppercase text-[var(--cream)]">
                    {ev.type}
                  </span>
                </div>
                <div className="absolute bottom-5 left-5 right-5 text-[var(--cream)]">
                  <div className="font-display text-xl leading-snug">{ev.title}</div>
                  <div className="mt-2 flex items-center justify-between text-[11px] tracking-[0.18em] uppercase opacity-90">
                    <span>{ev.location}</span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--cream)]/40 transition-transform duration-500 group-hover:rotate-45">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M3 9L9 3M5 3h4v4" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[var(--noir)]/70 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ y: 40, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-[2px] bg-[var(--cream)] shadow-[0_60px_120px_-30px_rgba(0,0,0,0.6)]"
            >
              <div className="relative aspect-[16/9]">
                <Image src={open.image} alt={open.title} fill sizes="100vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--noir)]/75 to-transparent" />
                <button
                  onClick={() => setOpen(null)}
                  aria-label="Close"
                  className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--cream)]/90 text-[var(--wine)]"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 3l6 6M9 3l-6 6" />
                  </svg>
                </button>
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-[var(--cream)]">
                  <div>
                    <div className="text-[11px] tracking-[0.3em] uppercase opacity-80">{open.type} · {open.date} · {open.time}</div>
                    <div className="mt-2 font-display text-2xl leading-snug md:text-3xl">{open.title}</div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-5 md:p-8">
                <p className="text-sm leading-relaxed text-[var(--ink-soft)] md:col-span-3 md:text-base">
                  {open.body}
                </p>
                <div className="md:col-span-2 flex flex-col gap-3 text-sm text-[var(--wine)]">
                  <div className="flex items-center justify-between border-b border-[var(--wine)]/10 pb-3">
                    <span className="text-[11px] tracking-[0.2em] uppercase opacity-70">Where</span>
                    <span>{open.location}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-[var(--wine)]/10 pb-3">
                    <span className="text-[11px] tracking-[0.2em] uppercase opacity-70">When</span>
                    <span>{open.date} · {open.time}</span>
                  </div>
                  <Link href="/get-involved" className="mt-4 inline-flex items-center justify-center rounded-full bg-[var(--crimson)] px-5 py-3 text-[11px] tracking-[0.2em] uppercase text-[var(--cream)]">
                    RSVP
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
