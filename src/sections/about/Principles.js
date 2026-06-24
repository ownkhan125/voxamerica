'use client'

import { motion } from 'motion/react'

const PRINCIPLES = [
  {
    n: '01',
    title: 'Listen first.',
    body:
      'No agenda survives contact with a real neighbor. Every plan we make starts with a conversation, not a memo.',
  },
  {
    n: '02',
    title: 'Decide locally.',
    body:
      'Decisions belong to the people who live with the consequences. We trust counties over consultants — every time.',
  },
  {
    n: '03',
    title: 'Show up.',
    body:
      'Conviction without presence is just opinion. The work happens at the meeting, the porch, and the polling place.',
  },
  {
    n: '04',
    title: 'Tell the truth.',
    body:
      'Plainly, kindly, and without spin. We will never insult a voter or manipulate a member to win an argument.',
  },
  {
    n: '05',
    title: 'Build for a generation.',
    body:
      'We are not chasing the next election cycle. We are rebuilding a civic culture that lasts a generation.',
  },
  {
    n: '06',
    title: 'Defend liberty.',
    body:
      'The Bill of Rights is the floor, not the ceiling. We defend speech, conscience, and enterprise without compromise.',
  },
]

export default function Principles() {
  return (
    <section className="relative bg-[var(--wine)] py-24 md:py-36 text-[var(--cream)]">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col items-end justify-between gap-6 md:flex-row">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="inline-block h-px w-10 bg-[var(--cream)]/40" />
              <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--cream)]/70">
                Principles
              </span>
            </div>
            <h2 className="mt-6 font-display text-[clamp(2rem,4.4vw,3.6rem)] leading-[1] tracking-tight">
              Six commitments. <br />
              <span className="text-[var(--crimson)]">No exceptions.</span>
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-[var(--cream)]/75">
            These aren't slogans. They are the actual rules we hold ourselves to
            when no one is watching.
          </p>
        </div>

        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-[2px] bg-[color-mix(in_oklab,var(--cream)_15%,transparent)] md:grid-cols-2 lg:grid-cols-3"
        >
          {PRINCIPLES.map((p) => (
            <motion.li
              key={p.n}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="group relative bg-[var(--wine)] p-8 transition-colors duration-500 hover:bg-[var(--noir)]"
            >
              <div className="font-display text-sm tracking-[0.32em] text-[var(--crimson)]">
                {p.n}
              </div>
              <h3 className="mt-4 font-display text-2xl leading-tight text-[var(--cream)] md:text-3xl">
                {p.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[var(--cream)]/75">
                {p.body}
              </p>
              <span className="mt-6 block h-px w-10 bg-[var(--crimson)] transition-all duration-700 group-hover:w-24" />
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
