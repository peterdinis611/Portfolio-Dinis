'use client'

import * as stylex from '@stylexjs/stylex'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Info, Play } from '@/components/icons/pulso'
import { NotionLink } from '@/components/notion/NotionLink'
import { ExternalLink } from '@/components/ui/ExternalLink'
import type { PageCoverImage } from '@/data/page-covers'
import { useSwipeCarousel } from '@/hooks/useSwipeCarousel'
import { isHttpUrl } from '@/lib/links'
import { sx } from '@/lib/sx'
import { cn } from '@/lib/utils'
import { shared } from '@/styles/shared.stylex'
import { CoverImage, HERO_SIZES } from './CoverImage'

const styles = stylex.create({
  actions: {
    marginTop: '1.25rem',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '0.75rem',
  },
})

export type HeroSlide = {
  id: string
  title: string
  description: string
  ctaLabel: string
  ctaHref: string
  moreInfoHref?: string
  moreInfoLabel?: string
  cover: PageCoverImage
  badge?: string
  meta?: string
}

type HeroCarouselProps = {
  slides: HeroSlide[]
  eyebrow?: string
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () =>
      setReduced(mq.matches || document.documentElement.dataset.animations === 'off')
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])
  return reduced
}

export function HeroCarousel({ slides, eyebrow }: HeroCarouselProps) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const frameRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(true)
  const [visibleTab, setVisibleTab] = useState(true)
  const reduced = usePrefersReducedMotion()
  const active = slides[index] ?? slides[0]
  const count = slides.length
  const [neighborsReady, setNeighborsReady] = useState(false)

  const go = useCallback(
    (dir: -1 | 1) => {
      if (count < 2) return
      setNeighborsReady(true)
      setIndex((i) => (i + dir + count) % count)
    },
    [count],
  )

  const goNext = useCallback(() => go(1), [go])
  const goPrev = useCallback(() => go(-1), [go])

  useSwipeCarousel(frameRef, {
    enabled: count > 1,
    onSwipeLeft: goNext,
    onSwipeRight: goPrev,
  })

  useEffect(() => {
    const enable = () => setNeighborsReady(true)
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(enable, { timeout: 900 })
      return () => window.cancelIdleCallback(id)
    }
    const timer = window.setTimeout(enable, 280)
    return () => window.clearTimeout(timer)
  }, [])

  /** First paint only needs the active 1280w slide; neighbors wait until idle. */
  const mounted = useMemo(() => {
    if (count === 0) return new Set<number>()
    const set = new Set<number>([index])
    if (neighborsReady && count > 1) {
      set.add((index + 1) % count)
      set.add((index - 1 + count) % count)
    }
    return set
  }, [index, count, neighborsReady])

  useEffect(() => {
    const onVisibility = () => setVisibleTab(document.visibilityState === 'visible')
    onVisibility()
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  useEffect(() => {
    const el = frameRef.current
    if (!el) return
    const root = document.getElementById('main-content')
    const observer = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { root, threshold: 0.2 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const el = frameRef.current
    if (!el) return
    const pause = () => setPaused(true)
    const resume = () => setPaused(false)
    el.addEventListener('pointerenter', pause)
    el.addEventListener('pointerleave', resume)
    return () => {
      el.removeEventListener('pointerenter', pause)
      el.removeEventListener('pointerleave', resume)
    }
  }, [])

  useEffect(() => {
    if (count < 2 || reduced || !inView || !visibleTab || paused) return
    const id = window.setInterval(goNext, 7000)
    return () => window.clearInterval(id)
  }, [count, reduced, inView, visibleTab, paused, goNext])

  if (!active) return null

  return (
    <section
      className="streaming-hero streaming-hero--bleed"
      aria-roledescription="carousel"
      aria-label={eyebrow ?? 'Hero'}
    >
      <div ref={frameRef} className="streaming-hero__frame streaming-hero__frame--swipe">
        {slides.map((slide, i) => (
          <div
            key={slide.id}
            className={cn('streaming-hero__slide', i === index && 'streaming-hero__slide--active')}
            aria-hidden={i !== index}
          >
            {mounted.has(i) ? (
              <CoverImage
                cover={slide.cover}
                className="streaming-hero__img"
                sizes={HERO_SIZES}
                priority={i === 0}
              />
            ) : null}
          </div>
        ))}

        <div className="streaming-hero__veil" aria-hidden />

        <div className="streaming-hero__content">
          {active.badge ? (
            <span className="streaming-badge streaming-badge--live">{active.badge}</span>
          ) : null}
          {eyebrow && !active.badge ? <p className="streaming-hero__eyebrow">{eyebrow}</p> : null}
          <h1 className="streaming-hero__title">{active.title}</h1>
          {active.meta ? <p className="streaming-hero__meta">{active.meta}</p> : null}
          <p className="streaming-hero__desc">{active.description}</p>
          <div {...sx(styles.actions)}>
            {isHttpUrl(active.ctaHref) ? (
              <ExternalLink href={active.ctaHref} className="streaming-btn streaming-btn--play">
                <Play {...sx(shared.iconSm)} solid aria-hidden />
                {active.ctaLabel}
              </ExternalLink>
            ) : (
              <NotionLink href={active.ctaHref} className="streaming-btn streaming-btn--play">
                <Play {...sx(shared.iconSm)} solid aria-hidden />
                {active.ctaLabel}
              </NotionLink>
            )}
            {active.moreInfoHref ? (
              isHttpUrl(active.moreInfoHref) ? (
                <ExternalLink
                  href={active.moreInfoHref}
                  className="streaming-btn streaming-btn--ghost streaming-btn--more"
                >
                  <Info {...sx(shared.iconSm)} aria-hidden />
                  {active.moreInfoLabel ?? 'More Info'}
                </ExternalLink>
              ) : (
                <NotionLink
                  href={active.moreInfoHref}
                  className="streaming-btn streaming-btn--ghost streaming-btn--more"
                >
                  <Info {...sx(shared.iconSm)} aria-hidden />
                  {active.moreInfoLabel ?? 'More Info'}
                </NotionLink>
              )
            ) : null}
          </div>
        </div>

        {count > 1 ? (
          <div className="streaming-hero__controls">
            <button
              type="button"
              className="streaming-hero__nav streaming-hero__nav--prev"
              onClick={(e) => {
                e.stopPropagation()
                goPrev()
              }}
              aria-label="Previous slide"
            >
              <ChevronLeft {...sx(shared.iconMd)} strokeWidth={2} aria-hidden />
            </button>
            <button
              type="button"
              className="streaming-hero__nav streaming-hero__nav--next"
              onClick={(e) => {
                e.stopPropagation()
                goNext()
              }}
              aria-label="Next slide"
            >
              <ChevronRight {...sx(shared.iconMd)} strokeWidth={2} aria-hidden />
            </button>
            <fieldset className="streaming-hero__dots">
              <legend className="sr-only">Slides</legend>
              {slides.map((slide, i) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-current={i === index ? 'true' : undefined}
                  aria-label={slide.title}
                  className={cn(
                    'streaming-hero__dot',
                    i === index && 'streaming-hero__dot--active',
                  )}
                  onClick={(e) => {
                    e.stopPropagation()
                    setIndex(i)
                  }}
                />
              ))}
            </fieldset>
          </div>
        ) : null}
      </div>
    </section>
  )
}
