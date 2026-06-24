'use client'

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'motion/react'

const FORMAT_FILTERS = ['All', 'Feed', 'Story']

export default function Gallery({ posts, tags }) {
  const [format, setFormat] = useState('All')
  const [tag, setTag] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return posts.filter((p) => {
      if (format !== 'All' && p.type !== format.toLowerCase()) return false
      if (tag !== 'All' && !p.tags.includes(tag)) return false
      if (q && !`${p.title} ${p.description} ${p.tags.join(' ')}`.toLowerCase().includes(q)) return false
      return true
    })
  }, [posts, format, tag, query])

  return (
    <section className="relative bg-[var(--cream)] py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="inline-block h-px w-10 bg-[var(--wine)]/50" />
              <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--wine)]/80">
                The Gallery
              </span>
            </div>
            <h2 className="mt-6 max-w-[24ch] font-display text-[clamp(1.8rem,3.6vw,3rem)] leading-[1.05] tracking-tight text-[var(--wine)]">
              Twenty creatives, one <span className="text-[var(--crimson)]">design system.</span>
            </h2>
          </div>

          <div className="flex flex-col gap-3 md:items-end">
            <div className="relative">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search creatives…"
                className="w-full rounded-full border border-[var(--wine)]/20 bg-[var(--paper)] px-5 py-3 pr-12 text-sm text-[var(--wine)] outline-none transition-colors placeholder:text-[var(--ink-soft)]/60 focus:border-[var(--crimson)] md:w-80"
              />
              <svg
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--wine)]/60"
                width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"
              >
                <circle cx="7" cy="7" r="5" /><path d="M11 11l3 3" />
              </svg>
            </div>
            <div className="flex flex-wrap gap-2">
              {FORMAT_FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFormat(f)}
                  className={`rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 ${
                    format === f
                      ? 'border-[var(--crimson)] bg-[var(--crimson)] text-[var(--cream)]'
                      : 'border-[var(--wine)]/25 text-[var(--wine)] hover:border-[var(--wine)]'
                  }`}
                >{f}</button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {['All', ...tags].map((t) => (
            <button
              key={t}
              onClick={() => setTag(t)}
              className={`rounded-full border px-3.5 py-1.5 text-[11px] tracking-[0.18em] uppercase transition-colors duration-300 ${
                tag === t
                  ? 'border-[var(--wine)] bg-[var(--wine)] text-[var(--cream)]'
                  : 'border-[var(--wine)]/15 text-[var(--ink-soft)] hover:border-[var(--wine)]/60 hover:text-[var(--wine)]'
              }`}
            >{t}</button>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between text-[11px] tracking-[0.3em] uppercase text-[var(--ink-soft)]">
          <span>
            Showing <span className="text-[var(--crimson)]">{filtered.length}</span> of {posts.length}
          </span>
          {(format !== 'All' || tag !== 'All' || query) && (
            <button
              onClick={() => { setFormat('All'); setTag('All'); setQuery('') }}
              className="ink-link text-[var(--wine)]"
            >Reset filters</button>
          )}
        </div>

        <motion.ul layout className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.length === 0 ? (
              <motion.li
                key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="col-span-full"
              >
                <div className="rounded-2xl border border-[var(--wine)]/15 bg-[var(--paper)] p-12 text-center">
                  <div className="font-display text-2xl text-[var(--wine)]">No matches.</div>
                  <p className="mt-2 text-sm text-[var(--ink-soft)]">Try a different format or tag.</p>
                </div>
              </motion.li>
            ) : (
              filtered.map((p) => <Card key={p.slug} post={p} />)
            )}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  )
}

function Card({ post }) {
  const isStory = post.type === 'story'
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        href={`/social-media-posts/${post.slug}`}
        className="group block overflow-hidden rounded-[6px] bg-[var(--paper)] shadow-[0_1px_0_rgba(84,26,26,0.06)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]"
      >
        <ThumbnailFrame post={post} />
        <div className="px-5 py-5">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[10px] tracking-[0.32em] uppercase text-[var(--crimson)]">
              {isStory ? 'Story' : 'Feed'} · {post.slug.split('-')[1]}
            </span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--wine)]/30 text-[var(--wine)] transition-all duration-500 group-hover:bg-[var(--wine)] group-hover:text-[var(--cream)]">
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 9L9 3M5 3h4v4" />
              </svg>
            </span>
          </div>
          <h3 className="mt-3 font-display text-lg leading-tight text-[var(--wine)]">
            {post.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--ink-soft)]">
            {post.description}
          </p>
        </div>
      </Link>
    </motion.li>
  )
}

function ThumbnailFrame({ post }) {
  const isStory = post.type === 'story'
  const ref = useRef(null)
  const [scale, setScale] = useState(0)

  useLayoutEffect(() => {
    if (!ref.current) return
    const el = ref.current
    const measure = () => {
      const w = el.clientWidth
      if (w > 0) setScale(w / post.width)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [post.width])

  return (
    <div
      ref={ref}
      className={`relative w-full overflow-hidden bg-[var(--wine)] ${
        isStory ? 'aspect-[9/16]' : 'aspect-square'
      }`}
    >
      {scale > 0 && (
        <iframe
          src={`/social/${post.slug}.html`}
          title={post.title}
          scrolling="no"
          loading="lazy"
          style={{
            width: post.width,
            height: post.height,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
            position: 'absolute',
            top: 0,
            left: 0,
            border: 0,
            pointerEvents: 'none',
          }}
        />
      )}
      <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full bg-[var(--cream)]/95 px-3 py-1 text-[9px] font-medium uppercase tracking-[0.24em] text-[var(--wine)]">
        {isStory ? '9 : 16' : '1 : 1'}
      </span>
    </div>
  )
}
