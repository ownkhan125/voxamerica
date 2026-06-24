'use client'

import { motion } from 'motion/react'

const OFFICES = [
  { city: 'Coquille', label: 'Headquarters', addr: '14 Front St', hours: 'Mon–Fri · 9–5', tag: 'HQ' },
  { city: 'North Bend', label: 'Field office', addr: '880 Newmark Ave', hours: 'Tue–Sat · 10–6', tag: 'Field' },
  { city: 'Bandon', label: 'Field office', addr: '210 Second St SE', hours: 'Wed–Sat · 10–4', tag: 'Field' },
  { city: 'Myrtle Point', label: 'Community office', addr: '624 Spruce St', hours: 'Thu–Sat · 12–6', tag: 'Community' },
]

export default function Offices() {
  return (
    <section className="relative bg-[var(--paper)] py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="inline-block h-px w-10 bg-[var(--wine)]/50" />
              <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--wine)]/80">
                Our offices
              </span>
            </div>
            <h2 className="mt-6 max-w-[18ch] font-display text-[clamp(1.9rem,4vw,3.4rem)] leading-[1] tracking-tight text-[var(--wine)]">
              Stop in. <span className="text-[var(--crimson)]">Coffee is on.</span>
            </h2>
          </div>
          <p className="max-w-md text-base text-[var(--ink-soft)]">
            Every Vox America office is staffed by a county captain. Stop in,
            ask a question, or pick up materials for your block.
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
          className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-[2px] bg-[var(--wine)]/15 sm:grid-cols-2 lg:grid-cols-4"
        >
          {OFFICES.map((o) => (
            <motion.li
              key={o.city}
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
              }}
              className="group bg-[var(--cream)] p-7 transition-colors duration-500 hover:bg-[var(--paper)]"
            >
              <div className="text-[10px] tracking-[0.32em] uppercase text-[var(--crimson)]">
                {o.tag}
              </div>
              <h3 className="mt-4 font-display text-2xl text-[var(--wine)]">{o.city}</h3>
              <div className="mt-2 text-sm text-[var(--ink-soft)]">{o.label}</div>

              <ul className="mt-6 flex flex-col gap-3 text-sm text-[var(--wine)]">
                <li className="flex items-center justify-between border-b border-[var(--wine)]/10 pb-3">
                  <span className="text-[10px] uppercase tracking-[0.22em] opacity-70">Address</span>
                  <span>{o.addr}</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.22em] opacity-70">Hours</span>
                  <span>{o.hours}</span>
                </li>
              </ul>
              <span className="mt-6 block h-px w-10 bg-[var(--crimson)] transition-all duration-700 group-hover:w-24" />
            </motion.li>
          ))}
        </motion.ul>

        <div className="mt-20 grid grid-cols-1 gap-6 rounded-2xl border border-[var(--wine)]/15 bg-[var(--cream)] p-8 md:grid-cols-3 md:p-10">
          {[
            ['Press', 'press@voxamerica.org', 'For interview requests, statements, and media kits.'],
            ['Coalitions', 'coalitions@voxamerica.org', 'For partner organizations, councils, and joint initiatives.'],
            ['Donor relations', 'donors@voxamerica.org', 'Stewardship, planned giving, and donor advised funds.'],
          ].map(([role, email, body]) => (
            <div key={role}>
              <div className="text-[10px] tracking-[0.32em] uppercase text-[var(--crimson)]">{role}</div>
              <a href={`mailto:${email}`} className="ink-link mt-3 inline-block font-display text-lg text-[var(--wine)]">
                {email}
              </a>
              <p className="mt-2 text-sm text-[var(--ink-soft)]">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
