'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

const FAQS = [
  {
    q: 'Who is Vox America for?',
    a: 'For neighbors who love this country and want a place where conviction is treated with seriousness. Families, veterans, small business owners, faith leaders, students — anyone willing to do the work.',
  },
  {
    q: 'How is this different from other groups?',
    a: 'We organize from the precinct out, not from the consultant in. Decisions are made by the people doing the work in your county — not by a national office you’ll never visit.',
  },
  {
    q: 'How can I get involved this week?',
    a: 'Three steps: join the movement, attend one event, bring one neighbor. Most of our active volunteers were brought in by someone they already trusted.',
  },
  {
    q: 'Where does my donation go?',
    a: 'Field organizing, voter contact, and community programs. We publish quarterly reports and our books are open to every donor who asks.',
  },
  {
    q: 'Do I have to agree with everything?',
    a: 'No — but you should agree with our principles. We are a coalition of conviction. We argue freely, decide together, and move as one.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <section className="relative bg-[var(--paper)] py-28 md:py-40">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3">
            <span className="inline-block h-px w-12 bg-[var(--wine)]/50" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--wine)]/80">Questions</span>
          </div>
          <h2 className="mt-6 font-display text-[clamp(1.9rem,3.6vw,3.2rem)] leading-[1.05] tracking-tight text-[var(--wine)]">
            The plain answers, <br />
            <span className="text-[var(--crimson)]">to honest questions.</span>
          </h2>
          <p className="mt-6 max-w-sm text-pretty text-[var(--ink-soft)]">
            Still wondering? Send a note. A real person — usually a neighbor —
            will write you back.
          </p>
        </div>

        <div className="lg:col-span-8">
          <ul className="divide-y divide-[var(--wine)]/15 border-y border-[var(--wine)]/15">
            {FAQS.map((item, i) => {
              const isOpen = i === open
              return (
                <li key={item.q}>
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left md:py-7"
                  >
                    <span className={`font-display text-base leading-snug tracking-tight transition-colors sm:text-lg md:text-xl ${isOpen ? 'text-[var(--crimson)]' : 'text-[var(--wine)]'}`}>
                      {item.q}
                    </span>
                    <span className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${isOpen ? 'border-[var(--crimson)] bg-[var(--crimson)] text-[var(--cream)]' : 'border-[var(--wine)]/30 text-[var(--wine)] group-hover:border-[var(--wine)]'}`}>
                      <span className={`absolute h-px w-3 bg-current`} />
                      <span className={`absolute h-3 w-px bg-current transition-transform duration-500 ${isOpen ? 'scale-y-0' : ''}`} />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-8 text-base leading-relaxed text-[var(--ink-soft)]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
