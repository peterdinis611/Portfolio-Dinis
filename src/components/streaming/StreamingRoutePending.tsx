'use client'

import { DisneySplash } from '@/components/streaming/DisneySplash'
import type { Lang } from '@/i18n/translations'
import { translations } from '@/i18n/translations'

/** In-pane overlay while a client navigation is in flight. */
export function StreamingRoutePending({ lang, active }: { lang: Lang; active: boolean }) {
  if (!active) return null

  const label = translations[lang].ui.preloadLoading

  return (
    <div className="disney-route-pending" aria-busy="true">
      <DisneySplash lang={lang} variant="inline" festive label={label} />
    </div>
  )
}
