'use client'

import { motion } from 'motion/react'
import { cn } from '@/utils/cn'

export default function SplitWords({
  text,
  className,
  wordClassName,
  delay = 0,
  stagger = 0.08,
  duration = 0.95,
  as: Tag = 'span',
  once = true,
  inView = true,
  trigger,
}) {
  const words = String(text).split(' ')

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  }

  const wordVariants = {
    hidden: { y: '120%' },
    visible: {
      y: '0%',
      transition: { duration, ease: [0.22, 1, 0.36, 1] },
    },
  }

  const animateProps = inView
    ? { whileInView: 'visible', viewport: { once, amount: 0.4 } }
    : { animate: trigger ?? 'visible' }

  return (
    <motion.span
      variants={containerVariants}
      initial="hidden"
      {...animateProps}
      className={cn('inline-flex flex-wrap', className)}
      style={{ rowGap: '0' }}
      as={Tag}
    >
      {words.map((w, i) => (
        <span
          key={`${w}-${i}`}
          className={cn('inline-block overflow-hidden pb-[0.08em] pr-[0.25em] leading-[1.05]', wordClassName)}
        >
          <motion.span variants={wordVariants} className="inline-block will-change-transform">
            {w}
          </motion.span>
        </span>
      ))}
    </motion.span>
  )
}
