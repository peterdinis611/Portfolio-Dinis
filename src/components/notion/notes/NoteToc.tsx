'use client'

import * as stylex from '@stylexjs/stylex'
import { useEffect, useState } from 'react'
import type { NoteTocItem } from '@/lib/note-blocks'
import { sx } from '@/lib/sx'
import { colors } from '@/styles/tokens.stylex'

const styles = stylex.create({
  title: {
    marginBottom: '0.5rem',
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.08em',
    color: colors.mutedForeground,
    textTransform: 'uppercase',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
    borderLeftWidth: 1,
    borderLeftStyle: 'solid',
    borderLeftColor: {
      default: 'rgba(55,53,47,0.12)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.12)',
    },
  },
  link: {
    display: 'block',
    borderLeftWidth: 2,
    borderLeftStyle: 'solid',
    paddingBlock: '0.25rem',
    fontSize: 12.5,
    lineHeight: 1.375,
    transitionProperty: 'color, border-color',
    transitionDuration: '150ms',
  },
  linkH2: {
    paddingLeft: '0.75rem',
  },
  linkH3: {
    paddingLeft: '1rem',
  },
  linkActive: {
    marginLeft: -1,
    borderLeftColor: 'var(--primary)',
    fontWeight: 500,
    color: colors.foreground,
  },
  linkIdle: {
    borderLeftColor: 'transparent',
    color: {
      default: colors.mutedForeground,
      ':hover': colors.foreground,
    },
  },
})

export function NoteToc({
  items,
  title,
  className,
}: {
  items: NoteTocItem[]
  title: string
  className?: string
}) {
  const [activeId, setActiveId] = useState<string | null>(items[0]?.id ?? null)

  useEffect(() => {
    if (items.length === 0) return
    const pane = document.getElementById('main-content')
    if (!pane) return

    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el))

    const onScroll = () => {
      const offset = pane.scrollTop + 120
      let current = items[0]?.id ?? null
      for (const el of headings) {
        if (el.offsetTop <= offset) current = el.id
      }
      setActiveId(current)
    }

    onScroll()
    pane.addEventListener('scroll', onScroll, { passive: true })
    return () => pane.removeEventListener('scroll', onScroll)
  }, [items])

  if (items.length < 2) return null

  return (
    <nav {...sx('note-toc', className)} aria-label={title}>
      <p {...sx(styles.title)}>{title}</p>
      <ol {...sx(styles.list)}>
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={(event) => {
                event.preventDefault()
                const el = document.getElementById(item.id)
                const pane = document.getElementById('main-content')
                if (!el || !pane) return
                pane.scrollTo({ top: Math.max(0, el.offsetTop - 88), behavior: 'smooth' })
                setActiveId(item.id)
                const next = `${window.location.pathname}${window.location.search}#${item.id}`
                window.history.replaceState(null, '', next)
              }}
              {...sx(
                styles.link,
                item.level === 3 ? styles.linkH3 : styles.linkH2,
                activeId === item.id ? styles.linkActive : styles.linkIdle,
              )}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
