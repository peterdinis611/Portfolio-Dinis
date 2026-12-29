'use client'

import { useEffect, useRef, useState } from 'react'
import { DisneySplash } from '@/components/streaming/DisneySplash'
import { type Lang, translations } from '@/i18n/translations'
import {
  type Celebration,
  introSessionKey,
  readCelebrationOverride,
  resolveCelebration,
} from '@/lib/celebration'

type PreloadScreenProps = {
  lang?: Lang
  onDone?: () => void
  /** Force-show (skip session gate) — Storybook / tests */
  force?: boolean
}

/** Bump when intro visuals change so returning visitors see the new splash once. */
export const DISNEY_INTRO_SESSION_KEY = 'portfolio-disney-intro-v5'

function currentCelebration(): Celebration {
  if (typeof window === 'undefined') return 'none'
  return resolveCelebration(new Date(), readCelebrationOverride(window.location.search))
}

function shouldSkipIntro(force: boolean, celebration: Celebration): boolean {
  if (force) return false
  try {
    if (sessionStorage.getItem(introSessionKey(celebration)) === '1') return true
  } catch {
    /* ignore */
  }
  if (
    document.documentElement.dataset.animations === 'off' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return true
  }
  return false
}

export function PreloadScreen({ lang = 'sk', onDone, force = false }: PreloadScreenProps) {
  const ui = translations[lang].ui
  const [celebration, setCelebration] = useState<Celebration>('none')
  const [phase, setPhase] = useState<'boot' | 'enter' | 'hold' | 'exit' | 'gone'>('boot')
  const doneRef = useRef(false)

  useEffect(() => {
    const nextCelebration = currentCelebration()
    setCelebration(nextCelebration)

    if (shouldSkipIntro(force, nextCelebration)) {
      setPhase('gone')
      if (!doneRef.current) {
        doneRef.current = true
        onDone?.()
      }
      return
    }

    setPhase('enter')
    const hold = window.setTimeout(() => setPhase('hold'), 640)
    const exit = window.setTimeout(() => setPhase('exit'), 2360)
    const done = window.setTimeout(() => {
      try {
        sessionStorage.setItem(introSessionKey(nextCelebration), '1')
      } catch {
        /* ignore */
      }
      setPhase('gone')
      if (!doneRef.current) {
        doneRef.current = true
        onDone?.()
      }
    }, 2720)

    return () => {
      window.clearTimeout(hold)
      window.clearTimeout(exit)
      window.clearTimeout(done)
    }
  }, [force, onDone])

  if (phase === 'gone') return null

  if (phase === 'boot') {
    return <div className="disney-intro" aria-hidden />
  }

  return (
    <DisneySplash
      lang={lang}
      variant="fullscreen"
      celebration={celebration}
      exiting={phase === 'exit'}
      label={phase === 'exit' ? ui.preloadDone : ui.preloadLoading}
    />
  )
}
