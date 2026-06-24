'use client'

import { motion } from 'motion/react'
import Reveal from '@/components/Reveal'

const ROLES = [
  {
    title: 'Door knocker',
    body: 'Walk a block. Have a conversation. Move a neighbor.',
    tag: 'Saturday mornings',
  },
  {
    title: 'Phone bank captain',
    body: 'Lead a weekly two-hour shift on the dialer with a small crew.',
    tag: '2 hrs / week',
  },
  {
    title: 'Event host',
    body: 'Open your porch, your church, or your business for a gathering.',
    tag: 'One night',
  },
  {
    title: 'Precinct captain',
    body: 'Be the trusted face for 250 voters in your precinct.',
    tag: 'Cycle commitment',
  },
  {
    title: 'Field writer',
    body: 'Tell the story of what you saw on Saturday — in 200 words.',
    tag: 'Weekly',
  },
  {
    title: 'Trainer',
    body: 'Already trained? Help us train the next 100 captains.',
    tag: 'Monthly',
  },
]

export default function Volunteer() {
  return (
    <section className="relative bg-[var(--paper)] py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="inline-block h-px w-10 bg-[var(--wine)]/50" />
              <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--wine)]/80">
                Volunteer Roles
              </span>
            </div>
            <h2 className="mt-6 max-w-[18ch] font-display text-[clamp(1.9rem,4vw,3.4rem)] leading-[1] tracking-tight text-[var(--wine)]">
              Six roles. <span className="text-[var(--crimson)]">No experience required.</span>
            </h2>
          </div>
          <p className="max-w-md text-base text-[var(--ink-soft)]">
            Pick a role. We'll match you to a captain near you. Most volunteers
            are paired within 48 hours.
          </p>
        </div>

        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-[2px] bg-[var(--wine)]/15 md:grid-cols-2 lg:grid-cols-3"
        >
          {ROLES.map((r) => (
            <motion.li
              key={r.title}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.65 } },
              }}
              className="group relative bg-[var(--cream)] p-7 transition-colors duration-500 hover:bg-[var(--paper)]"
            >
              <div className="text-[10px] tracking-[0.32em] uppercase text-[var(--crimson)]">
                {r.tag}
              </div>
              <h3 className="mt-4 font-display text-xl text-[var(--wine)] md:text-2xl">
                {r.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">
                {r.body}
              </p>
              <span className="mt-6 block h-px w-10 bg-[var(--crimson)] transition-all duration-700 group-hover:w-24" />
            </motion.li>
          ))}
        </motion.ul>

        <Reveal delay={0.15} className="mt-16 rounded-2xl border border-[var(--wine)]/15 bg-[var(--cream)] p-6 md:p-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end md:gap-8">
            <div className="md:col-span-5">
              <div className="text-[10px] tracking-[0.32em] uppercase text-[var(--crimson)]">
                Sign me up
              </div>
              <h3 className="mt-3 font-display text-2xl leading-tight text-[var(--wine)] md:text-3xl">
                Tell us where you live and what week works.
              </h3>
            </div>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="grid grid-cols-1 gap-3 md:col-span-7 md:grid-cols-2"
            >
              <Field placeholder="Full name" />
              <Field placeholder="Email" type="email" />
              <Field placeholder="ZIP / County" />
              <Field placeholder="Phone (optional)" />
              <button
                type="submit"
                className="group relative col-span-1 mt-2 inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-[var(--wine)] px-7 py-3.5 text-[12px] uppercase tracking-[0.2em] text-[var(--cream)] md:col-span-2"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 -translate-y-full bg-[var(--crimson)] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0"
                />
                <span className="relative z-10">Volunteer with us</span>
                <svg className="relative z-10" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 7h8M7 3l4 4-4 4" />
                </svg>
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Field({ placeholder, type = 'text' }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className="w-full rounded-full border border-[var(--wine)]/20 bg-transparent px-5 py-3.5 text-sm text-[var(--wine)] placeholder:text-[var(--ink-soft)]/60 outline-none transition-colors focus:border-[var(--crimson)]"
    />
  )
}
