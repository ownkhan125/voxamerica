'use client'

import Image from 'next/image'
import Reveal from '@/components/Reveal'
import SplitWords from '@/components/SplitWords'

export default function About() {
  return (
    <section className="relative bg-[var(--cream)] py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-7">
            <div className="flex items-center gap-3">
              <span className="inline-block h-px w-10 bg-[var(--wine)]/50" />
              <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--wine)]/80">
                Our Story
              </span>
            </div>
            <h2 className="mt-6 font-display text-[clamp(1.9rem,4vw,3.4rem)] leading-[1.05] tracking-tight text-[var(--wine)]">
              <SplitWords text="We started where every" />
              <br />
              <SplitWords text="real movement starts —" delay={0.2} />
              <br />
              <span className="text-[var(--crimson)]">
                <SplitWords text="at a kitchen table." delay={0.4} />
              </span>
            </h2>

            <Reveal delay={0.1} className="mt-10 max-w-2xl space-y-5 text-base leading-relaxed text-[var(--ink-soft)] md:text-lg">
              <p>
                In the winter of 2024, a small group of neighbors met to talk about
                why their county felt unrecognizable. The conversation lasted four
                hours. By spring, it was meeting weekly. By summer, it was knocking
                doors. By autumn, it was Vox America.
              </p>
              <p>
                We are not the loudest voice in the room. We are the one that asks
                the question, listens to the answer, and then shows up the next day
                to do something about it.
              </p>
              <p>
                The work is unglamorous and steady. A signature drive. A school
                board meeting. A casserole for a family in crisis. The republic is
                rebuilt the same way it was built — by people who choose to be
                present, week after week, in the place they call home.
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-5">
            <Reveal delay={0.2} y={40} className="relative aspect-[4/5] overflow-hidden rounded-[2px] shadow-[var(--shadow-soft)]">
              <Image
                src="https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=1600&auto=format&fit=crop"
                alt="Town hall meeting in session"
                fill
                sizes="(max-width:768px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--wine)]/45 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-[var(--cream)]">
                <div className="text-[10px] tracking-[0.32em] uppercase opacity-80">
                  Spring 2025 · Founding Gathering
                </div>
                <div className="mt-2 font-display text-xl leading-tight">
                  The first county meeting.
                </div>
              </div>
            </Reveal>

            <div className="mt-6 grid grid-cols-3 gap-4">
              {STATS.map((s, i) => (
                <Reveal
                  key={s.label}
                  delay={0.3 + i * 0.08}
                  className="border-l border-[var(--wine)]/20 pl-3"
                >
                  <div className="font-display text-2xl text-[var(--wine)]">{s.value}</div>
                  <div className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[var(--ink-soft)]">
                    {s.label}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const STATS = [
  { value: '14K', label: 'Service hours' },
  { value: '380+', label: 'Local partners' },
  { value: '7', label: 'Core priorities' },
]
