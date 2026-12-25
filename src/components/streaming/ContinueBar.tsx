'use client'

import { useEffect, useState } from 'react'
import { Play, X } from '@/components/icons/pulso'
import { NotionLink } from '@/components/notion/NotionLink'
import type { Lang } from '@/i18n/translations'
import { type ContinueItem, readContinue, requestContinueRestore } from '@/lib/continue-browsing'
import { cn } from '@/lib/utils'
import { sx } from '@/lib/sx'
import { shared } from '@/styles/shared.stylex'

type ContinueBarProps = {
  lang: Lang
  className?: string
}

export function ContinueBar({ lang, className }: ContinueBarProps) {
  const [item, setItem] = useState<ContinueItem | null>(null)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    const sync = () => setItem(readContinue())
    sync()
    window.addEventListener('portfolio:continue', sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener('portfolio:continue', sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  if (!item || dismissed) return null

  const copy = {
    kicker: lang === 'sk' ? 'Pokračovať' : 'Continue browsing',
    resume: lang === 'sk' ? 'Pokračovať' : 'Resume',
    dismiss: lang === 'sk' ? 'Skryť' : 'Dismiss',
  }
  const pct = Math.round(item.progress * 100)

  return (
    <div className={cn('streaming-continue', className)}>
      <div
        className="streaming-continue__progress"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        aria-label={copy.kicker}
      >
        <span style={{ width: `${Math.max(6, pct)}%` }} />
      </div>
      <div className="streaming-continue__row">
        <span
          className="streaming-continue__hit"
          onPointerDown={() => requestContinueRestore(item.href, item.progress)}
        >
          <NotionLink href={item.href} className="streaming-continue__link">
            <Play {...sx(shared.iconXs)} solid aria-hidden />
            <span className="streaming-continue__kicker">{copy.kicker}</span>
            <span className="streaming-continue__title">{item.title}</span>
          </NotionLink>
        </span>
        <button
          type="button"
          className="streaming-continue__dismiss"
          onClick={() => setDismissed(true)}
          aria-label={copy.dismiss}
        >
          <X {...sx(shared.iconXs)} aria-hidden />
        </button>
      </div>
    </div>
  )
}
