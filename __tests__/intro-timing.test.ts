import { describe, expect, it } from 'vitest'
import { introBootScript } from '@/lib/intro-boot'
import {
  INTRO_DONE_AT_MS,
  INTRO_EXIT_AT_MS,
  INTRO_HOLD_AT_MS,
  introSchedule,
} from '@/lib/intro-timing'

describe('introSchedule', () => {
  it('keeps the original splash timeline on a fresh navigation', () => {
    expect(introSchedule(0)).toEqual({
      holdIn: INTRO_HOLD_AT_MS,
      exitIn: INTRO_EXIT_AT_MS,
      doneIn: INTRO_DONE_AT_MS,
    })
  })

  it('does not add a second full wait after a slow hydrate', () => {
    const late = introSchedule(2500)
    expect(late.holdIn).toBe(0)
    expect(late.exitIn).toBe(0)
    expect(late.doneIn).toBeGreaterThan(0)
    expect(late.doneIn).toBeLessThan(INTRO_DONE_AT_MS)
  })

  it('dismisses immediately once the splash window has already elapsed', () => {
    expect(introSchedule(INTRO_DONE_AT_MS)).toEqual({ holdIn: 0, exitIn: 0, doneIn: 0 })
    expect(introSchedule(9000)).toEqual({ holdIn: 0, exitIn: 0, doneIn: 0 })
  })
})

describe('introBootScript', () => {
  it('skips the overlay for a stored session and stamps the seasonal splash', () => {
    const script = introBootScript()
    expect(script).toContain('portfolio-disney-intro-v5-nye')
    expect(script).toContain('dataset.introSkip')
    expect(script).toContain('dataset.celebration')
    expect(script).toContain('prefers-reduced-motion')
  })
})
