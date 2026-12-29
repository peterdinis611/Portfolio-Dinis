'use client'

import { useId } from 'react'
import { ProfilePhoto } from '@/components/ui/ProfilePhoto'
import { type Lang, translations } from '@/i18n/translations'
import { BIRTHDAY_DAY, type Celebration } from '@/lib/celebration'
import { cn } from '@/lib/utils'

type DisneySplashProps = {
  lang?: Lang
  /** fullscreen intro vs compact Suspense/route fallback */
  variant?: 'fullscreen' | 'inline'
  /** Seasonal boot atmosphere. Defaults to the plain Disney splash. */
  celebration?: Celebration
  className?: string
  exiting?: boolean
  label?: string
}

const FIREWORKS = [
  { id: 'fw1', x: 16, y: 20, delay: 0.22, scale: 1, tone: 'gold' },
  { id: 'fw2', x: 82, y: 16, delay: 0.48, scale: 0.86, tone: 'ice' },
  { id: 'fw3', x: 10, y: 64, delay: 0.78, scale: 0.72, tone: 'champagne' },
  { id: 'fw4', x: 88, y: 58, delay: 1.04, scale: 1.05, tone: 'gold' },
  { id: 'fw5', x: 48, y: 10, delay: 1.28, scale: 0.68, tone: 'silver' },
  { id: 'fw6', x: 28, y: 38, delay: 1.52, scale: 0.58, tone: 'ice' },
] as const

const MOTES = [
  { id: 'm1', left: 6, delay: 0, dur: 7.4, size: 2, opacity: 0.45 },
  { id: 'm2', left: 14, delay: 0.6, dur: 8.8, size: 3, opacity: 0.6 },
  { id: 'm3', left: 23, delay: 1.2, dur: 9.2, size: 2, opacity: 0.35 },
  { id: 'm4', left: 31, delay: 0.3, dur: 7.8, size: 3, opacity: 0.55 },
  { id: 'm5', left: 42, delay: 1.7, dur: 10.1, size: 2, opacity: 0.4 },
  { id: 'm6', left: 51, delay: 0.9, dur: 8.4, size: 4, opacity: 0.5 },
  { id: 'm7', left: 60, delay: 2.1, dur: 9.6, size: 2, opacity: 0.32 },
  { id: 'm8', left: 69, delay: 0.4, dur: 8.1, size: 3, opacity: 0.58 },
  { id: 'm9', left: 77, delay: 1.5, dur: 10.4, size: 2, opacity: 0.38 },
  { id: 'm10', left: 86, delay: 0.8, dur: 7.6, size: 3, opacity: 0.52 },
  { id: 'm11', left: 93, delay: 2.4, dur: 9.0, size: 2, opacity: 0.42 },
  { id: 'm12', left: 19, delay: 2.8, dur: 8.6, size: 3, opacity: 0.48 },
  { id: 'm13', left: 37, delay: 3.1, dur: 9.8, size: 2, opacity: 0.34 },
  { id: 'm14', left: 55, delay: 3.4, dur: 7.9, size: 3, opacity: 0.56 },
  { id: 'm15', left: 73, delay: 2.6, dur: 10.2, size: 2, opacity: 0.4 },
  { id: 'm16', left: 91, delay: 3.7, dur: 8.3, size: 3, opacity: 0.5 },
] as const

const CONFETTI = [
  { id: 'c1', left: 8, delay: 0.05, dur: 3.4, drift: -18, spin: 220, tone: 'coral', w: 7, h: 11 },
  { id: 'c2', left: 16, delay: 0.28, dur: 3.9, drift: 14, spin: -160, tone: 'cream', w: 5, h: 9 },
  { id: 'c3', left: 24, delay: 0.12, dur: 3.2, drift: -10, spin: 280, tone: 'gold', w: 8, h: 6 },
  { id: 'c4', left: 33, delay: 0.46, dur: 4.1, drift: 20, spin: -240, tone: 'rose', w: 6, h: 12 },
  { id: 'c5', left: 41, delay: 0.18, dur: 3.6, drift: -22, spin: 190, tone: 'ice', w: 5, h: 8 },
  { id: 'c6', left: 52, delay: 0.34, dur: 3.8, drift: 12, spin: -200, tone: 'coral', w: 7, h: 10 },
  { id: 'c7', left: 61, delay: 0.08, dur: 3.3, drift: -16, spin: 260, tone: 'cream', w: 6, h: 7 },
  { id: 'c8', left: 70, delay: 0.52, dur: 4.0, drift: 18, spin: -300, tone: 'gold', w: 8, h: 5 },
  { id: 'c9', left: 78, delay: 0.22, dur: 3.5, drift: -12, spin: 170, tone: 'rose', w: 5, h: 11 },
  { id: 'c10', left: 87, delay: 0.4, dur: 3.7, drift: 16, spin: -180, tone: 'ice', w: 7, h: 9 },
  { id: 'c11', left: 12, delay: 0.7, dur: 4.2, drift: 10, spin: 240, tone: 'gold', w: 4, h: 8 },
  { id: 'c12', left: 47, delay: 0.64, dur: 3.9, drift: -20, spin: -220, tone: 'coral', w: 6, h: 6 },
  { id: 'c13', left: 66, delay: 0.76, dur: 4.3, drift: 14, spin: 210, tone: 'cream', w: 5, h: 10 },
  { id: 'c14', left: 92, delay: 0.58, dur: 3.6, drift: -8, spin: -260, tone: 'rose', w: 7, h: 7 },
] as const

const CANDLES = [
  { id: 'k1', delay: '0s' },
  { id: 'k2', delay: '0.35s' },
  { id: 'k3', delay: '0.7s' },
] as const

function celebrationYear(now = new Date()) {
  return now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear()
}

function FireworkSky({ count }: { count: number }) {
  return (
    <div className="nye-fireworks" aria-hidden>
      {FIREWORKS.slice(0, count).map((burst) => (
        <span
          key={burst.id}
          className={`nye-fw nye-fw--${burst.tone}`}
          style={{
            left: `${burst.x}%`,
            top: `${burst.y}%`,
            ['--fw-delay' as string]: `${burst.delay}s`,
            ['--fw-scale' as string]: String(burst.scale),
          }}
        >
          <span className="nye-fw__trail" />
          <span className="nye-fw__burst" />
        </span>
      ))}
    </div>
  )
}

function GoldMotes({ count }: { count: number }) {
  return (
    <div className="nye-motes" aria-hidden>
      {MOTES.slice(0, count).map((mote) => (
        <span
          key={mote.id}
          className="nye-motes__dot"
          style={{
            left: `${mote.left}%`,
            animationDelay: `${mote.delay}s`,
            animationDuration: `${mote.dur}s`,
            opacity: mote.opacity,
            ['--mote-size' as string]: `${mote.size}px`,
          }}
        />
      ))}
    </div>
  )
}

function BirthdayConfetti({ count }: { count: number }) {
  return (
    <div className="bday-confetti" aria-hidden>
      {CONFETTI.slice(0, count).map((piece) => (
        <span
          key={piece.id}
          className={`bday-confetti__piece bday-confetti__piece--${piece.tone}`}
          style={{
            left: `${piece.left}%`,
            width: piece.w,
            height: piece.h,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.dur}s`,
            ['--bday-drift' as string]: `${piece.drift}px`,
            ['--bday-spin' as string]: `${piece.spin}deg`,
          }}
        />
      ))}
    </div>
  )
}

function BirthdayCandles() {
  return (
    <div className="bday-candles" aria-hidden>
      {CANDLES.map((candle) => (
        <span key={candle.id} className="bday-candle">
          <span className="bday-candle__flame" style={{ animationDelay: candle.delay }} />
          <span className="bday-candle__wick" />
          <span className="bday-candle__stick" />
        </span>
      ))}
    </div>
  )
}

export function DisneySplash({
  lang = 'sk',
  variant = 'fullscreen',
  celebration = 'none',
  className,
  exiting = false,
  label,
}: DisneySplashProps) {
  const ui = translations[lang].ui
  const status = label ?? ui.preloadLoading
  const year = celebrationYear()
  const nyeLine = lang === 'sk' ? 'Šťastný nový rok' : 'Happy New Year'
  const birthdayLine = lang === 'sk' ? 'Všetko najlepšie' : 'Happy birthday'
  const birthdayDate = lang === 'sk' ? `${BIRTHDAY_DAY}. január` : `January ${BIRTHDAY_DAY}`
  const isFull = variant === 'fullscreen'
  const isNye = celebration === 'nye'
  const isBirthday = celebration === 'birthday'
  const arcGradId = `disney-arc-${useId().replace(/:/g, '')}`
  const nyeGradId = `disney-nye-${useId().replace(/:/g, '')}`
  const bdayGradId = `disney-bday-${useId().replace(/:/g, '')}`
  const arcStroke = isBirthday
    ? `url(#${bdayGradId})`
    : isNye
      ? `url(#${nyeGradId})`
      : `url(#${arcGradId})`

  return (
    <div
      className={cn(
        isFull ? 'disney-intro' : 'disney-splash-inline',
        isNye && 'disney-intro--nye',
        isBirthday && 'disney-intro--bday',
        exiting && 'disney-intro--exit',
        className,
      )}
      role="status"
      aria-live="polite"
      aria-label={ui.preloadAria}
    >
      <div className="disney-intro__glow" aria-hidden />
      {isNye ? <div className="disney-intro__nye-glow" aria-hidden /> : null}
      {isBirthday ? <div className="disney-intro__bday-glow" aria-hidden /> : null}
      <div className="disney-intro__stars" aria-hidden />
      {isNye ? <GoldMotes count={isFull ? 16 : 8} /> : null}
      {isNye ? <FireworkSky count={isFull ? 6 : 3} /> : null}
      {isBirthday ? <BirthdayConfetti count={isFull ? 14 : 8} /> : null}

      <div className={cn('disney-intro__stage', !isFull && 'disney-intro__stage--inline')}>
        <svg
          className="disney-intro__arc"
          viewBox="0 0 320 120"
          fill="none"
          role="presentation"
          aria-hidden
        >
          <title>Decorative arc</title>
          <path
            className="disney-intro__arc-path"
            d="M20 95 C 70 18, 250 18, 300 95"
            stroke={arcStroke}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id={arcGradId} x1="20" y1="40" x2="300" y2="40">
              <stop offset="0%" stopColor="#7eb6ff" stopOpacity="0.15" />
              <stop offset="45%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="100%" stopColor="#7eb6ff" stopOpacity="0.15" />
            </linearGradient>
            <linearGradient id={nyeGradId} x1="20" y1="40" x2="300" y2="40">
              <stop offset="0%" stopColor="#9fd0ff" stopOpacity="0.2" />
              <stop offset="38%" stopColor="#fff6e0" stopOpacity="1" />
              <stop offset="68%" stopColor="#ffd27a" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#7eb6ff" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id={bdayGradId} x1="20" y1="40" x2="300" y2="40">
              <stop offset="0%" stopColor="#ffb199" stopOpacity="0.25" />
              <stop offset="42%" stopColor="#fff4e8" stopOpacity="1" />
              <stop offset="70%" stopColor="#ff8d73" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#ffd7a8" stopOpacity="0.25" />
            </linearGradient>
          </defs>
        </svg>

        <div
          className={cn(
            'disney-intro__avatar',
            isNye && 'disney-intro__avatar--nye',
            isBirthday && 'disney-intro__avatar--bday',
          )}
        >
          <ProfilePhoto
            className="disney-intro__avatar-img"
            priority
            sizes={isFull ? '7rem' : '3.75rem'}
          />
          {isNye ? <span className="disney-intro__orbit" aria-hidden /> : null}
          {isBirthday ? <span className="disney-intro__bday-ring" aria-hidden /> : null}
        </div>

        {isBirthday ? <BirthdayCandles /> : null}

        {isFull ? (
          <>
            <h1 className="disney-intro__name">Peter Dinis</h1>
            <p className="disney-intro__role">{ui.preloadRole}</p>
            {isNye ? (
              <>
                <p className="disney-intro__year">{year}</p>
                <p className="disney-intro__nye-line">{nyeLine}</p>
              </>
            ) : null}
            {isBirthday ? (
              <>
                <p className="disney-intro__bday-date">{birthdayDate}</p>
                <p className="disney-intro__bday-line">{birthdayLine}</p>
              </>
            ) : null}
          </>
        ) : isNye ? (
          <p className="disney-intro__nye-line disney-intro__nye-line--inline">
            {nyeLine} {year}
          </p>
        ) : isBirthday ? (
          <p className="disney-intro__bday-line disney-intro__bday-line--inline">
            {birthdayLine} · {birthdayDate}
          </p>
        ) : null}

        <p className="disney-intro__loading">{status}</p>
      </div>
    </div>
  )
}
