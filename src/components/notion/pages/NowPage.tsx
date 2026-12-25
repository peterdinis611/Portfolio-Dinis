'use client'

import * as stylex from '@stylexjs/stylex'
import { availabilityTone } from '@/data/availability'
import { formatNowUpdated, nowSnapshot } from '@/data/now'
import { type Lang, translations } from '@/i18n/translations'
import { pageHref } from '@/lib/portfolio-route'
import { sx } from '@/lib/sx'
import { colors } from '@/styles/tokens.stylex'
import { BlockHeading, BlockText, PageShell, PageTitle } from '../blocks'
import { MotionSection } from '../motion'
import { NotionLink } from '../NotionLink'
import { BlockCalloutRich } from '../notion-blocks'
import { PageCover } from '../PageCover'

const styles = stylex.create({
  list: {
    marginTop: '0.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  listItem: {
    display: 'flex',
    gap: '0.625rem',
    fontSize: 15,
    lineHeight: 1.625,
    color: colors.foreground,
  },
  bullet: {
    marginTop: '0.5rem',
    height: '0.375rem',
    width: '0.375rem',
    flexShrink: 0,
    borderRadius: 9999,
    backgroundColor: colors.primary,
  },
  updated: {
    marginTop: '0.5rem',
    fontSize: 13,
    color: colors.mutedForeground,
  },
  availabilitySection: {
    marginTop: '1.25rem',
  },
  availability: {
    display: 'flex',
    flexDirection: 'column',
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
    '@media (min-width: 640px)': {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
  },
  availabilityCopy: {
    minWidth: 0,
  },
  availabilityHead: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '0.5rem',
  },
  availabilityLabel: {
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
  dotOpen: {
    backgroundColor: '#0f7b6c',
  },
  dotSelective: {
    backgroundColor: '#9a6700',
  },
  dotBusy: {
    backgroundColor: '#e03e3e',
  },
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
  cta: {
    display: 'inline-flex',
    flexShrink: 0,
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
  block: {
    marginTop: '2rem',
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

function SnapshotList({ items }: { items: string[] }) {
  return (
    <ul {...sx(styles.list)}>
      {items.map((item) => (
        <li key={item} {...sx(styles.listItem)}>
          <span {...sx(styles.bullet)} aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function NowPage({ lang }: { lang: Lang }) {
  const ui = translations[lang].ui
  const status = nowSnapshot.availability.status
  const tone = availabilityTone[status]
  const updated = formatNowUpdated(lang, nowSnapshot.updated)

  return (
    <PageShell cover={<PageCover variant="about" />}>
      <MotionSection>
        <PageTitle icon="📡" description={ui.nowIntro}>
          {ui.now}
        </PageTitle>
        <p {...sx(styles.updated)}>{ui.nowUpdated.replace('{date}', updated)}</p>
      </MotionSection>

      <MotionSection delay={0.05} className={sx(styles.availabilitySection).className}>
        <aside {...sx(styles.availability)} aria-label={ui.nowAvailability}>
          <div {...sx(styles.availabilityCopy)}>
            <div {...sx(styles.availabilityHead)}>
              <span {...sx(styles.availabilityLabel)}>{ui.nowAvailability}</span>
              <span {...sx(styles.badge, badgeByStatus[status])}>
                <span {...sx(styles.dot, dotByStatus[status])} aria-hidden />
                {tone.label[lang]}
              </span>
            </div>
            <p {...sx(styles.headline)}>{nowSnapshot.availability.headline[lang]}</p>
            <p {...sx(styles.workMode)}>{nowSnapshot.availability.workMode[lang]}</p>
            <p {...sx(styles.detail)}>{nowSnapshot.availability.detail[lang]}</p>
          </div>
          <NotionLink href={pageHref(lang, 'contact')} {...sx(styles.cta)}>
            {ui.getInTouch}
          </NotionLink>
        </aside>
      </MotionSection>

      <MotionSection delay={0.1} className={sx(styles.block).className}>
        <BlockHeading>{ui.nowFocusing}</BlockHeading>
        <SnapshotList items={nowSnapshot.focusing.map((item) => item[lang])} />
      </MotionSection>

      <MotionSection delay={0.14} className={sx(styles.block).className}>
        <BlockHeading>{ui.nowTeaching}</BlockHeading>
        <SnapshotList items={nowSnapshot.teaching.map((item) => item[lang])} />
      </MotionSection>

      <MotionSection delay={0.18} className={sx(styles.block).className}>
        <BlockHeading>{ui.nowLooking}</BlockHeading>
        <SnapshotList items={nowSnapshot.lookingFor.map((item) => item[lang])} />
      </MotionSection>

      <MotionSection delay={0.22} className={sx(styles.block).className}>
        <BlockHeading>{ui.nowNotLooking}</BlockHeading>
        <BlockCalloutRich variant="warning">
          <BlockText>{nowSnapshot.notLookingFor.map((item) => item[lang]).join(' · ')}</BlockText>
        </BlockCalloutRich>
      </MotionSection>
    </PageShell>
  )
}
