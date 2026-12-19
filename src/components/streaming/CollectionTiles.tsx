'use client'

import { NotionLink } from '@/components/notion/NotionLink'
import { CoverImage, LANDSCAPE_SIZES } from '@/components/streaming/CoverImage'
import { getProjectCover } from '@/data/page-covers'
import { projects } from '@/data/portfolio'
import type { Lang } from '@/i18n/translations'
import { pageHref } from '@/lib/portfolio-route'
import {
  hasLiveProject,
  isDesktopProject,
  isWebProject,
  type ProjectShelf,
} from '@/lib/project-shelves'
import { cn } from '@/lib/utils'

type CollectionTilesProps = {
  lang: Lang
  className?: string
  active?: ProjectShelf | 'all'
  onSelect?: (shelf: ProjectShelf) => void
}

export function CollectionTiles({ lang, className, active, onSelect }: CollectionTilesProps) {
  const desktop = projects.filter(isDesktopProject)
  const web = projects.filter(isWebProject)
  const live = projects.filter(hasLiveProject)

  const collections: {
    id: ProjectShelf
    title: string
    hint: string
    count: number
    coverId: string | undefined
  }[] = [
    {
      id: 'desktop',
      title: 'Desktop',
      hint: lang === 'sk' ? 'Tauri & native' : 'Tauri & native',
      count: desktop.length,
      coverId: desktop[0]?.id,
    },
    {
      id: 'web',
      title: 'Web',
      hint: lang === 'sk' ? 'Next.js platformy' : 'Next.js platforms',
      count: web.length,
      coverId: web[0]?.id,
    },
    {
      id: 'live',
      title: 'Live',
      hint: lang === 'sk' ? 'Otvorené demá' : 'Open demos',
      count: live.length,
      coverId: live[0]?.id,
    },
  ]

  return (
    <section
      className={cn('streaming-collections', className)}
      aria-labelledby="collections-heading"
    >
      <div className="streaming-collections__head">
        <h2 id="collections-heading" className="streaming-row__title">
          {lang === 'sk' ? 'Kolekcie' : 'Collections'}
        </h2>
      </div>
      <div className="streaming-collections__grid">
        {collections.map((item) => {
          const cover = item.coverId ? getProjectCover(item.coverId) : undefined
          const href = `${pageHref(lang, 'projects')}?shelf=${item.id}`
          const selected = active === item.id
          const inner = (
            <>
              {cover ? (
                <CoverImage
                  cover={cover}
                  className="streaming-collection__img"
                  sizes={LANDSCAPE_SIZES}
                />
              ) : (
                <span className="streaming-collection__fallback" />
              )}
              <span className="streaming-collection__veil" aria-hidden />
              <span className="streaming-collection__copy">
                <span className="streaming-collection__title">{item.title}</span>
                <span className="streaming-collection__hint">
                  {item.hint} · {item.count}
                </span>
              </span>
            </>
          )

          if (onSelect) {
            return (
              <button
                key={item.id}
                type="button"
                className={cn('streaming-collection', selected && 'streaming-collection--active')}
                onClick={() => onSelect(item.id)}
                aria-pressed={selected}
              >
                {inner}
              </button>
            )
          }

          return (
            <NotionLink
              key={item.id}
              href={href}
              className={cn('streaming-collection', selected && 'streaming-collection--active')}
            >
              {inner}
            </NotionLink>
          )
        })}
      </div>
    </section>
  )
}
