'use client'

import { motion } from 'motion/react'
import { cn } from '@/utils/cn'

export default function Button({
  children,
  className,
  variant = 'primary',
  as: Tag = 'button',
  icon = true,
  ...rest
}) {
  const base =
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full border px-7 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] transition-colors duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--cream)] focus-visible:ring-[var(--crimson)]'

  // Each variant defines: container colors, fill bg, hover text color
  const variants = {
    primary: {
      container: 'bg-[var(--wine)] text-[var(--cream)] border-[var(--wine)]',
      fill: 'bg-[var(--crimson)]',
      hoverText: 'group-hover:text-[var(--cream)]',
    },
    crimson: {
      container: 'bg-[var(--crimson)] text-[var(--cream)] border-[var(--crimson)]',
      fill: 'bg-[var(--wine)]',
      hoverText: 'group-hover:text-[var(--cream)]',
    },
    outline: {
      container: 'bg-transparent text-[var(--wine)] border-[var(--wine)]',
      fill: 'bg-[var(--wine)]',
      hoverText: 'group-hover:text-[var(--cream)]',
    },
    ghost: {
      container: 'bg-transparent text-[var(--wine)] border-transparent',
      fill: 'bg-[var(--wine)]/10',
      hoverText: 'group-hover:text-[var(--wine)]',
    },
  }

  const v = variants[variant] ?? variants.primary

  return (
    <motion.div
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 380, damping: 25 }}
      className={cn('inline-block', className)}
    >
      <Tag {...rest} className={cn(base, v.container)}>
        <span
          aria-hidden
          className={cn(
            'absolute inset-0 -translate-y-full transform-gpu transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0',
            v.fill,
          )}
        />
        <span className={cn('relative z-10 transition-colors duration-500', v.hoverText)}>
          {children}
        </span>
        {icon && (
          <svg
            aria-hidden
            className={cn('relative z-10 transition-all duration-500 group-hover:translate-x-0.5', v.hoverText)}
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M3 7h8M7 3l4 4-4 4" />
          </svg>
        )}
      </Tag>
    </motion.div>
  )
}
