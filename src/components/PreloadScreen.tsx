'use client'

import { useEffect, useRef, useState } from 'react'
import { DisneySplash } from '@/components/streaming/DisneySplash'
import { type Lang, translations } from '@/i18n/translations'

type PreloadScreenProps = {
  lang?: Lang
  onDone?: () => void
  /** Force-show (skip session gate) — Storybook / tests */
  force?: boolean
}

/** Bump when intro visuals change so returning visitors see the new splash once. */
export const DISNEY_INTRO_SESSION_KEY = 'portfolio-disney-intro-v3-xmas'

function shouldSkipIntro(force: boolean): boolean {
  if (force) return false
  try {
    if (sessionStorage.getItem(DISNEY_INTRO_SESSION_KEY) === '1') return true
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
  const [phase, setPhase] = useState<'boot' | 'enter' | 'hold' | 'exit' | 'gone'>('boot')
  const doneRef = useRef(false)

  useEffect(() => {
    if (shouldSkipIntro(force)) {
      setPhase('gone')
      if (!doneRef.current) {
        doneRef.current = true
        onDone?.()
      }
      return
    }

    setPhase('enter')
    const hold = window.setTimeout(() => setPhase('hold'), 520)
    const exit = window.setTimeout(() => setPhase('exit'), 1480)
    const done = window.setTimeout(() => {
      try {
        sessionStorage.setItem(DISNEY_INTRO_SESSION_KEY, '1')
      } catch {
        /* ignore */
      }
      setPhase('gone')
      if (!doneRef.current) {
        doneRef.current = true
        onDone?.()
      }
    }, 1820)

    return () => {
      window.clearTimeout(hold)
      window.clearTimeout(exit)
      window.clearTimeout(done)
    }
  }, [force, onDone])

  if (phase === 'gone') return null

  if (phase === 'boot') {
    return <div className="disney-intro disney-intro--festive" aria-hidden />
  }

  return (
    <DisneySplash
      lang={lang}
      variant="fullscreen"
      festive
      exiting={phase === 'exit'}
      label={phase === 'exit' ? ui.preloadDone : ui.preloadLoading}
    />
  )
}
