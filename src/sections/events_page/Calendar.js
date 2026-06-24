'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion } from 'motion/react'

const FILTERS = ['All', 'Rally', 'Town Hall', 'Volunteer', 'Dinner', 'Training']

const EVENTS = [
  { id: 1,  date: 'JUL · 04', day: 'Sat', time: '6:30 PM', title: 'Independence Day Rally on the Square', location: 'Coquille · Courthouse Plaza',     type: 'Rally',     image: 'https://images.unsplash.com/photo-1530541930197-ff16ac917b0e?q=80&w=1600&auto=format&fit=crop',     body: 'Live music, local speakers, a renewed pledge. Bring the family. Bring a neighbor.' },
  { id: 2,  date: 'JUL · 11', day: 'Sat', time: '9:00 AM', title: 'Saturday Field Day — Canvassing',     location: 'North Bend · HQ',                  type: 'Volunteer', image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=1600&auto=format&fit=crop',     body: 'Doors, signs, coffee. Our most active volunteer briefing of the month.' },
  { id: 3,  date: 'JUL · 18', day: 'Sat', time: '7:00 PM', title: 'Town Hall: Securing Our Communities',  location: 'North Bend · Civic Center',        type: 'Town Hall', image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1600&auto=format&fit=crop',     body: 'Sheriffs, parents, business owners — a practical conversation on safety.' },
  { id: 4,  date: 'JUL · 25', day: 'Sat', time: '10:00 AM', title: 'Precinct Captain Training',           location: 'Bandon · Old Bank Building',       type: 'Training',  image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1600&auto=format&fit=crop',     body: 'Half-day intensive for new precinct captains. Lunch included.' },
  { id: 5,  date: 'AUG · 02', day: 'Sun', time: '10:00 AM', title: 'Volunteer Field Day & Canvassing',    location: 'Bandon · HQ',                      type: 'Volunteer', image: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=1600&auto=format&fit=crop',     body: 'Doors, signs, signs, doors. Coffee, lunch, briefing.' },
  { id: 6,  date: 'AUG · 09', day: 'Sun', time: '6:30 PM', title: 'Town Hall: Parents & Schools',         location: 'Myrtle Point · Library',           type: 'Town Hall', image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=1600&auto=format&fit=crop',     body: 'Parents share, board members listen, neighbors organize.' },
  { id: 7,  date: 'AUG · 14', day: 'Fri', time: '6:00 PM', title: 'Lincoln-Reagan Annual Dinner',         location: 'Charleston · The Mill Casino',     type: 'Dinner',    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1600&auto=format&fit=crop',     body: 'Our signature evening. Live auction, principled speakers, the gathering of the year.' },
  { id: 8,  date: 'AUG · 22', day: 'Sat', time: '8:00 AM', title: 'Veterans Coffee & Civic Briefing',     location: 'Reedsport · VFW Post 3635',        type: 'Volunteer', image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=1600&auto=format&fit=crop',     body: 'Coffee, biscuits, and a one-hour briefing on the cycle ahead.' },
]

export default function Calendar() {
  const [filter, setFilter] = useState('All')
  const [open, setOpen] = useState(null)

  const list = useMemo(
    () => (filter === 'All' ? EVENTS : EVENTS.filter((e) => e.type === filter)),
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
                Calendar
              </span>
            </div>
            <h2 className="mt-6 max-w-[20ch] font-display text-[clamp(1.9rem,4vw,3.4rem)] leading-[1] tracking-tight text-[var(--wine)]">
              Eight ways to show up <span className="text-[var(--crimson)]">this season.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 ${
                  filter === f
                    ? 'border-[var(--crimson)] bg-[var(--crimson)] text-[var(--cream)]'
                    : 'border-[var(--wine)]/25 text-[var(--wine)] hover:border-[var(--wine)]'
                }`}
              >
                {f}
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
            visible: { transition: { staggerChildren: 0.06 } },
          }}
          className="mt-14 grid grid-cols-1 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {list.map((ev) => (
              <motion.li
                key={ev.id}
                layout
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
                }}
                exit={{ opacity: 0, y: -10, transition: { duration: 0.25 } }}
              >
                <button
                  onClick={() => setOpen(ev)}
                  className="group flex w-full flex-col items-stretch gap-4 rounded-2xl border border-[var(--wine)]/15 bg-[var(--cream)] p-5 text-left transition-all duration-500 hover:border-[var(--wine)]/40 hover:shadow-[var(--shadow-card)] md:flex-row md:items-center md:p-6"
                >
                  <div className="flex shrink-0 items-center gap-5 md:w-56">
                    <div className="flex h-16 w-16 flex-col items-center justify-center rounded-full bg-[var(--wine)] text-[var(--cream)] transition-transform duration-500 group-hover:scale-105">
                      <span className="font-display text-[10px] tracking-[0.18em]">
                        {ev.date.split(' · ')[0]}
                      </span>
                      <span className="font-display text-xl leading-none">
                        {ev.date.split(' · ')[1]}
                      </span>
                    </div>
                    <div>
                      <div className="text-[10px] tracking-[0.28em] uppercase text-[var(--ink-soft)]">
                        {ev.day} · {ev.time}
                      </div>
                      <div className="mt-1 text-[10px] tracking-[0.22em] uppercase text-[var(--crimson)]">
                        {ev.type}
                      </div>
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="font-display text-lg leading-snug text-[var(--wine)] md:text-xl">
                      {ev.title}
                    </div>
                    <div className="mt-1 text-sm text-[var(--ink-soft)]">{ev.location}</div>
                  </div>

                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--wine)]/30 text-[var(--wine)] transition-all duration-500 group-hover:bg-[var(--wine)] group-hover:text-[var(--cream)]">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M3 6h6M6 3l3 3-3 3" />
                    </svg>
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[var(--noir)]/70 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ y: 40, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-[var(--cream)] shadow-[0_60px_120px_-30px_rgba(0,0,0,0.6)]"
            >
              <div className="relative aspect-[16/9]">
                <Image src={open.image} alt={open.title} fill sizes="100vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--noir)]/75 to-transparent" />
                <button
                  onClick={() => setOpen(null)}
                  aria-label="Close"
                  className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--cream)]/95 text-[var(--wine)]"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 3l6 6M9 3l-6 6" />
                  </svg>
                </button>
                <div className="absolute bottom-5 left-5 right-5 text-[var(--cream)]">
                  <div className="text-[11px] tracking-[0.3em] uppercase opacity-80">
                    {open.type} · {open.date} · {open.time}
                  </div>
                  <div className="mt-2 font-display text-2xl leading-snug md:text-3xl">
                    {open.title}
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
                  <Link
                    href="/get-involved"
                    className="mt-4 inline-flex items-center justify-center rounded-full bg-[var(--crimson)] px-5 py-3 text-[11px] tracking-[0.2em] uppercase text-[var(--cream)]"
                  >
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
