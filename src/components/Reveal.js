'use client'

import { motion } from 'motion/react'
import { cn } from '@/utils/cn'

export default function Reveal({
  children,
  className,
  delay = 0,
  y = 30,
  duration = 0.8,
  amount = 0.3,
  as = 'div',
}) {
  const MotionTag = motion[as] ?? motion.div
  return (
    <MotionTag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration, ease: [0.22, 1, 0.36, 1], delay }}
      className={cn(className)}
    >
      {children}
    </MotionTag>
  )
}
