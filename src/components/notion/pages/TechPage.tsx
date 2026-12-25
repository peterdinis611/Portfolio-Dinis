'use client'

import * as stylex from '@stylexjs/stylex'
import { TechIconChip } from '@/components/notion/TechIconChip'
import { techCategories } from '@/data/technologies'
import { notionPageBlocks } from '@/i18n/notion-blocks-content'
import { type Lang, translations } from '@/i18n/translations'
import { sx } from '@/lib/sx'
import { colors } from '@/styles/tokens.stylex'
import { BlockHeading, BlockText, PageShell, PageTitle } from '../blocks'
import { MotionItem, MotionSection } from '../motion'
import { BlockQuote, BlockTableOfContents, BlockToggleGroup } from '../notion-blocks'
import { PageCover } from '../PageCover'
import { PageCtaPanel } from '../PageCtaPanel'

const styles = stylex.create({
  principles: {
    marginTop: '1rem',
  },
  categoryItem: {
    marginTop: '2rem',
  },
  category: {
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: colors.border,
    backgroundColor: 'color-mix(in srgb, var(--card) 30%, transparent)',
    padding: '0.75rem',
  },
  headingFlush: {
    marginTop: 0,
  },
  chips: {
    marginTop: '0.75rem',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
  },
  cta: {
    marginTop: '3rem',
  },
})

export function TechPage({ lang }: { lang: Lang }) {
  const t = translations[lang]
  const ui = t.ui
  const blocks = notionPageBlocks[lang].tech
  const titleMap = Object.fromEntries(t.techCategories.map((c) => [c.id, c.title])) as Record<
    string,
    string
  >

  return (
    <PageShell cover={<PageCover variant="tech" />}>
      <MotionSection>
        <PageTitle icon="⚡" description={ui.techIntro}>
          {ui.tech}
        </PageTitle>
      </MotionSection>

      <MotionSection delay={0.06}>
        <BlockTableOfContents
          title={blocks.tocTitle}
          items={techCategories.map((cat) => ({
            id: `tech-${cat.id}`,
            label: titleMap[cat.id],
          }))}
        />
        <BlockQuote>{blocks.quote}</BlockQuote>
      </MotionSection>

      <MotionSection delay={0.1} className={sx(styles.principles).className}>
        <BlockToggleGroup
          items={blocks.principles.map((item) => ({
            title: item.title,
            body: <BlockText>{item.body}</BlockText>,
          }))}
        />
      </MotionSection>

      {techCategories.map((cat, index) => (
        <MotionItem
          key={cat.id}
          delay={0.14 + index * 0.06}
          className={sx(styles.categoryItem).className}
        >
          <section id={`tech-${cat.id}`} {...sx(styles.category)}>
            <BlockHeading className={sx(styles.headingFlush).className}>
              {titleMap[cat.id]}
            </BlockHeading>
            <ul {...sx(styles.chips)}>
              {cat.items.map((item) => (
                <TechIconChip key={item.id} item={item} />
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
