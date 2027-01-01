/** Splash timeline measured from navigation start, so a slow hydrate does not add a second wait. */
export const INTRO_HOLD_AT_MS = 640
export const INTRO_EXIT_AT_MS = 2360
export const INTRO_DONE_AT_MS = 2720
export const INTRO_EXIT_MIN_MS = 280

export type IntroSchedule = {
  holdIn: number
  exitIn: number
  doneIn: number
}

/** Remaining delays for hold / exit / done. Never restarts a finished splash. */
export function introSchedule(elapsedMs: number): IntroSchedule {
  const elapsed = Number.isFinite(elapsedMs) ? Math.max(0, elapsedMs) : 0
  if (elapsed >= INTRO_DONE_AT_MS) {
    return { holdIn: 0, exitIn: 0, doneIn: 0 }
  }

  const exitIn = Math.max(0, INTRO_EXIT_AT_MS - elapsed)
  const doneIn = Math.max(exitIn + INTRO_EXIT_MIN_MS, INTRO_DONE_AT_MS - elapsed)
  return {
    holdIn: Math.max(0, INTRO_HOLD_AT_MS - elapsed),
    exitIn,
    doneIn,
  }
}
