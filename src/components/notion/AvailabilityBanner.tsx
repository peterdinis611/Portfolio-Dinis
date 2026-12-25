'use client'

import * as stylex from '@stylexjs/stylex'
import { availability, availabilityTone } from '@/data/availability'
import type { Lang } from '@/i18n/translations'
import { translations } from '@/i18n/translations'
import { pageHref } from '@/lib/portfolio-route'
import { sx } from '@/lib/sx'
import { colors } from '@/styles/tokens.stylex'
import { NotionLink } from './NotionLink'

const styles = stylex.create({
  banner: {
    marginBlock: '1rem',
    display: 'flex',
    flexDirection: {
      default: 'column',
      '@media (min-width: 640px)': 'row',
    },
    gap: '0.75rem',
    borderRadius: 10,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: {
      default: 'rgba(55,53,47,0.09)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.1)',
    },
    backgroundColor: 'color-mix(in srgb, var(--editor-surface) 92%, var(--primary))',
    paddingInline: '1rem',
    paddingBlock: '0.875rem',
    alignItems: {
      default: null,
      '@media (min-width: 640px)': 'center',
    },
    justifyContent: {
      default: null,
      '@media (min-width: 640px)': 'space-between',
    },
  },
  copy: {
    minWidth: 0,
  },
  meta: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '0.5rem',
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: '0.06em',
    color: colors.mutedForeground,
    textTransform: 'uppercase',
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.375rem',
    borderRadius: 4,
    paddingInline: '0.375rem',
    paddingBlock: '0.125rem',
    fontSize: 12,
    fontWeight: 500,
  },
  badgeOpen: {
    backgroundColor: {
      default: 'rgba(15,123,108,0.12)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(15,123,108,0.2)',
    },
    color: {
      default: '#0f7b6c',
      [stylex.when.ancestor('[class~="dark"]')]: '#4dab9a',
    },
  },
  badgeSelective: {
    backgroundColor: {
      default: 'rgba(233,168,0,0.14)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(233,168,0,0.2)',
    },
    color: {
      default: '#9a6700',
      [stylex.when.ancestor('[class~="dark"]')]: '#ffdc49',
    },
  },
  badgeBusy: {
    backgroundColor: {
      default: 'rgba(224,62,62,0.12)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(224,62,62,0.2)',
    },
    color: {
      default: '#e03e3e',
      [stylex.when.ancestor('[class~="dark"]')]: '#ff7369',
    },
  },
  dot: {
    height: '0.375rem',
    width: '0.375rem',
    borderRadius: 9999,
  },
  dotOpen: { backgroundColor: '#0f7b6c' },
  dotSelective: { backgroundColor: '#9a6700' },
  dotBusy: { backgroundColor: '#e03e3e' },
  headline: {
    marginTop: '0.375rem',
    fontSize: 15,
    fontWeight: 600,
    letterSpacing: '-0.01em',
    color: colors.foreground,
  },
  workMode: {
    marginTop: '0.125rem',
    fontSize: 13,
    color: colors.mutedForeground,
  },
  detail: {
    marginTop: '0.5rem',
    maxWidth: '36rem',
    fontSize: 13,
    lineHeight: 1.625,
    color: colors.mutedForeground,
  },
  actions: {
    display: 'flex',
    flexShrink: 0,
    flexDirection: 'column',
    gap: '0.5rem',
    alignItems: {
      default: null,
      '@media (min-width: 640px)': 'flex-end',
    },
  },
  primary: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
    backgroundColor: colors.primary,
    paddingInline: '0.875rem',
    paddingBlock: '0.5rem',
    fontSize: 13,
    fontWeight: 500,
    color: colors.primaryForeground,
    opacity: {
      default: 1,
      ':hover': 0.9,
    },
    transitionProperty: 'opacity',
    transitionDuration: '150ms',
  },
  secondary: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    paddingInline: '0.25rem',
    fontSize: 12,
    fontWeight: 500,
    color: {
      default: colors.mutedForeground,
      ':hover': colors.foreground,
    },
    transitionProperty: 'color, background-color, border-color',
    transitionDuration: '150ms',
  },
})

const badgeByStatus = {
  open: styles.badgeOpen,
  selective: styles.badgeSelective,
  busy: styles.badgeBusy,
} as const

const dotByStatus = {
  open: styles.dotOpen,
  selective: styles.dotSelective,
  busy: styles.dotBusy,
} as const

export function AvailabilityBanner({ lang }: { lang: Lang }) {
  const ui = translations[lang].ui
  const tone = availabilityTone[availability.status]
  const primary = sx(styles.primary)
  const secondary = sx(styles.secondary)

  return (
    <aside {...sx(styles.banner)} aria-label={ui.availabilityNow}>
      <div {...sx(styles.copy)}>
        <div {...sx(styles.meta)}>
          <span {...sx(styles.eyebrow)}>{ui.availabilityNow}</span>
          <span {...sx(styles.badge, badgeByStatus[availability.status])}>
            <span {...sx(styles.dot, dotByStatus[availability.status])} aria-hidden />
            {tone.label[lang]}
          </span>
        </div>
        <p {...sx(styles.headline)}>{availability.headline[lang]}</p>
        <p {...sx(styles.workMode)}>{availability.workMode[lang]}</p>
        <p {...sx(styles.detail)}>{availability.detail[lang]}</p>
      </div>
      <div {...sx(styles.actions)}>
        <NotionLink
          href={pageHref(lang, 'contact')}
          className={primary.className}
          style={primary.style}
        >
          {ui.getInTouch}
        </NotionLink>
        <NotionLink
          href={pageHref(lang, 'now')}
          className={secondary.className}
          style={secondary.style}
        >
          {ui.nowReadMore} →
        </NotionLink>
      </div>
    </aside>
  )
}
