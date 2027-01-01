export type Celebration = 'nye' | 'birthday' | 'none'

const OVERRIDE_VALUES = new Set(['nye', 'birthday', 'none', 'off'])

/** Peter's birthday splash switches on at midnight in Slovakia. */
export const CELEBRATION_TIME_ZONE = 'Europe/Bratislava'
export const BIRTHDAY_DAY = 11
export const BIRTHDAY_START_MS = bratislavaMidnightMs(2027, 1, 11)
export const BIRTHDAY_END_MS = bratislavaMidnightMs(2027, 1, 12)

export const NYE_START_MS = bratislavaMidnightMs(2026, 12, 26)
export const NYE_END_MS = bratislavaMidnightMs(2027, 1, 3)

const CHANGE_MARKS_MS = [NYE_START_MS, NYE_END_MS, BIRTHDAY_START_MS, BIRTHDAY_END_MS]

type ZonedDate = {
  year: number
  month: number
  day: number
  hour: number
  minute: number
  second: number
}

function zonedParts(now: Date, timeZone = CELEBRATION_TIME_ZONE): ZonedDate {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now)

  const read = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value)

  return {
    year: read('year'),
    month: read('month'),
    day: read('day'),
    hour: read('hour'),
    minute: read('minute'),
    second: read('second'),
  }
}

function bratislavaMidnightMs(year: number, month: number, day: number): number {
  const utcGuess = Date.UTC(year, month - 1, day, 0, 0, 0)
  const offset = zonedOffsetMs(new Date(utcGuess))
  const first = utcGuess - offset
  return utcGuess - zonedOffsetMs(new Date(first))
}

function zonedOffsetMs(date: Date): number {
  const parts = zonedParts(date)
  const asUtc = Date.UTC(
    parts.year,
    parts.month - 1,
    parts.day,
    parts.hour,
    parts.minute,
    parts.second,
  )
  return asUtc - date.getTime()
}

export function parseCelebrationOverride(value: string | null | undefined): Celebration | null {
  if (!value || !OVERRIDE_VALUES.has(value)) return null
  return value === 'off' ? 'none' : (value as Celebration)
}

export function celebrationForDate(now = new Date()): Celebration {
  const time = now.getTime()
  if (time >= NYE_START_MS && time < NYE_END_MS) return 'nye'
  if (time >= BIRTHDAY_START_MS && time < BIRTHDAY_END_MS) return 'birthday'
  return 'none'
}

export function resolveCelebration(now = new Date(), override?: string | null): Celebration {
  return parseCelebrationOverride(override) ?? celebrationForDate(now)
}

export function readCelebrationOverride(search = ''): string | null {
  return new URLSearchParams(search.startsWith('?') ? search.slice(1) : search).get('celebrate')
}

export function introSessionKey(celebration: Celebration): string {
  return `portfolio-disney-intro-v5-${celebration}`
}

/** Milliseconds until the next automatic splash change, or null after the last mark. */
export function msUntilNextCelebrationChange(now = new Date()): number | null {
  const next = CHANGE_MARKS_MS.find((mark) => mark > now.getTime())
  return next == null ? null : next - now.getTime()
}
