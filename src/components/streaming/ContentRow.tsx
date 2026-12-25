'use client'

import { type ReactNode, useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from '@/components/icons/pulso'
import { cn } from '@/lib/utils'
import { sx } from '@/lib/sx'
import { shared } from '@/styles/shared.stylex'

type ContentRowProps = {
  id?: string
  title: string
  children: ReactNode
  className?: string
  /** Auto-advance the row like a Disney+ shelf (default true). */
  autoPlay?: boolean
  autoPlayMs?: number
}

export function ContentRow({
  id,
  title,
  children,
  className,
  autoPlay = true,
  autoPlayMs = 4500,
}: ContentRowProps) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const [paused, setPaused] = useState(false)
  const [inView, setInView] = useState(false)
  const [canScroll, setCanScroll] = useState(false)

  const scrollBy = useCallback((dir: -1 | 1) => {
    const el = scrollerRef.current
    if (!el) return
    const card = el.querySelector<HTMLElement>(
      '.streaming-card, .streaming-skill-card, .streaming-search__tile',
    )
    const step = card ? card.offsetWidth + 16 : Math.min(el.clientWidth * 0.75, 480)
    const max = el.scrollWidth - el.clientWidth
    if (max <= 8) return
    if (dir > 0 && el.scrollLeft >= max - 8) {
      el.scrollTo({ left: 0, behavior: 'smooth' })
      return
    }
    if (dir < 0 && el.scrollLeft <= 8) {
      el.scrollTo({ left: max, behavior: 'smooth' })
      return
    }
    el.scrollBy({ left: dir * step, behavior: 'smooth' })
  }, [])

  useEffect(() => {
    const track = scrollerRef.current
    if (!track) return

    const measure = () => {
      const next = track.scrollWidth > track.clientWidth + 8
      setCanScroll((prev) => (prev === next ? prev : next))
    }

    measure()

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null
    ro?.observe(track)

    const mo = typeof MutationObserver !== 'undefined' ? new MutationObserver(measure) : null
    mo?.observe(track, { childList: true })

    window.addEventListener('resize', measure)
    const raf = window.requestAnimationFrame(measure)
    const t = window.setTimeout(measure, 400)

    return () => {
      ro?.disconnect()
      mo?.disconnect()
      window.removeEventListener('resize', measure)
      window.cancelAnimationFrame(raf)
      window.clearTimeout(t)
    }
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    const track = scrollerRef.current
    if (!section || !track) return

    const root = document.getElementById('main-content')
    const observer = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { root, threshold: 0.35 },
    )
    observer.observe(section)

    let resumeTimer: number | null = null
    const pause = () => {
      if (resumeTimer) window.clearTimeout(resumeTimer)
      setPaused(true)
    }
    const resumeSoon = () => {
      if (resumeTimer) window.clearTimeout(resumeTimer)
      resumeTimer = window.setTimeout(() => setPaused(false), 1800)
    }
    const resume = () => setPaused(false)

    track.addEventListener('pointerenter', pause)
    track.addEventListener('pointerleave', resume)
    track.addEventListener('pointerdown', pause)
    track.addEventListener('pointerup', resumeSoon)

    return () => {
      observer.disconnect()
      if (resumeTimer) window.clearTimeout(resumeTimer)
      track.removeEventListener('pointerenter', pause)
      track.removeEventListener('pointerleave', resume)
      track.removeEventListener('pointerdown', pause)
      track.removeEventListener('pointerup', resumeSoon)
    }
  }, [])

  useEffect(() => {
    if (!autoPlay || !canScroll || paused || !inView) return
    if (typeof document !== 'undefined' && document.documentElement.dataset.animations === 'off') {
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const timer = window.setInterval(() => scrollBy(1), autoPlayMs)
    return () => window.clearInterval(timer)
  }, [autoPlay, autoPlayMs, canScroll, paused, inView, scrollBy])

  return (
    <section
      ref={sectionRef}
      id={id}
      className={cn('streaming-row', className)}
      aria-roledescription={canScroll ? 'carousel' : undefined}
      aria-label={title}
    >
      <div className="streaming-row__head">
        <h2 className="streaming-row__title">{title}</h2>
        {canScroll ? (
          <div className="streaming-row__arrows">
            <button
              type="button"
              className="streaming-row__arrow"
              onClick={(e) => {
                e.stopPropagation()
                scrollBy(-1)
              }}
              aria-label="Scroll left"
            >
              <ChevronLeft {...sx(shared.iconMd)} aria-hidden />
            </button>
            <button
              type="button"
              className="streaming-row__arrow"
              onClick={(e) => {
                e.stopPropagation()
                scrollBy(1)
              }}
              aria-label="Scroll right"
            >
              <ChevronRight {...sx(shared.iconMd)} aria-hidden />
            </button>
          </div>
        ) : null}
      </div>
      <div ref={scrollerRef} className="streaming-row__track">
        {children}
      </div>
    </section>
  )
}
