'use client'

import { useEffect, useState } from 'react'
import {
  type Celebration,
  msUntilNextCelebrationChange,
  readCelebrationOverride,
  resolveCelebration,
} from '@/lib/celebration'

const MAX_TIMEOUT_MS = 2_147_483_647

/** Client-only calendar + `?celebrate=` preview. Starts as `none` to match SSR. */
export function useCelebration(): Celebration {
  const [celebration, setCelebration] = useState<Celebration>('none')

  useEffect(() => {
    let timer = 0

    const sync = () => {
      const override = readCelebrationOverride(window.location.search)
      setCelebration(resolveCelebration(new Date(), override))
      if (override) return

      const wait = msUntilNextCelebrationChange()
      if (wait == null) return
      timer = window.setTimeout(sync, Math.min(wait + 50, MAX_TIMEOUT_MS))
    }

    sync()
    return () => window.clearTimeout(timer)
  }, [])

  return celebration
}
