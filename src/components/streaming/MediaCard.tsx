'use client'

import {
  type FocusEvent,
  type PointerEvent,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { createPortal } from 'react-dom'
import { BrandIcon } from '@/components/icons/BrandIcon'
import { ArrowUpRight, Play } from '@/components/icons/pulso'
import { NotionLink } from '@/components/notion/NotionLink'
import { ProjectIcon } from '@/components/notion/ProjectIcon'
import { ExternalLink } from '@/components/ui/ExternalLink'
import type { PageCoverImage } from '@/data/page-covers'
import type { Lang } from '@/i18n/translations'
import { isHttpUrl } from '@/lib/links'
import { cn } from '@/lib/utils'
import { sx } from '@/lib/sx'
import { shared } from '@/styles/shared.stylex'
import { CoverImage, LANDSCAPE_SIZES, POSTER_SIZES } from './CoverImage'

const PREVIEW_DELAY_MS = 400

type MediaCardProps = {
  href: string
  title: string
  subtitle?: string
  description?: string
  cover?: PageCoverImage
  projectId?: string
  className?: string
  priority?: boolean
  /** poster = Disney+ vertical tile; landscape = browse/search tile */
  variant?: 'poster' | 'landscape'
  badge?: string
  showMeta?: boolean
  liveUrl?: string
  githubUrl?: string
  lang?: Lang
}

function canHoverPreview() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches
}

export function MediaCard({
  href,
  title,
  subtitle,
  description,
  cover,
  projectId,
  className,
  priority,
  variant = 'poster',
  badge,
  showMeta = false,
  liveUrl,
  githubUrl,
  lang = 'en',
}: MediaCardProps) {
  const previewId = useId()
  const cardRef = useRef<HTMLAnchorElement>(null)
  const previewRef = useRef<HTMLFieldSetElement>(null)
  const openTimer = useRef<number | null>(null)
  const closeTimer = useRef<number | null>(null)
  const [previewOpen, setPreviewOpen] = useState(false)
  const [rect, setRect] = useState<DOMRect | null>(null)
  const [previewTop, setPreviewTop] = useState(12)
  const [mounted, setMounted] = useState(false)

  const copy = {
    open: lang === 'sk' ? 'Otvoriť' : 'Open',
    github: 'GitHub',
    live: lang === 'sk' ? 'Live' : 'Live',
  }

  useEffect(() => {
    setMounted(true)
  }, [])

  const clearTimers = useCallback(() => {
    if (openTimer.current) window.clearTimeout(openTimer.current)
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    openTimer.current = null
    closeTimer.current = null
  }, [])

  const measure = useCallback(() => {
    const el = cardRef.current
    if (!el) return
    setRect(el.getBoundingClientRect())
  }, [])

  const scheduleOpen = useCallback(() => {
    if (!canHoverPreview()) return
    clearTimers()
    openTimer.current = window.setTimeout(() => {
      measure()
      setPreviewOpen(true)
    }, PREVIEW_DELAY_MS)
  }, [clearTimers, measure])

  const scheduleClose = useCallback(() => {
    clearTimers()
    closeTimer.current = window.setTimeout(() => setPreviewOpen(false), 120)
  }, [clearTimers])

  useEffect(() => () => clearTimers(), [clearTimers])

  useEffect(() => {
    if (!previewOpen) return
    const onReposition = () => measure()
    const pane = document.getElementById('main-content')
    pane?.addEventListener('scroll', onReposition, { passive: true })
    window.addEventListener('resize', onReposition)
    window.addEventListener('scroll', onReposition, true)
    return () => {
      pane?.removeEventListener('scroll', onReposition)
      window.removeEventListener('resize', onReposition)
      window.removeEventListener('scroll', onReposition, true)
    }
  }, [previewOpen, measure])

  const onPointerEnter = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType !== 'mouse') return
    scheduleOpen()
  }

  const onFocus = (event: FocusEvent<HTMLAnchorElement>) => {
    if (!event.currentTarget.matches(':focus-visible')) return
    scheduleOpen()
  }

  const previewWidth = variant === 'poster' ? 280 : 320
  let previewLeft = 12
  if (rect && typeof window !== 'undefined') {
    previewLeft = rect.left + rect.width / 2 - previewWidth / 2
    previewLeft = Math.max(12, Math.min(previewLeft, window.innerWidth - previewWidth - 12))
  }

  useLayoutEffect(() => {
    if (!previewOpen || !rect) return
    const height = previewRef.current?.offsetHeight ?? 292
    let top = Math.max(12, rect.top - 18)
    if (top + height > window.innerHeight - 12) {
      top = Math.max(12, window.innerHeight - height - 12)
    }
    setPreviewTop(top)
  }, [previewOpen, rect])

  return (
    <>
      <NotionLink
        ref={cardRef}
        href={href}
        className={cn(
          'streaming-card group',
          variant === 'landscape' ? 'streaming-card--landscape' : 'streaming-card--poster',
          previewOpen && 'streaming-card--previewing',
          className,
        )}
        aria-label={title}
        aria-describedby={previewOpen ? previewId : undefined}
        onPointerEnter={onPointerEnter}
        onPointerLeave={scheduleClose}
        onFocus={onFocus}
        onBlur={scheduleClose}
      >
        <div className="streaming-card__media">
          {cover ? (
            <CoverImage
              cover={cover}
              className="streaming-card__img"
              sizes={variant === 'landscape' ? LANDSCAPE_SIZES : POSTER_SIZES}
              priority={priority}
            />
          ) : (
            <div className="streaming-card__fallback">
              {projectId ? <ProjectIcon projectId={projectId} size="lg" /> : null}
            </div>
          )}
          {badge ? <span className="streaming-card__badge">{badge}</span> : null}
          <div className="streaming-card__shade" aria-hidden />
          <div className="streaming-card__hover-title">
            <p>{title}</p>
            {subtitle ? <span>{subtitle}</span> : null}
          </div>
        </div>
        {showMeta ? (
          <div className="streaming-card__meta">
            <p className="streaming-card__title">{title}</p>
            {subtitle ? <p className="streaming-card__sub">{subtitle}</p> : null}
          </div>
        ) : null}
      </NotionLink>

      {mounted && previewOpen && rect
        ? createPortal(
            <fieldset
              ref={previewRef}
              id={previewId}
              className="streaming-preview"
              style={{ width: previewWidth, left: previewLeft, top: previewTop }}
              aria-label={title}
              onPointerEnter={clearTimers}
              onPointerLeave={scheduleClose}
            >
              <NotionLink href={href} className="streaming-preview__media">
                {cover ? (
                  <CoverImage
                    cover={cover}
                    className="streaming-preview__img"
                    sizes={`${previewWidth}px`}
                  />
                ) : null}
                {badge ? <span className="streaming-card__badge">{badge}</span> : null}
              </NotionLink>
              <div className="streaming-preview__body">
                <p className="streaming-preview__title">{title}</p>
                {subtitle ? <p className="streaming-preview__sub">{subtitle}</p> : null}
                {description ? <p className="streaming-preview__desc">{description}</p> : null}
                <div className="streaming-preview__actions">
                  <NotionLink
                    href={href}
                    className="streaming-preview__btn streaming-preview__btn--play"
                  >
                    <Play {...sx(shared.iconXs)} solid aria-hidden />
                    {copy.open}
                  </NotionLink>
                  {liveUrl && isHttpUrl(liveUrl) ? (
                    <ExternalLink
                      href={liveUrl}
                      className="streaming-preview__btn streaming-preview__btn--ghost"
                    >
                      {copy.live}
                      <ArrowUpRight {...sx(shared.iconXs)} aria-hidden />
                    </ExternalLink>
                  ) : null}
                  {githubUrl ? (
                    <ExternalLink
                      href={githubUrl}
                      className="streaming-preview__btn streaming-preview__btn--icon"
                      aria-label={copy.github}
                    >
                      <BrandIcon slug="github" size={14} label={copy.github} theme="dark" />
                    </ExternalLink>
                  ) : null}
                </div>
              </div>
            </fieldset>,
            document.body,
          )
        : null}
    </>
  )
}
