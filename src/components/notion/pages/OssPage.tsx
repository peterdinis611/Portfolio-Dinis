'use client'

import * as stylex from '@stylexjs/stylex'
import { ArrowUpRight } from '@/components/icons/pulso'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { ossCommunity, ossRepos, ossTalks } from '@/data/oss'
import { type Lang, translations } from '@/i18n/translations'
import { pageHref } from '@/lib/portfolio-route'
import { sx } from '@/lib/sx'
import { shared } from '@/styles/shared.stylex'
import { colors } from '@/styles/tokens.stylex'
import { BlockHeading, BlockText, PageShell, PageTitle } from '../blocks'
import { MotionSection } from '../motion'
import { NotionLink } from '../NotionLink'
import { BlockCalloutRich } from '../notion-blocks'
import { PageCover } from '../PageCover'
import { PageCtaPanel } from '../PageCtaPanel'

const styles = stylex.create({
  community: {
    marginTop: '1.5rem',
  },
  communityList: {
    marginTop: '0.25rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.375rem',
  },
  communityItem: {
    fontSize: 14,
    lineHeight: 1.625,
    color: 'color-mix(in srgb, var(--foreground) 90%, transparent)',
  },
  repos: {
    marginTop: '2.5rem',
  },
  repoList: {
    marginTop: '1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  repoLink: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: '0.75rem',
    borderRadius: 6,
    paddingInline: '0.5rem',
    paddingBlock: '0.625rem',
    backgroundColor: {
      default: 'transparent',
      ':hover': {
        default: 'rgba(55,53,47,0.06)',
        [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.06)',
      },
    },
    transitionProperty: 'background-color',
    transitionDuration: '150ms',
  },
  repoCopy: {
    minWidth: 0,
  },
  repoTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.375rem',
    fontSize: 15,
    fontWeight: 500,
    color: colors.foreground,
  },
  repoIcon: {
    color: colors.mutedForeground,
    opacity: {
      default: 0,
      [stylex.when.ancestor(':hover')]: 1,
    },
    transitionProperty: 'opacity',
    transitionDuration: '150ms',
  },
  repoBlurb: {
    marginTop: '0.125rem',
    display: 'block',
    fontSize: 13,
    color: colors.mutedForeground,
  },
  talks: {
    marginTop: '2.5rem',
  },
  talkList: {
    marginTop: '0.75rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  talk: {
    borderRadius: 6,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: {
      default: 'rgba(55,53,47,0.09)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.1)',
    },
    paddingInline: '0.875rem',
    paddingBlock: '0.75rem',
  },
  talkTitle: {
    fontSize: 15,
    fontWeight: 500,
    color: colors.foreground,
  },
  talkBlurb: {
    marginTop: '0.25rem',
    fontSize: 14,
    lineHeight: 1.625,
    color: colors.mutedForeground,
  },
  talkLink: {
    marginTop: '0.5rem',
    display: 'inline-flex',
    fontSize: 13,
    fontWeight: 500,
    color: colors.primary,
    textDecorationLine: {
      default: 'none',
      ':hover': 'underline',
    },
  },
  cta: {
    marginTop: '3rem',
  },
})

export function OssPage({ lang }: { lang: Lang }) {
  const ui = translations[lang].ui

  return (
    <PageShell cover={<PageCover variant="projects" />}>
      <MotionSection>
        <PageTitle icon="🌿" description={ui.ossIntro}>
          {ui.oss}
        </PageTitle>
      </MotionSection>

      <MotionSection delay={0.06} className={sx(styles.community).className}>
        <BlockCalloutRich variant="idea" title={ui.ossCommunity}>
          <ul {...sx(styles.communityList)}>
            {ossCommunity.map((item) => (
              <li key={item.sk} {...sx(styles.communityItem)}>
                {item[lang]}
              </li>
            ))}
          </ul>
        </BlockCalloutRich>
      </MotionSection>

      <MotionSection delay={0.1} className={sx(styles.repos).className}>
        <BlockHeading>{ui.ossRepos}</BlockHeading>
        <BlockText>{ui.ossReposLead}</BlockText>
        <ul {...sx(styles.repoList)}>
          {ossRepos.map((repo) => (
            <li key={repo.id}>
              <ExternalLink href={repo.href} {...sx(styles.repoLink, stylex.defaultMarker())}>
                <span {...sx(styles.repoCopy)}>
                  <span {...sx(styles.repoTitle)}>
                    {repo.title}
                    <ArrowUpRight {...sx(shared.iconXs, styles.repoIcon)} aria-hidden />
                  </span>
                  <span {...sx(styles.repoBlurb)}>{repo.blurb[lang]}</span>
                </span>
              </ExternalLink>
            </li>
          ))}
        </ul>
      </MotionSection>

      <MotionSection delay={0.14} className={sx(styles.talks).className}>
        <BlockHeading>{ui.ossTalks}</BlockHeading>
        <ul {...sx(styles.talkList)}>
          {ossTalks.map((talk) => (
            <li key={talk.id} {...sx(styles.talk)}>
              <p {...sx(styles.talkTitle)}>{talk.title}</p>
              <p {...sx(styles.talkBlurb)}>{talk.blurb[lang]}</p>
              {talk.toContact ? (
                <NotionLink href={pageHref(lang, 'contact')} {...sx(styles.talkLink)}>
                  {ui.getInTouch}
                </NotionLink>
              ) : talk.href ? (
                <ExternalLink href={talk.href} {...sx(styles.talkLink)}>
                  {talk.title}
                </ExternalLink>
              ) : null}
            </li>
          ))}
        </ul>
      </MotionSection>

      <MotionSection delay={0.2} className={sx(styles.cta).className}>
        <PageCtaPanel lang={lang} />
      </MotionSection>
    </PageShell>
  )
}
