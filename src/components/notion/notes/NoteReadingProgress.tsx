'use client'

import * as stylex from '@stylexjs/stylex'
import { useEffect, useState } from 'react'
import { sx } from '@/lib/sx'

const styles = stylex.create({
  track: {
    pointerEvents: 'none',
    position: 'fixed',
    top: 0,
    right: 0,
    left: 0,
    zIndex: 40,
    height: 2,
    '@media (min-width: 768px)': {
      left: 'var(--sidebar-w, 0px)',
    },
  },
  bar: {
    height: '100%',
    transformOrigin: 'left',
    transitionProperty: 'width',
    transitionDuration: '75ms',
    transitionTimingFunction: 'ease-out',
  },
})

/** Thin reading progress bar pinned to the scroll pane top. */
export function NoteReadingProgress({
  targetId = 'main-content',
  accent,
}: {
  targetId?: string
  accent?: string
}) {
  const [progress, setProgress] = useState(0)
  const bar = sx(styles.bar)

  useEffect(() => {
    const pane = document.getElementById(targetId)
    if (!pane) return

    const onScroll = () => {
      const max = pane.scrollHeight - pane.clientHeight
      if (max <= 0) {
        setProgress(0)
        return
      }
      setProgress(Math.min(1, Math.max(0, pane.scrollTop / max)))
    }

    onScroll()
    pane.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      pane.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [targetId])

  return (
    <div {...sx(styles.track)} aria-hidden>
      <div
        className={bar.className}
        style={{
          ...bar.style,
          width: `${progress * 100}%`,
          background: accent ?? 'var(--primary)',
        }}
      />
    </div>
  )
}
