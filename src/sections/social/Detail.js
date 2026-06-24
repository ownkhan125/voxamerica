'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion } from 'motion/react'

export default function Detail({ post, prev, next }) {
  return (
    <>
      {/* Header strip */}
      <section className="relative bg-[var(--wine)] pt-32 pb-10 text-[var(--cream)] md:pt-40 md:pb-14">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <Link
            href="/social-media-posts"
            className="ink-link inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-[var(--cream)]/75"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 6H3M6 3L3 6l3 3" />
            </svg>
            Back to gallery
          </Link>

          <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end md:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="md:col-span-7"
            >
              <div className="flex items-center gap-3">
                <span className="inline-block h-px w-10 bg-[var(--cream)]/40" />
                <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--cream)]/70">
                  {post.type === 'story' ? 'Instagram Story' : 'Instagram Feed'} · {post.slug.split('-')[1]}
                </span>
              </div>
              <h1 className="mt-5 font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1] tracking-tight">
                {post.title}
              </h1>
              <p className="mt-5 max-w-xl text-base text-[var(--cream)]/85 md:text-lg">
                {post.description}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="md:col-span-5"
            >
              <ul className="grid grid-cols-3 gap-6 text-sm">
                <Meta label="Format" value={post.type === 'story' ? 'Story' : 'Feed'} />
                <Meta label="Ratio" value={post.type === 'story' ? '9 : 16' : '1 : 1'} />
                <Meta label="Pixels" value={`${post.width} × ${post.height}`} />
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-[var(--cream)]/25 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[var(--cream)]/80"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Full-view stage */}
      <section className="relative bg-[var(--paper)] py-14 md:py-20">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <FullStage post={post} />

          <div className="mt-12 flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
            <NavLink direction="prev" target={prev} />
            <a
              href={`/social/${post.slug}.html`}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 font-display text-[12px] uppercase tracking-[0.22em] text-[var(--wine)]"
            >
              Open raw creative
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--wine)] transition-all duration-500 group-hover:bg-[var(--wine)] group-hover:text-[var(--cream)]">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 9L9 3M5 3h4v4" />
                </svg>
              </span>
            </a>
            <NavLink direction="next" target={next} />
          </div>
        </div>
      </section>
    </>
  )
}

function Meta({ label, value }) {
  return (
    <li className="border-l border-[var(--cream)]/25 pl-3">
      <div className="text-[10px] uppercase tracking-[0.22em] text-[var(--cream)]/65">
        {label}
      </div>
      <div className="mt-1 font-display text-base text-[var(--cream)]">{value}</div>
    </li>
  )
}

function FullStage({ post }) {
  const stageRef = useRef(null)
  const [scale, setScale] = useState(0)
  const isStory = post.type === 'story'

  useLayoutEffect(() => {
    if (!stageRef.current) return
    const el = stageRef.current
    const measure = () => {
      const availW = el.clientWidth
      // For tall stories, also account for viewport height so we don't make a 1920px-tall scaled image
      const maxH = Math.min(window.innerHeight - 240, 1400)
      const wByWidth = availW / post.width
      const wByHeight = maxH / post.height
      const s = Math.min(wByWidth, wByHeight, 1) // never upscale
      setScale(s)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    window.addEventListener('resize', measure)
    return () => { ro.disconnect(); window.removeEventListener('resize', measure) }
  }, [post.width, post.height])

  const renderedW = post.width * scale
  const renderedH = post.height * scale

  return (
    <motion.div
      ref={stageRef}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="flex w-full justify-center"
    >
      <div
        className="relative overflow-hidden rounded-[8px] shadow-[var(--shadow-soft)]"
        style={{ width: renderedW || '100%', height: renderedH || 'auto', aspectRatio: isStory ? '9 / 16' : '1 / 1' }}
      >
        {scale > 0 && (
          <iframe
            src={`/social/${post.slug}.html`}
            title={post.title}
            scrolling="no"
            style={{
              width: post.width,
              height: post.height,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
              position: 'absolute',
              top: 0,
              left: 0,
              border: 0,
            }}
          />
        )}
      </div>
    </motion.div>
  )
}

function NavLink({ direction, target }) {
  if (!target) return <span className="hidden sm:block" />
  const isPrev = direction === 'prev'
  return (
    <Link
      href={`/social-media-posts/${target.slug}`}
      className={`group inline-flex max-w-xs items-center gap-3 text-left ${
        isPrev ? '' : 'sm:flex-row-reverse sm:text-right'
      }`}
    >
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--wine)]/30 text-[var(--wine)] transition-all duration-500 group-hover:bg-[var(--wine)] group-hover:text-[var(--cream)]">
        {isPrev ? (
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M11 7H3M7 3L3 7l4 4" />
          </svg>
        ) : (
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 7h8M7 3l4 4-4 4" />
          </svg>
        )}
      </span>
      <div>
        <div className="text-[10px] uppercase tracking-[0.32em] text-[var(--ink-soft)]">
          {isPrev ? 'Previous' : 'Next'}
        </div>
        <div className="mt-1 font-display text-base leading-tight text-[var(--wine)]">
          {target.title}
        </div>
      </div>
    </Link>
  )
}
