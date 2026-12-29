'use client'

import { DisneySplash } from '@/components/streaming/DisneySplash'
import type { Lang } from '@/i18n/translations'
import { translations } from '@/i18n/translations'
import { useCelebration } from '@/lib/use-celebration'

/** In-pane overlay while a client navigation is in flight. */
export function StreamingRoutePending({ lang, active }: { lang: Lang; active: boolean }) {
  const celebration = useCelebration()
  if (!active) return null

  const label = translations[lang].ui.preloadLoading

  return (
    <div className="disney-route-pending" aria-busy="true">
      <DisneySplash lang={lang} variant="inline" celebration={celebration} label={label} />
    </div>
  )
}
