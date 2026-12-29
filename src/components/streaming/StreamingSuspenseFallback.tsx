'use client'

import { usePathname } from 'next/navigation'
import { DisneySplash } from '@/components/streaming/DisneySplash'
import type { Lang } from '@/i18n/translations'
import { isLocale } from '@/lib/locale'
import { useCelebration } from '@/lib/use-celebration'

/**
 * Shared Suspense / `loading.tsx` fallback — same Disney splash language as boot intro.
 */
export function StreamingSuspenseFallback({ lang }: { lang?: Lang } = {}) {
  const pathname = usePathname()
  const segment = pathname?.split('/').filter(Boolean)[0]
  const resolved: Lang = lang ?? (isLocale(segment) ? segment : 'sk')

  const celebration = useCelebration()

  return <DisneySplash lang={resolved} variant="inline" celebration={celebration} />
}
