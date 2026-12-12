'use client'

import type { PageCoverImage } from '@/data/page-covers'
import { cn } from '@/lib/utils'

type CoverImageProps = {
  cover: PageCoverImage
  className?: string
  /** CSS sizes hint — browser picks density; we ship already-optimized public webp. */
  sizes: string
  priority?: boolean
}

/**
 * Native picture — skips `/_next/image` optimizer (slow on first hit / dev).
 * Covers in `/public/covers` are already ~1280w WebP/JPEG.
 */
export function CoverImage({ cover, className, sizes, priority = false }: CoverImageProps) {
  const jpg = cover.src
  const webp = cover.srcWebp

  return (
    <picture className="contents">
      {webp ? <source srcSet={`${webp} 1280w`} type="image/webp" sizes={sizes} /> : null}
      <img
        src={jpg}
        srcSet={`${jpg} 1280w`}
        sizes={sizes}
        alt=""
        width={1280}
        height={853}
        className={cn('streaming-cover', className)}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding={priority ? 'sync' : 'async'}
        draggable={false}
        style={cover.objectPosition ? { objectPosition: cover.objectPosition } : undefined}
      />
    </picture>
  )
}

export const POSTER_SIZES = '(max-width: 640px) 45vw, (max-width: 1024px) 200px, 220px'

export const LANDSCAPE_SIZES = '(max-width: 640px) 80vw, (max-width: 1024px) 320px, 360px'

export const HERO_SIZES = '100vw'
