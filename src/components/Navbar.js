'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { cn } from '@/utils/cn'

const NAV = [
  { label: 'About', href: '/about' },
  { label: 'Issues', href: '/issues' },
  { label: 'Events', href: '/events' },
  { label: 'Stories', href: '/stories' },
  { label: 'Social', href: '/social-media-posts' },
  { label: 'Get Involved', href: '/get-involved' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const { scrollY } = useScroll()
  const [pinned, setPinned] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useMotionValueEvent(scrollY, 'change', (v) => {
    setPinned(v > 24)
  })

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          pinned
            ? 'bg-[color-mix(in_oklab,var(--cream)_92%,transparent)] backdrop-blur-md border-b border-[color-mix(in_oklab,var(--wine)_15%,transparent)]'
            : 'bg-[color-mix(in_oklab,var(--cream)_75%,transparent)] backdrop-blur-sm',
        )}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-3 sm:px-6 md:px-8 md:py-4 lg:px-10">
          <Link href="/" className="group flex items-center gap-2.5 shrink-0">
            <span className="relative inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-[var(--wine)] text-[var(--cream)] shrink-0">
              <span className="font-display text-[14px] leading-none">V</span>
              <span aria-hidden className="absolute inset-0 -translate-y-full bg-[var(--crimson)] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0" />
              <span className="relative font-display text-[14px] leading-none">V</span>
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-[13px] tracking-[0.04em] text-[var(--wine)] sm:text-[14px]">VOX·AMERICA</span>
              <span className="hidden text-[9px] tracking-[0.32em] text-[var(--ink-soft)] sm:block">VOICE OF THE PEOPLE</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {NAV.map((item) => (
              <NavLink key={item.label} {...item} active={isActive(pathname, item.href)} />
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/get-involved"
              className="group relative hidden overflow-hidden rounded-full border border-[var(--wine)] text-[var(--wine)] transition-colors duration-500 md:inline-flex md:items-center md:gap-2 md:px-4 md:py-2.5 md:text-[11px] md:font-medium md:uppercase md:tracking-[0.16em] lg:px-5"
            >
              <span aria-hidden className="absolute inset-0 -translate-y-full bg-[var(--crimson)] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0" />
              <span className="relative z-10 transition-colors duration-500 group-hover:text-[var(--cream)]">
                Join Movement
              </span>
              <svg className="relative z-10 transition-colors duration-500 group-hover:text-[var(--cream)]" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2.5 6h7M6 2.5L9.5 6 6 9.5" />
              </svg>
            </Link>

            <button
              onClick={() => setOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color-mix(in_oklab,var(--wine)_30%,transparent)] text-[var(--wine)] transition-colors hover:bg-[var(--wine)] hover:text-[var(--cream)] lg:hidden"
              aria-label="Open menu"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2 4h10M2 7h10M2 10h10" />
              </svg>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[60] bg-[var(--noir)]/40 lg:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-sm flex-col bg-[var(--cream)] p-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-sm tracking-[0.2em] text-[var(--wine)]">MENU</span>
                <button
                  onClick={() => setOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color-mix(in_oklab,var(--wine)_30%,transparent)] text-[var(--wine)] transition-colors hover:bg-[var(--wine)] hover:text-[var(--cream)]"
                  aria-label="Close menu"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 3l6 6M9 3l-6 6" />
                  </svg>
                </button>
              </div>

              <nav className="mt-10 flex flex-col">
                {NAV.map((item, i) => {
                  const isCurrent = isActive(pathname, item.href)
                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + i * 0.06, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={isCurrent ? 'page' : undefined}
                        className={cn(
                          'group flex items-center justify-between border-b border-[color-mix(in_oklab,var(--wine)_15%,transparent)] py-4 font-display text-2xl leading-tight tracking-tight transition-colors sm:text-3xl',
                          isCurrent ? 'text-[var(--crimson)]' : 'text-[var(--wine)] hover:text-[var(--crimson)]',
                        )}
                      >
                        <span className="transition-transform duration-500 group-hover:translate-x-1">{item.label}</span>
                        <svg className="opacity-40 transition-opacity group-hover:opacity-100" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M3 11L11 3M5 3h6v6" />
                        </svg>
                      </Link>
                    </motion.div>
                  )
                })}
              </nav>

              <Link
                href="/get-involved"
                onClick={() => setOpen(false)}
                className="group relative mt-auto inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-[var(--crimson)] px-6 py-4 text-sm uppercase tracking-[0.16em] text-[var(--cream)] transition-colors"
              >
                <span aria-hidden className="absolute inset-0 -translate-x-full bg-[var(--wine)] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-0" />
                <span className="relative z-10">Join the Movement</span>
                <svg className="relative z-10" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 7h8M7 3l4 4-4 4" />
                </svg>
              </Link>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function isActive(pathname, href) {
  if (!pathname) return false
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

function NavLink({ label, href, active }) {
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'group relative inline-flex items-center rounded-full px-3 py-2 text-[13px] font-medium tracking-[0.01em] transition-colors duration-300 xl:px-4',
        active ? 'text-[var(--crimson)]' : 'text-[var(--ink-soft)] hover:text-[var(--crimson)]',
      )}
    >
      <span className="relative inline-block leading-[1.4] whitespace-nowrap">
        {label}
        <span
          aria-hidden
          className={cn(
            'pointer-events-none absolute -bottom-0.5 left-0 h-px w-full bg-[var(--crimson)] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)]',
            active
              ? 'origin-left scale-x-100'
              : 'origin-right scale-x-0 group-hover:origin-left group-hover:scale-x-100',
          )}
        />
      </span>
    </Link>
  )
}
