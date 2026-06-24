'use client'

import { useState } from 'react'
import { motion } from 'motion/react'

const AMOUNTS = ['$26', '$76', '$176', '$776', '$1,776']

export default function Donate() {
  const [active, setActive] = useState('$76')
  const [custom, setCustom] = useState('')

  return (
    <section className="relative bg-[var(--wine)] py-20 md:py-28 text-[var(--cream)]">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <span className="inline-block h-px w-10 bg-[var(--cream)]/40" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--cream)]/70">
              Donate
            </span>
          </div>
          <h2 className="mt-6 font-display text-[clamp(1.9rem,4vw,3.4rem)] leading-[1.05] tracking-tight">
            Fund the work, <br /> <span className="text-[var(--crimson)]">not the noise.</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-[var(--cream)]/80">
            Our books are open. Donations are spent on field organizing, voter
            contact, and community programs — not consultants and ad firms.
          </p>

          <ul className="mt-10 flex flex-col gap-3 text-sm text-[var(--cream)]/80">
            {[
              ['62%', 'goes directly to field organizing.'],
              ['28%', 'funds community programs in your county.'],
              ['10%', 'covers operations, kept lean on purpose.'],
            ].map(([n, s]) => (
              <li key={n} className="flex gap-4">
                <span className="font-display text-lg text-[var(--cream)]">{n}</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          onSubmit={(e) => e.preventDefault()}
          className="lg:col-span-7 rounded-2xl border border-[var(--cream)]/15 bg-[color-mix(in_oklab,var(--cream)_8%,transparent)] p-6 md:p-10"
        >
          <div className="text-[10px] tracking-[0.32em] uppercase text-[var(--cream)]/65">
            Choose an amount
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {AMOUNTS.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => { setActive(a); setCustom('') }}
                className={`rounded-full border px-4 py-3 text-sm transition-colors duration-300 ${
                  active === a && !custom
                    ? 'border-[var(--crimson)] bg-[var(--crimson)] text-[var(--cream)]'
                    : 'border-[var(--cream)]/25 text-[var(--cream)] hover:border-[var(--cream)]/60'
                }`}
              >
                {a}
              </button>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-3">
            <span className="text-xs uppercase tracking-[0.22em] text-[var(--cream)]/60">
              Or custom
            </span>
            <input
              type="number"
              inputMode="decimal"
              min="1"
              placeholder="$ amount"
              value={custom}
              onChange={(e) => { setCustom(e.target.value); setActive('') }}
              className="w-40 rounded-full border border-[var(--cream)]/25 bg-transparent px-4 py-2 text-sm text-[var(--cream)] placeholder:text-[var(--cream)]/45 outline-none focus:border-[var(--crimson)]"
            />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field placeholder="First name" />
            <Field placeholder="Last name" />
            <Field placeholder="Email" type="email" className="sm:col-span-2" />
            <Field placeholder="ZIP / County" className="sm:col-span-2" />
          </div>

          <label className="mt-6 flex items-center gap-3 text-sm text-[var(--cream)]/75">
            <input type="checkbox" className="h-4 w-4 accent-[var(--crimson)]" />
            Make this a monthly gift
          </label>

          <button
            type="submit"
            className="group relative mt-8 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-[var(--crimson)] px-7 py-4 text-[12px] uppercase tracking-[0.2em] text-[var(--cream)] sm:w-auto"
          >
            <span
              aria-hidden
              className="absolute inset-0 -translate-y-full bg-[var(--cream)] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0"
            />
            <span className="relative z-10 transition-colors duration-500 group-hover:text-[var(--wine)]">
              Give {custom ? `$${custom}` : active || '$76'}
            </span>
            <svg className="relative z-10 transition-colors duration-500 group-hover:text-[var(--wine)]" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 7h8M7 3l4 4-4 4" />
            </svg>
          </button>

          <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-[var(--cream)]/55">
            Secure. Receipt emailed. Never sold.
          </p>
        </motion.form>
      </div>
    </section>
  )
}

function Field({ placeholder, type = 'text', className = '' }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className={`w-full rounded-full border border-[var(--cream)]/25 bg-transparent px-5 py-3.5 text-sm text-[var(--cream)] placeholder:text-[var(--cream)]/45 outline-none transition-colors focus:border-[var(--crimson)] ${className}`}
    />
  )
}
