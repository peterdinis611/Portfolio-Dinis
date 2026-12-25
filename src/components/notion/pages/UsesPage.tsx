'use client'

import * as stylex from '@stylexjs/stylex'
import { usesGroups } from '@/data/uses'
import { type Lang, translations } from '@/i18n/translations'
import { sx } from '@/lib/sx'
import { colors } from '@/styles/tokens.stylex'
import { BlockHeading, BlockText, PageShell, PageTitle } from '../blocks'
import { MotionItem, MotionSection } from '../motion'
import { PageCover } from '../PageCover'
import { PageCtaPanel } from '../PageCtaPanel'

const styles = stylex.create({
  group: {
    marginTop: '2rem',
  },
  card: {
    borderRadius: 6,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: colors.border,
    backgroundColor: 'color-mix(in srgb, var(--card) 30%, transparent)',
    padding: '0.875rem',
  },
  headingFlush: {
    marginTop: 0,
  },
  items: {
    marginTop: '0.75rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  item: {
    borderTopWidth: 1,
    borderTopStyle: 'solid',
    borderTopColor: {
      default: 'rgba(55,53,47,0.06)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.06)',
    },
    paddingTop: '0.75rem',
    ':first-child': {
      borderTopWidth: 0,
      paddingTop: 0,
    },
  },
  name: {
    fontSize: 15,
    fontWeight: 500,
    color: colors.foreground,
  },
  detail: {
    marginTop: '0.125rem',
    fontSize: 13,
    lineHeight: 1.625,
    color: colors.mutedForeground,
  },
  cta: {
    marginTop: '3rem',
  },
})

export function UsesPage({ lang }: { lang: Lang }) {
  const ui = translations[lang].ui

  return (
    <PageShell cover={<PageCover variant="tech" />}>
      <MotionSection>
        <PageTitle icon="🛠️" description={ui.usesIntro}>
          {ui.uses}
        </PageTitle>
      </MotionSection>

      <MotionSection delay={0.06}>
        <BlockText>{ui.usesLead}</BlockText>
      </MotionSection>

      {usesGroups.map((group, index) => (
        <MotionItem
          key={group.id}
          delay={0.1 + index * 0.05}
          className={sx(styles.group).className}
        >
          <section id={`uses-${group.id}`} {...sx(styles.card)}>
            <BlockHeading className={sx(styles.headingFlush).className}>
              {group.title[lang]}
            </BlockHeading>
            <ul {...sx(styles.items)}>
              {group.items.map((item) => (
                <li key={item.name} {...sx(styles.item)}>
                  <p {...sx(styles.name)}>{item.name}</p>
                  <p {...sx(styles.detail)}>{item.detail[lang]}</p>
                </li>
              ))}
            </ul>
          </section>
        </MotionItem>
      ))}

      <MotionSection delay={0.2} className={sx(styles.cta).className}>
        <PageCtaPanel lang={lang} />
      </MotionSection>
    </PageShell>
  )
}
