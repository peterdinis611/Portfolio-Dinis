'use client'

import * as stylex from '@stylexjs/stylex'
import { ChevronRight } from '@/components/icons/pulso'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { notionPageBlocks } from '@/i18n/notion-blocks-content'
import { type Lang, translations } from '@/i18n/translations'
import { sx } from '@/lib/sx'
import { shared } from '@/styles/shared.stylex'
import { colors } from '@/styles/tokens.stylex'
import {
  BlockBullets,
  BlockDivider,
  BlockHeading,
  BlockText,
  PageShell,
  PageTitle,
  SectionAnchorNav,
  TagList,
} from '../blocks'
import { MotionSection } from '../motion'
import { BlockQuote, BlockToggleGroup } from '../notion-blocks'
import { PageCover } from '../PageCover'
import { PageCtaPanel } from '../PageCtaPanel'

const styles = stylex.create({
  list: {
    marginTop: '0.25rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
  },
  step: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.75rem',
    borderRadius: 6,
    paddingInline: '0.25rem',
    paddingBlock: '0.625rem',
    backgroundColor: {
      default: 'transparent',
      ':hover': {
        default: 'rgba(55,53,47,0.04)',
        [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.04)',
      },
    },
    transitionProperty: 'background-color',
    transitionDuration: '150ms',
  },
  stepIndex: {
    marginTop: '0.125rem',
    display: 'flex',
    height: '1.5rem',
    width: '1.5rem',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 14,
    fontWeight: 500,
    color: colors.mutedForeground,
  },
  stepBody: {
    minWidth: 0,
    paddingTop: 1,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: 500,
    lineHeight: 1.45,
    color: colors.foreground,
  },
  stepText: {
    marginTop: '0.25rem',
    fontSize: 14,
    lineHeight: 1.625,
    color: colors.mutedForeground,
  },
  trigger: {
    display: 'flex',
    width: '100%',
    alignItems: 'flex-start',
    gap: '0.375rem',
    borderRadius: 6,
    paddingInline: '0.25rem',
    paddingBlock: '0.5rem',
    textAlign: 'left',
    backgroundColor: {
      default: 'transparent',
      ':hover': {
        default: 'rgba(55,53,47,0.06)',
        [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.055)',
      },
    },
    transitionProperty: 'background-color',
    transitionDuration: '150ms',
  },
  chevronWrap: {
    marginTop: '0.125rem',
    display: 'flex',
    height: '1.5rem',
    width: '1.5rem',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 3,
    color: colors.mutedForeground,
  },
  chevron: {
    transitionProperty: 'transform',
    transitionDuration: '150ms',
    transform: {
      default: 'none',
      [stylex.when.ancestor('[data-state="open"]')]: 'rotate(90deg)',
    },
  },
  triggerCopy: {
    minWidth: 0,
    flex: 1,
    paddingBlock: 1,
  },
  jobRole: {
    display: 'block',
    fontSize: 16,
    fontWeight: 500,
    lineHeight: 1.4,
    color: colors.foreground,
  },
  jobMeta: {
    marginTop: '0.25rem',
    display: 'block',
    fontSize: 13,
    lineHeight: 1.375,
    color: colors.mutedForeground,
  },
  content: {
    paddingBottom: '0.75rem',
    paddingLeft: '2rem',
    paddingTop: '0.25rem',
  },
  summary: {
    marginBottom: '0.75rem',
    fontSize: 15,
    color: 'color-mix(in srgb, var(--foreground) 90%, transparent)',
  },
  tags: {
    marginTop: '0.875rem',
  },
  projects: {
    marginTop: '0.75rem',
    fontSize: 14,
    lineHeight: 1.625,
    color: colors.mutedForeground,
  },
  projectsLabel: {
    fontWeight: 500,
    color: colors.foreground,
  },
  quote: {
    marginTop: '0.5rem',
  },
  toc: {
    marginTop: '2rem',
  },
  highlights: {
    marginTop: '2rem',
  },
  highlightBody: {
    fontSize: 15,
    color: colors.mutedForeground,
  },
  section: {
    marginTop: '3rem',
    scrollMarginTop: '6rem',
  },
  headingFlush: {
    marginTop: 0,
  },
  cta: {
    marginTop: '3rem',
  },
})

type ExperienceJob = (typeof translations)[Lang]['experience'][number]

function ProcessStepList({ items }: { items: readonly string[] }) {
  return (
    <ol {...sx(styles.list)}>
      {items.map((item, index) => {
        const [title, ...rest] = item.split(' — ')
        const body = rest.join(' — ')

        return (
          <li key={item} {...sx(styles.step, 'notion-block')}>
            <span {...sx(styles.stepIndex)}>{index + 1}.</span>
            <div {...sx(styles.stepBody)}>
              <p {...sx(styles.stepTitle)}>{title}</p>
              {body ? <p {...sx(styles.stepText)}>{body}</p> : null}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

function ExperienceToggleList({
  jobs,
  expProjectsLabel,
  defaultOpenFirst,
}: {
  jobs: ExperienceJob[]
  expProjectsLabel: string
  defaultOpenFirst: boolean
}) {
  return (
    <div {...sx(styles.list)}>
      {jobs.map((job, index) => (
        <Collapsible
          key={job.id}
          defaultOpen={defaultOpenFirst && index === 0}
          className="notion-block"
        >
          <CollapsibleTrigger {...sx(styles.trigger, stylex.defaultMarker())}>
            <span {...sx(styles.chevronWrap)}>
              <ChevronRight {...sx(shared.iconXs, styles.chevron)} />
            </span>
            <span {...sx(styles.triggerCopy)}>
              <span {...sx(styles.jobRole)}>{job.role}</span>
              <span {...sx(styles.jobMeta)}>
                {job.company} · {job.period}
              </span>
            </span>
          </CollapsibleTrigger>
          <CollapsibleContent {...sx(styles.content)}>
            {'summary' in job && job.summary ? (
              <BlockText className={sx(styles.summary).className}>{job.summary}</BlockText>
            ) : null}
            <BlockBullets items={job.highlights} />
            {'tech' in job && job.tech ? (
              <div {...sx(styles.tags)}>
                <TagList tags={job.tech.split(' · ').map((tag) => tag.trim())} />
              </div>
            ) : null}
            {'projects' in job && job.projects ? (
              <p {...sx(styles.projects)}>
                <span {...sx(styles.projectsLabel)}>{expProjectsLabel}:</span> {job.projects}
              </p>
            ) : null}
          </CollapsibleContent>
        </Collapsible>
      ))}
    </div>
  )
}

export function ExperiencePage({ lang }: { lang: Lang }) {
  const t = translations[lang]
  const ui = t.ui
  const blocks = notionPageBlocks[lang].experience
  const production = t.experience.filter((job) => job.tier === 'production')
  const early = t.experience.filter((job) => job.tier === 'early')

  const tocItems = [
    { id: 'exp-process', label: blocks.processTitle },
    { id: 'exp-production', label: ui.expProduction },
    ...(early.length > 0 ? [{ id: 'exp-early', label: ui.expEarly }] : []),
  ]

  return (
    <PageShell cover={<PageCover variant="experience" />}>
      <MotionSection>
        <PageTitle icon="💼" description={ui.expIntro}>
          {ui.experience}
        </PageTitle>
      </MotionSection>

      <MotionSection delay={0.04} className={sx(styles.quote).className}>
        <BlockQuote>{blocks.quote}</BlockQuote>
      </MotionSection>

      <MotionSection delay={0.06} className={sx(styles.toc).className}>
        <SectionAnchorNav label={blocks.tocTitle} items={tocItems} />
      </MotionSection>

      <MotionSection delay={0.08} className={sx(styles.highlights).className}>
        <BlockToggleGroup
          items={blocks.highlightsToggle.map((item) => ({
            title: item.title,
            body: <BlockText className={sx(styles.highlightBody).className}>{item.body}</BlockText>,
          }))}
        />
      </MotionSection>

      <MotionSection delay={0.1} className={sx(styles.section).className} id="exp-process">
        <BlockHeading className={sx(styles.headingFlush).className}>
          {blocks.processTitle}
        </BlockHeading>
        <ProcessStepList items={blocks.processSteps} />
      </MotionSection>

      <MotionSection delay={0.14} className={sx(styles.section).className} id="exp-production">
        <BlockHeading className={sx(styles.headingFlush).className}>
          {ui.expProduction}
        </BlockHeading>
        <ExperienceToggleList
          jobs={production}
          expProjectsLabel={ui.expProjects}
          defaultOpenFirst
        />
      </MotionSection>

      {early.length > 0 ? (
        <MotionSection delay={0.18} className={sx(styles.section).className} id="exp-early">
          <BlockDivider />
          <BlockHeading>{ui.expEarly}</BlockHeading>
          <ExperienceToggleList
            jobs={early}
            expProjectsLabel={ui.expProjects}
            defaultOpenFirst={false}
          />
        </MotionSection>
      ) : null}

      <MotionSection delay={0.22} className={sx(styles.cta).className}>
        <PageCtaPanel lang={lang} />
      </MotionSection>
    </PageShell>
  )
}
