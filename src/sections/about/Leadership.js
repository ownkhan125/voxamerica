'use client'

import Image from 'next/image'
import { motion } from 'motion/react'

const TEAM = [
  {
    name: 'Hannah R. Whitlow',
    role: 'Executive Director',
    bio: 'Veteran, mother, small business owner. Built the first county chapter from her kitchen.',
    img: 'https://images.unsplash.com/photo-1573497019418-b400bb3ab074?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Major (Ret.) David Whitlow',
    role: 'Field Director',
    bio: '22 years in service. Now turning logistics expertise into the best ground game in the state.',
    img: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Pastor Reverend Hollis',
    role: 'Community Director',
    bio: 'Three decades of pastoral work. Carries every conversation he\'s ever had into every meeting.',
    img: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Maya & Jordan Tate',
    role: 'Co-Chairs, Membership',
    bio: 'Parents, organizers, builders. The first volunteers to make Vox America their full-time work.',
    img: 'https://images.unsplash.com/photo-1605408499391-6368c628ef42?q=80&w=800&auto=format&fit=crop',
  },
]

export default function Leadership() {
  return (
    <section className="relative bg-[var(--cream)] py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="inline-block h-px w-10 bg-[var(--wine)]/50" />
              <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--wine)]/80">
                Leadership
              </span>
            </div>
            <h2 className="mt-6 max-w-[18ch] font-display text-[clamp(1.9rem,4vw,3.4rem)] leading-[1] tracking-tight text-[var(--wine)]">
              People you already <span className="text-[var(--crimson)]">trust.</span>
            </h2>
          </div>
          <p className="max-w-sm text-base text-[var(--ink-soft)]">
            None of us came to this work from politics. We came from the lives
            and trades that make a community.
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {TEAM.map((m) => (
            <motion.article
              key={m.name}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="group relative overflow-hidden bg-[var(--paper)]"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={m.img}
                  alt={m.name}
                  fill
                  sizes="(max-width:768px) 100vw, 25vw"
                  className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--noir)]/55 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-[var(--cream)]">
                  <div className="text-[10px] tracking-[0.32em] uppercase opacity-85">
                    {m.role}
                  </div>
                  <div className="mt-1 font-display text-lg leading-tight">{m.name}</div>
                </div>
              </div>
              <div className="p-5">
                <p className="text-sm leading-relaxed text-[var(--ink-soft)]">{m.bio}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
