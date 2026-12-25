'use client'

import * as stylex from '@stylexjs/stylex'
import { BrandIcon } from '@/components/icons/BrandIcon'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { MailtoLink } from '@/components/ui/MailtoLink'
import { socials } from '@/data/portfolio'
import { type Lang, translations } from '@/i18n/translations'
import { sx } from '@/lib/sx'
import { shared } from '@/styles/shared.stylex'
import { colors } from '@/styles/tokens.stylex'
import { AboutCtaPanel } from './blocks'

const styles = stylex.create({
  actions: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: {
      default: 'stretch',
      '@media (min-width: 640px)': 'flex-end',
    },
    gap: '0.5rem',
  },
  primary: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
    backgroundColor: colors.primary,
    paddingInline: '0.875rem',
    paddingBlock: '0.5rem',
    fontSize: 14,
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
    gap: '0.375rem',
    borderRadius: 4,
    paddingInline: '0.5rem',
    paddingBlock: '0.375rem',
    fontSize: 13,
    fontWeight: 500,
    color: 'var(--link)',
    backgroundColor: {
      default: 'transparent',
      ':hover': 'color-mix(in srgb, var(--link) 10%, transparent)',
    },
    transitionProperty: 'color, background-color, border-color',
    transitionDuration: '150ms',
  },
})

type PageCtaPanelProps = {
  lang: Lang
}

export function PageCtaPanel({ lang }: PageCtaPanelProps) {
  const ui = translations[lang].ui
  const linkedIn = socials.find((s) => s.icon === 'linkedin')

  const title = ui.pageCtaTitle
  const body = ui.pageCtaBody
  const primary = sx(styles.primary)
  const secondary = sx(styles.secondary)

  return (
    <AboutCtaPanel
      title={title}
      body={body}
      action={
        <div {...sx(styles.actions)}>
          <MailtoLink className={primary.className} style={primary.style}>
            {ui.getInTouch}
          </MailtoLink>
          {linkedIn ? (
            <ExternalLink
              href={linkedIn.url}
              className={secondary.className}
              style={secondary.style}
            >
              <BrandIcon slug="linkedin" className={sx(shared.iconXs).className} label="LinkedIn" />
              {ui.pageCtaLinkedIn}
            </ExternalLink>
          ) : null}
        </div>
      }
    />
  )
}
