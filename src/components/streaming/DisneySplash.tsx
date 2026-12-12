'use client'

import { ProfilePhoto } from '@/components/ui/ProfilePhoto'
import { type Lang, translations } from '@/i18n/translations'
import { cn } from '@/lib/utils'

type DisneySplashProps = {
  lang?: Lang
  /** fullscreen intro vs compact Suspense/route fallback */
  variant?: 'fullscreen' | 'inline'
  /** Show festive Christmas atmosphere (Dec window / forced). */
  festive?: boolean
  className?: string
  exiting?: boolean
  label?: string
}

const SNOW_FLAKES = [
  { id: 'a1', left: 4, delay: 0, dur: 7.2, opacity: 0.35, size: 2 },
  { id: 'a2', left: 11, delay: 0.4, dur: 8.6, opacity: 0.55, size: 3 },
  { id: 'a3', left: 18, delay: 1.1, dur: 9.4, opacity: 0.3, size: 2 },
  { id: 'a4', left: 26, delay: 0.2, dur: 7.8, opacity: 0.65, size: 4 },
  { id: 'a5', left: 33, delay: 1.6, dur: 10.2, opacity: 0.4, size: 2 },
  { id: 'a6', left: 41, delay: 0.7, dur: 8.1, opacity: 0.5, size: 3 },
  { id: 'a7', left: 48, delay: 2.1, dur: 9.0, opacity: 0.28, size: 2 },
  { id: 'a8', left: 55, delay: 0.9, dur: 11.0, opacity: 0.6, size: 3 },
  { id: 'a9', left: 62, delay: 1.4, dur: 7.5, opacity: 0.45, size: 2 },
  { id: 'b1', left: 69, delay: 0.3, dur: 8.8, opacity: 0.52, size: 4 },
  { id: 'b2', left: 76, delay: 1.8, dur: 9.6, opacity: 0.33, size: 2 },
  { id: 'b3', left: 83, delay: 0.55, dur: 10.4, opacity: 0.58, size: 3 },
  { id: 'b4', left: 90, delay: 2.4, dur: 8.3, opacity: 0.38, size: 2 },
  { id: 'b5', left: 96, delay: 1.0, dur: 9.2, opacity: 0.48, size: 3 },
  { id: 'c1', left: 8, delay: 2.8, dur: 11.5, opacity: 0.32, size: 2 },
  { id: 'c2', left: 22, delay: 3.2, dur: 8.0, opacity: 0.5, size: 3 },
  { id: 'c3', left: 37, delay: 2.6, dur: 9.8, opacity: 0.42, size: 2 },
  { id: 'c4', left: 51, delay: 3.5, dur: 10.8, opacity: 0.56, size: 4 },
  { id: 'c5', left: 66, delay: 2.9, dur: 7.6, opacity: 0.36, size: 2 },
  { id: 'c6', left: 79, delay: 3.8, dur: 9.1, opacity: 0.47, size: 3 },
  { id: 'c7', left: 14, delay: 4.1, dur: 10.0, opacity: 0.3, size: 2 },
  { id: 'c8', left: 44, delay: 4.4, dur: 8.5, opacity: 0.54, size: 3 },
  { id: 'c9', left: 58, delay: 3.1, dur: 11.2, opacity: 0.4, size: 2 },
  { id: 'd1', left: 72, delay: 4.7, dur: 7.9, opacity: 0.49, size: 4 },
  { id: 'd2', left: 86, delay: 3.6, dur: 9.5, opacity: 0.34, size: 2 },
  { id: 'd3', left: 29, delay: 4.9, dur: 10.6, opacity: 0.57, size: 3 },
  { id: 'd4', left: 93, delay: 2.2, dur: 8.7, opacity: 0.41, size: 2 },
  { id: 'd5', left: 2, delay: 5.1, dur: 9.3, opacity: 0.46, size: 3 },
] as const

/** Soft snowflakes — CSS-only, no emoji. */
function SnowField({ count = 28 }: { count?: number }) {
  const flakes = SNOW_FLAKES.slice(0, count)
  return (
    <div className="disney-snow" aria-hidden>
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="disney-snow__flake"
          style={{
            left: `${flake.left}%`,
            animationDelay: `${flake.delay}s`,
            animationDuration: `${flake.dur}s`,
            opacity: flake.opacity,
            ['--flake-size' as string]: `${flake.size}px`,
          }}
        />
      ))}
    </div>
  )
}

export function DisneySplash({
  lang = 'sk',
  variant = 'fullscreen',
  festive = true,
  className,
  exiting = false,
  label,
}: DisneySplashProps) {
  const ui = translations[lang].ui
  const status = label ?? ui.preloadLoading
  const festiveLine = lang === 'sk' ? 'Šťastné a veselé' : 'Season’s greetings'
  const isFull = variant === 'fullscreen'

  return (
    <div
      className={cn(
        isFull ? 'disney-intro' : 'disney-splash-inline',
        festive && 'disney-intro--festive',
        exiting && 'disney-intro--exit',
        className,
      )}
      role="status"
      aria-live="polite"
      aria-label={ui.preloadAria}
    >
      <div className="disney-intro__glow" aria-hidden />
      {festive ? <div className="disney-intro__festive-glow" aria-hidden /> : null}
      <div className="disney-intro__stars" aria-hidden />
      {festive ? <SnowField count={isFull ? 32 : 16} /> : null}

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
            stroke={festive ? 'url(#disneyArcFestive)' : 'url(#disneyArcGrad)'}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="disneyArcGrad" x1="20" y1="40" x2="300" y2="40">
              <stop offset="0%" stopColor="#7eb6ff" stopOpacity="0.15" />
              <stop offset="45%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="100%" stopColor="#7eb6ff" stopOpacity="0.15" />
            </linearGradient>
            <linearGradient id="disneyArcFestive" x1="20" y1="40" x2="300" y2="40">
              <stop offset="0%" stopColor="#ffd28a" stopOpacity="0.2" />
              <stop offset="40%" stopColor="#fff6e8" stopOpacity="1" />
              <stop offset="70%" stopColor="#ffb4a8" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#7eb6ff" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>

        <div className={cn('disney-intro__avatar', festive && 'disney-intro__avatar--festive')}>
          <ProfilePhoto
            className="disney-intro__avatar-img"
            priority
            sizes={isFull ? '7rem' : '3.75rem'}
          />
          {festive ? <span className="disney-intro__wreath" aria-hidden /> : null}
        </div>

        {isFull ? (
          <>
            <h1 className="disney-intro__name">Peter Dinis</h1>
            <p className="disney-intro__role">{ui.preloadRole}</p>
            {festive ? <p className="disney-intro__festive-line">{festiveLine}</p> : null}
          </>
        ) : null}

        <p className="disney-intro__loading">{status}</p>
      </div>
    </div>
  )
}
