'use client'

import { useState } from 'react'
import { motion } from 'motion/react'

const TOPICS = ['Volunteer', 'Press', 'Donor relations', 'Run for office', 'General']

export default function ContactForm() {
  const [topic, setTopic] = useState('Volunteer')

  return (
    <section className="relative bg-[var(--cream)] py-20 md:py-28">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <span className="inline-block h-px w-10 bg-[var(--wine)]/50" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--wine)]/80">
              Send a note
            </span>
          </div>
          <h2 className="mt-6 font-display text-[clamp(1.9rem,4vw,3.4rem)] leading-[1.05] tracking-tight text-[var(--wine)]">
            A real person <br />
            <span className="text-[var(--crimson)]">will reply.</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-[var(--ink-soft)]">
            Tell us how you'd like to be involved or what we can answer. Most
            messages are answered by a neighbor within 48 hours.
          </p>

          <ul className="mt-10 flex flex-col gap-4 text-sm text-[var(--wine)]">
            {[
              ['Email', 'hello@voxamerica.org'],
              ['Phone', '(541) 555-0176'],
              ['HQ', '14 Front St · Coquille, OR'],
            ].map(([k, v]) => (
              <li key={k} className="flex items-center justify-between border-b border-[var(--wine)]/15 pb-3">
                <span className="text-[10px] uppercase tracking-[0.28em] text-[var(--ink-soft)]">{k}</span>
                <span>{v}</span>
              </li>
            ))}
          </ul>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85 }}
          onSubmit={(e) => e.preventDefault()}
          className="lg:col-span-7 rounded-2xl border border-[var(--wine)]/15 bg-[var(--paper)] p-6 md:p-10"
        >
          <div className="text-[10px] tracking-[0.32em] uppercase text-[var(--crimson)]">
            What's this about?
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {TOPICS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTopic(t)}
                className={`rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 ${
                  topic === t
                    ? 'border-[var(--crimson)] bg-[var(--crimson)] text-[var(--cream)]'
                    : 'border-[var(--wine)]/25 text-[var(--wine)] hover:border-[var(--wine)]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field placeholder="First name" />
            <Field placeholder="Last name" />
            <Field placeholder="Email" type="email" className="sm:col-span-2" />
            <Field placeholder="ZIP / County" className="sm:col-span-2" />
            <Textarea placeholder="Tell us what's on your mind…" className="sm:col-span-2" />
          </div>

          <button
            type="submit"
            className="group relative mt-8 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-[var(--wine)] px-7 py-4 text-[12px] uppercase tracking-[0.2em] text-[var(--cream)] sm:w-auto"
          >
            <span
              aria-hidden
              className="absolute inset-0 -translate-y-full bg-[var(--crimson)] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0"
            />
            <span className="relative z-10">Send the note</span>
            <svg className="relative z-10" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 7h8M7 3l4 4-4 4" />
            </svg>
          </button>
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
      className={`w-full rounded-full border border-[var(--wine)]/20 bg-[var(--cream)] px-5 py-3.5 text-sm text-[var(--wine)] placeholder:text-[var(--ink-soft)]/60 outline-none transition-colors focus:border-[var(--crimson)] ${className}`}
    />
  )
}

function Textarea({ placeholder, className = '' }) {
  return (
    <textarea
      placeholder={placeholder}
      rows={5}
      className={`w-full rounded-2xl border border-[var(--wine)]/20 bg-[var(--cream)] px-5 py-4 text-sm text-[var(--wine)] placeholder:text-[var(--ink-soft)]/60 outline-none transition-colors focus:border-[var(--crimson)] ${className}`}
    />
  )
}
