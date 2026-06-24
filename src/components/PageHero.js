'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'motion/react'
import SplitWords from '@/components/SplitWords'

export default function PageHero({
  eyebrow,
  title,
  titleAccent,
  intro,
  meta = [],
  image,
  imageAlt = '',
}) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.06])
  const overlay = useTransform(scrollYProgress, [0, 1], [0.62, 0.85])

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden bg-[var(--wine)] text-[var(--cream)]"
    >
      {/* Background image */}
      <motion.div style={{ y, scale }} className="absolute inset-0 -z-10">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <motion.div
          style={{ opacity: overlay }}
          className="absolute inset-0 bg-gradient-to-b from-[var(--wine)]/55 via-[var(--wine)]/70 to-[var(--noir)]/90"
        />
      </motion.div>

      {/* Subtle grid */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(var(--cream) 1px, transparent 1px), linear-gradient(90deg, var(--cream) 1px, transparent 1px)',
          backgroundSize: '90px 90px',
        }}
      />

      <div className="mx-auto flex min-h-[60vh] max-w-[1400px] flex-col justify-end px-5 pb-12 pt-32 sm:px-6 md:min-h-[65vh] md:px-10 md:pt-40 md:pb-16">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3"
        >
          <span className="inline-block h-px w-10 bg-[var(--cream)]/40" />
          <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--cream)]/70">
            {eyebrow}
          </span>
        </motion.div>

        <h1 className="mt-6 max-w-[20ch] font-display text-[clamp(2.4rem,5.6vw,5.2rem)] leading-[0.98] tracking-[-0.01em]">
          <SplitWords text={title} delay={0.15} stagger={0.06} className="block" />
          {titleAccent && (
            <SplitWords
              text={titleAccent}
              delay={0.45}
              stagger={0.05}
              className="block text-[var(--crimson)]"
            />
          )}
        </h1>

        {intro && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 max-w-xl text-pretty text-base leading-relaxed text-[var(--cream)]/85 md:text-lg"
          >
            {intro}
          </motion.p>
        )}

        {meta.length > 0 && (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.1, delayChildren: 1.3 } },
            }}
            className="mt-10 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3"
          >
            {meta.map((m) => (
              <motion.div
                key={m.label}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                className="border-l border-[var(--cream)]/25 pl-3"
              >
                <div className="font-display text-xl leading-none text-[var(--cream)]">
                  {m.value}
                </div>
                <div className="mt-2 text-[10px] uppercase tracking-[0.22em] text-[var(--cream)]/65">
                  {m.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  )
}
