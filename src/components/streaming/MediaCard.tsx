'use client'

import { NotionLink } from '@/components/notion/NotionLink'
import { ProjectIcon } from '@/components/notion/ProjectIcon'
import type { PageCoverImage } from '@/data/page-covers'
import { cn } from '@/lib/utils'
import { CoverImage, LANDSCAPE_SIZES, POSTER_SIZES } from './CoverImage'

type MediaCardProps = {
  href: string
  title: string
  subtitle?: string
  cover?: PageCoverImage
  projectId?: string
  className?: string
  priority?: boolean
  /** poster = Disney+ vertical tile; landscape = browse/search tile */
  variant?: 'poster' | 'landscape'
  badge?: string
  showMeta?: boolean
}

export function MediaCard({
  href,
  title,
  subtitle,
  cover,
  projectId,
  className,
  priority,
  variant = 'poster',
  badge,
  showMeta = false,
}: MediaCardProps) {
  return (
    <NotionLink
      href={href}
      className={cn(
        'streaming-card group',
        variant === 'landscape' ? 'streaming-card--landscape' : 'streaming-card--poster',
        className,
      )}
      aria-label={title}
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
  )
}
