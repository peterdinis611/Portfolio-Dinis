import { describe, expect, it } from 'vitest'
import {
  BIRTHDAY_END_MS,
  BIRTHDAY_START_MS,
  celebrationForDate,
  introSessionKey,
  msUntilNextCelebrationChange,
  parseCelebrationOverride,
  readCelebrationOverride,
  resolveCelebration,
} from '@/lib/celebration'

describe('celebration windows', () => {
  it('keeps the New Year splash from 26 December through 2 January in Bratislava', () => {
    expect(celebrationForDate(new Date('2026-12-25T22:59:59Z'))).toBe('none')
    expect(celebrationForDate(new Date('2026-12-25T23:00:00Z'))).toBe('nye')
    expect(celebrationForDate(new Date('2026-12-29T12:00:00Z'))).toBe('nye')
    expect(celebrationForDate(new Date('2027-01-02T22:59:59Z'))).toBe('nye')
    expect(celebrationForDate(new Date('2027-01-02T23:00:00Z'))).toBe('none')
  })

  it('switches to the birthday splash at 11 January 2027 00:00 Bratislava', () => {
    expect(BIRTHDAY_START_MS).toBe(Date.parse('2027-01-10T23:00:00Z'))
    expect(celebrationForDate(new Date(BIRTHDAY_START_MS - 1))).toBe('none')
    expect(celebrationForDate(new Date(BIRTHDAY_START_MS))).toBe('birthday')
    expect(celebrationForDate(new Date('2027-01-11T12:00:00Z'))).toBe('birthday')
    expect(celebrationForDate(new Date(BIRTHDAY_END_MS - 1))).toBe('birthday')
    expect(celebrationForDate(new Date(BIRTHDAY_END_MS))).toBe('none')
    expect(celebrationForDate(new Date('2027-01-10T12:00:00Z'))).toBe('none')
  })

  it('reports the wait until the birthday midnight switch', () => {
    const justBefore = new Date(BIRTHDAY_START_MS - 1500)
    expect(msUntilNextCelebrationChange(justBefore)).toBe(1500)
    expect(msUntilNextCelebrationChange(new Date(BIRTHDAY_END_MS))).toBeNull()
  })

  it('lets a preview query override the calendar', () => {
    expect(resolveCelebration(new Date('2026-12-29T12:00:00Z'), 'birthday')).toBe('birthday')
    expect(resolveCelebration(new Date(BIRTHDAY_START_MS), 'nye')).toBe('nye')
    expect(resolveCelebration(new Date(BIRTHDAY_START_MS), 'off')).toBe('none')
    expect(parseCelebrationOverride('party')).toBeNull()
    expect(readCelebrationOverride('?celebrate=birthday&x=1')).toBe('birthday')
    expect(introSessionKey('birthday')).toBe('portfolio-disney-intro-v5-birthday')
  })
})
