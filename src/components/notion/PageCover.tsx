'use client'

import * as stylex from '@stylexjs/stylex'
import { type CSSProperties, useEffect, useState } from 'react'
import {
  getProjectCover,
  type PageCoverImage,
  type PageCoverVariant,
  pageCoverImages,
} from '@/data/page-covers'
import { sx } from '@/lib/sx'

export type { PageCoverVariant }

/** Client-only: shine once per cover URL per session (never touch during SSR/hydrate). */
const shoneCovers = new Set<string>()

const styles = stylex.create({
  picture: {
    position: 'absolute',
    inset: 0,
    display: 'block',
    height: '100%',
    width: '100%',
  },
  coverLight: {
    display: {
      default: 'block',
      [stylex.when.ancestor('[class~="dark"]')]: 'none',
    },
  },
  coverDark: {
    display: {
      default: 'none',
      [stylex.when.ancestor('[class~="dark"]')]: 'block',
    },
  },
  img: {
    position: 'absolute',
    inset: 0,
    height: '100%',
    width: '100%',
    objectFit: 'cover',
  },
  cover: {
    pointerEvents: 'none',
    position: 'relative',
    height: {
      default: '12rem',
      '@media (min-width: 640px)': '15rem',
      '@media (min-width: 768px)': '18rem',
    },
    width: '100%',
    overflow: 'hidden',
  },
  media: {
    position: 'absolute',
    inset: 0,
    zIndex: 0,
  },
  accent: {
    position: 'absolute',
    inset: 0,
    zIndex: 1,
    opacity: {
      default: 0.35,
      [stylex.when.ancestor('[class~="dark"]')]: 0.25,
    },
    mixBlendMode: {
      default: 'multiply',
      [stylex.when.ancestor('[class~="dark"]')]: 'soft-light',
    },
  },
  veil: {
    position: 'absolute',
    inset: 0,
    zIndex: 1,
    backgroundColor: {
      default: 'transparent',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(0,0,0,0.1)',
    },
  },
  fade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 2,
    height: {
      default: '2.5rem',
      '@media (min-width: 640px)': '3rem',
    },
    backgroundImage:
      'linear-gradient(to top, var(--background), color-mix(in srgb, var(--background) 35%, transparent), transparent)',
  },
  shine: {
    zIndex: 3,
  },
})

function CoverPicture({
  cover,
  mode,
  eager,
  className,
}: {
  cover: PageCoverImage
  mode: 'light' | 'dark' | 'single'
  eager?: boolean
  className?: string
}) {
  const jpg = mode === 'dark' ? (cover.srcDark ?? cover.src) : cover.src
  const webp = mode === 'dark' ? (cover.srcDarkWebp ?? cover.srcWebp) : cover.srcWebp
  const objectPosition =
    mode === 'dark' ? (cover.objectPositionDark ?? cover.objectPosition) : cover.objectPosition

  return (
    <picture {...sx(styles.picture, className)}>
      {webp ? (
        <source
          srcSet={webp}
          type="image/webp"
          sizes="(max-width: 768px) 100vw, min(100vw, 1100px)"
        />
      ) : null}
      <img
        src={jpg}
        alt=""
        {...sx(styles.img, 'page-cover-img')}
        style={objectPosition ? { objectPosition } : undefined}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'}
        decoding="async"
        draggable={false}
        width={1280}
        height={854}
        sizes="(max-width: 768px) 100vw, min(100vw, 1100px)"
      />
    </picture>
  )
}

export function PageCover({
  variant,
  projectId,
  cover,
  className,
  accent,
}: {
  variant?: PageCoverVariant
  projectId?: string
  cover?: PageCoverImage
  className?: string
  accent?: string
}) {
  const resolved =
    cover ??
    (projectId
      ? (getProjectCover(projectId) ?? pageCoverImages.projects)
      : pageCoverImages[variant ?? 'about'])
  const eager =
    Boolean(projectId) || Boolean(cover) || variant === 'about' || variant === 'projects'
  const hasDark = Boolean(resolved.srcDark)
  const shineKey = `${resolved.src}|${resolved.srcDark ?? ''}`
  // SSR + hydrate: always static. Decide shine after mount so server module Set can't diverge.
  const [playShine, setPlayShine] = useState(false)

  useEffect(() => {
    if (shoneCovers.has(shineKey)) {
      setPlayShine(false)
      return
    }
    shoneCovers.add(shineKey)
    setPlayShine(true)
  }, [shineKey])

  return (
    <div
      {...sx(styles.cover, 'page-cover', className)}
      style={accent ? ({ '--note-accent': accent } as CSSProperties) : undefined}
    >
      <div {...sx(styles.media)}>
        {hasDark ? (
          <>
            <CoverPicture
              cover={resolved}
              mode="light"
              eager={eager}
              className={sx(styles.coverLight).className}
            />
            <CoverPicture
              cover={resolved}
              mode="dark"
              eager={eager}
              className={sx(styles.coverDark).className}
            />
          </>
        ) : (
          <CoverPicture cover={resolved} mode="single" eager={eager} />
        )}
      </div>

      {accent ? (
        <div
          {...sx(styles.accent)}
          style={{
            background: `linear-gradient(135deg, ${accent} 0%, transparent 55%)`,
          }}
          aria-hidden
        />
      ) : (
        <div {...sx(styles.veil)} aria-hidden />
      )}

      <div {...sx(styles.fade)} aria-hidden />
      <div
        className={
          sx(styles.shine, 'page-cover-shine', !playShine && 'page-cover-shine--static').className
        }
        aria-hidden
      />
    </div>
  )
}
