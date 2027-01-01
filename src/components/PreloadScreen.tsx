'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { DisneySplash } from '@/components/streaming/DisneySplash'
import { type Lang, translations } from '@/i18n/translations'
import {
  type Celebration,
  introSessionKey,
  readCelebrationOverride,
  resolveCelebration,
} from '@/lib/celebration'
import { introSchedule } from '@/lib/intro-timing'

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
  if (typeof document !== 'undefined' && document.documentElement.dataset.introSkip === '1') {
    return true
  }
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
  const [phase, setPhase] = useState<'enter' | 'hold' | 'exit' | 'gone'>('enter')
  const doneRef = useRef(false)
  const onDoneRef = useRef(onDone)
  onDoneRef.current = onDone

  const finish = useCallback(() => {
    setPhase('gone')
    if (!doneRef.current) {
      doneRef.current = true
      onDoneRef.current?.()
    }
  }, [])

  useEffect(() => {
    if (doneRef.current) return

    const nextCelebration = currentCelebration()
    setCelebration(nextCelebration)

    if (shouldSkipIntro(force, nextCelebration)) {
      finish()
      return
    }

    const schedule = introSchedule(force ? 0 : performance.now())
    if (schedule.doneIn === 0) {
      try {
        sessionStorage.setItem(introSessionKey(nextCelebration), '1')
      } catch {
        /* ignore */
      }
      finish()
      return
    }

    setPhase(schedule.holdIn === 0 ? 'hold' : 'enter')
    const hold = window.setTimeout(() => setPhase('hold'), schedule.holdIn)
    const exit = window.setTimeout(() => setPhase('exit'), schedule.exitIn)
    const done = window.setTimeout(() => {
      try {
        sessionStorage.setItem(introSessionKey(nextCelebration), '1')
      } catch {
        /* ignore */
      }
      finish()
    }, schedule.doneIn)

    return () => {
      window.clearTimeout(hold)
      window.clearTimeout(exit)
      window.clearTimeout(done)
    }
  }, [finish, force])

  if (phase === 'gone') return null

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
