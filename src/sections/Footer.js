'use client'

import Link from 'next/link'

const LINKS = [
  {
    title: 'Movement',
    items: [
      { label: 'About', href: '/about' },
      { label: 'Issues', href: '/issues' },
      { label: 'Stories', href: '/stories' },
      { label: 'Social', href: '/social-media-posts' },
    ],
  },
  {
    title: 'Action',
    items: [
      { label: 'Events', href: '/events' },
      { label: 'Get Involved', href: '/get-involved' },
      { label: 'Contact', href: '/contact' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="relative bg-[var(--wine)] text-[var(--cream)]">
      <div className="mx-auto max-w-[1400px] px-5 pt-20 md:px-10 md:pt-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <Link href="/" className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--crimson)] font-display text-base">
                V
              </span>
              <div>
                <div className="font-display text-base tracking-[0.04em]">VOX·AMERICA</div>
                <div className="text-[10px] tracking-[0.4em] uppercase opacity-70">
                  VOICE OF THE PEOPLE
                </div>
              </div>
            </Link>
            <p className="mt-7 max-w-md text-pretty leading-relaxed text-[var(--cream)]/75">
              A movement for principled, community-rooted leadership. Defending liberty,
              restoring trust, and championing the everyday American.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 md:col-span-7 sm:grid-cols-2">
            {LINKS.map((col) => (
              <div key={col.title}>
                <div className="text-[10px] tracking-[0.32em] uppercase text-[var(--cream)]/55">
                  {col.title}
                </div>
                <ul className="mt-6 flex flex-col gap-3">
                  {col.items.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="ink-link text-[15px] font-medium text-[var(--cream)]/95"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter strip */}
        <div className="mt-16 flex flex-col gap-4 rounded-2xl border border-[var(--cream)]/15 bg-[color-mix(in_oklab,var(--cream)_8%,transparent)] p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div>
            <div className="font-display text-xl leading-tight text-[var(--cream)] md:text-2xl">
              Get the weekly briefing.
            </div>
            <div className="mt-2 text-sm text-[var(--cream)]/70">
              One short note. Every Sunday. Always from a neighbor.
            </div>
          </div>
          <form
            className="flex w-full flex-col gap-2 sm:flex-row sm:items-center md:w-auto"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="you@neighborhood.com"
              className="w-full rounded-full border border-[var(--cream)]/25 bg-transparent px-5 py-3 text-sm text-[var(--cream)] placeholder:text-[var(--cream)]/45 outline-none transition-colors focus:border-[var(--crimson)] sm:w-72"
            />
            <button
              type="submit"
              className="group relative inline-flex shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full bg-[var(--crimson)] px-5 py-3 text-[11px] tracking-[0.2em] uppercase text-[var(--cream)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cream)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--wine)]"
            >
              <span
                aria-hidden
                className="absolute inset-0 -translate-x-full bg-[var(--cream)] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-0"
              />
              <span className="relative z-10 transition-colors duration-500 group-hover:text-[var(--wine)]">
                Subscribe
              </span>
            </button>
          </form>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[var(--cream)]/15 py-8 text-[11px] uppercase tracking-[0.22em] text-[var(--cream)]/55 md:flex-row md:items-center md:justify-between">
          <div>© 2026 Vox America. Paid for and authorized by the movement.</div>
          <div className="text-[var(--cream)]/45">All rights reserved.</div>
        </div>
      </div>
    </footer>
  )
}
