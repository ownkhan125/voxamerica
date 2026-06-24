'use client'

import { motion } from 'motion/react'

const QUICK = [
  '01 · Constitutional Liberty',
  '02 · Main Street Economy',
  '03 · Borders & Security',
  '04 · Parent-Led Education',
  '05 · American Energy',
  '06 · Faith & Community',
  '07 · Veterans & Service',
]

export default function IssueNav() {
  return (
    <section className="relative -mt-px bg-[var(--paper)] py-12 md:py-16">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex items-center gap-3">
          <span className="inline-block h-px w-10 bg-[var(--wine)]/50" />
          <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--wine)]/80">
            The platform at a glance
          </span>
        </div>
        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.06 } },
          }}
          className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4"
        >
          {QUICK.map((label) => (
            <motion.li
              key={label}
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
              }}
              className="flex items-center gap-3 rounded-full border border-[var(--wine)]/15 bg-[var(--cream)] px-5 py-3"
            >
              <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--crimson)]" />
              <span className="text-sm font-medium text-[var(--wine)]">{label}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
