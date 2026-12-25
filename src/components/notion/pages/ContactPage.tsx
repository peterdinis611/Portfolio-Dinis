'use client'

import * as stylex from '@stylexjs/stylex'
import type { ReactNode } from 'react'
import { BrandIcon } from '@/components/icons/BrandIcon'
import { Button } from '@/components/ui/button'
import { EmailDisplay } from '@/components/ui/EmailDisplay'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { MailtoLink } from '@/components/ui/MailtoLink'
import { ProfilePhoto } from '@/components/ui/ProfilePhoto'
import { profile, socials } from '@/data/portfolio'
import { notionPageBlocks } from '@/i18n/notion-blocks-content'
import { type Lang, translations } from '@/i18n/translations'
import { pageHref } from '@/lib/portfolio-route'
import { sx } from '@/lib/sx'
import { shared } from '@/styles/shared.stylex'
import { colors } from '@/styles/tokens.stylex'
import {
  BlockCallout,
  BlockDivider,
  BlockHeading,
  BlockText,
  PageShell,
  PageTitle,
  PropertyRow,
  PropertyTable,
} from '../blocks'
import { MotionSection } from '../motion'
import { getNotionPages } from '../nav'
import {
  BlockBookmark,
  BlockCalloutRich,
  BlockColumns,
  BlockPageLink,
  BlockTodoList,
  BlockToggleGroup,
} from '../notion-blocks'
import { PageCover } from '../PageCover'

const styles = stylex.create({
  value: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  link: {
    color: {
      default: colors.primary,
      ':hover': colors.primary,
    },
    textDecorationLine: {
      default: 'none',
      ':hover': 'underline',
    },
  },
  photoCol: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'center',
    gap: '0.75rem',
  },
  photo: {
    height: '3.5rem',
    width: '3.5rem',
    overflow: 'hidden',
    borderRadius: 9999,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: colors.border,
  },
  ctaBtn: {
    height: '2rem',
    paddingInline: '1rem',
  },
  section: {
    marginTop: '1.5rem',
  },
  socialRow: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '0.75rem',
  },
  socialList: {
    display: 'flex',
    gap: '0.5rem',
  },
  socialLink: {
    display: 'inline-flex',
    height: '2rem',
    width: '2rem',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 2,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: {
      default: colors.border,
      ':hover': 'color-mix(in srgb, var(--primary) 50%, transparent)',
    },
    backgroundColor: colors.card,
    color: {
      default: 'inherit',
      ':hover': colors.primary,
    },
    transitionProperty: 'color, border-color',
    transitionDuration: '150ms',
  },
  pagesLead: {
    marginBottom: '0.5rem',
    fontWeight: 600,
    color: colors.foreground,
  },
})

function ContactValue({
  label,
  value,
  href,
  mailto,
}: {
  label: string
  value?: ReactNode
  href?: string
  mailto?: boolean
}) {
  const inner = <span {...sx(styles.value)}>{value}</span>
  if (mailto) {
    return (
      <MailtoLink {...sx(styles.link)} aria-label={label}>
        {inner}
      </MailtoLink>
    )
  }
  if (href) {
    return (
      <a {...sx(styles.link)} href={href}>
        {inner}
      </a>
    )
  }
  return inner
}

export function ContactPage({ lang }: { lang: Lang }) {
  const t = translations[lang]
  const ui = t.ui
  const blocks = notionPageBlocks[lang].contact
  const navPages = getNotionPages(lang).filter((page) => page.id !== 'contact')

  return (
    <PageShell cover={<PageCover variant="contact" />}>
      <MotionSection>
        <PageTitle icon="✉️" description={ui.contactLead}>
          {ui.contact}
        </PageTitle>
      </MotionSection>

      <MotionSection delay={0.06}>
        <BlockColumns cols={2}>
          <div>
            <BlockText>{ui.contactText}</BlockText>
          </div>
          <div {...sx(styles.photoCol)}>
            <ProfilePhoto className={sx(styles.photo).className} />
            <MailtoLink>
              <Button className={sx(styles.ctaBtn).className}>{ui.getInTouch}</Button>
            </MailtoLink>
          </div>
        </BlockColumns>
      </MotionSection>

      <MotionSection delay={0.1} className={sx(styles.section).className}>
        <PropertyTable>
          <PropertyRow label={ui.emailLabel}>
            <ContactValue label={ui.emailLabel} value={<EmailDisplay />} mailto />
          </PropertyRow>
          <PropertyRow label={ui.phoneLabel}>
            <ContactValue
              label={ui.phoneLabel}
              value={profile.phone}
              href={`tel:${profile.phoneHref}`}
            />
          </PropertyRow>
          <PropertyRow label={ui.locationLabel}>
            <ContactValue label={ui.locationLabel} value={ui.contactLocation} />
          </PropertyRow>
        </PropertyTable>
      </MotionSection>

      <MotionSection delay={0.14} className={sx(styles.section).className}>
        <BlockHeading>{blocks.faqTitle}</BlockHeading>
        <BlockToggleGroup
          items={blocks.faq.map((item) => ({
            title: item.title,
            body: <BlockText>{item.body}</BlockText>,
          }))}
        />
      </MotionSection>

      <MotionSection delay={0.18} className={sx(styles.section).className}>
        {blocks.bookmarks.map((bookmark) => (
          <BlockBookmark key={bookmark.href} {...bookmark} />
        ))}
      </MotionSection>

      <MotionSection delay={0.22} className={sx(styles.section).className}>
        <BlockCalloutRich title={blocks.nextStepsTitle} variant="info">
          <BlockTodoList items={blocks.nextSteps} />
        </BlockCalloutRich>
        <BlockCallout variant="idea">{t.profile.tagline}</BlockCallout>
      </MotionSection>

      <MotionSection delay={0.26} className={sx(styles.section).className}>
        <BlockDivider />
        <BlockHeading>{ui.followMe}</BlockHeading>
        <div {...sx(styles.socialRow)}>
          <ul {...sx(styles.socialList)}>
            {socials.map((s) => (
              <li key={s.name}>
                <ExternalLink
                  href={s.url}
                  aria-label={s.name}
                  title={s.name}
                  {...sx(styles.socialLink)}
                >
                  <BrandIcon slug={s.icon} className={sx(shared.iconSm).className} label={s.name} />
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
      </MotionSection>

      <MotionSection delay={0.3} className={sx(styles.section).className}>
        <BlockText className={sx(styles.pagesLead).className}>{ui.notionPages}</BlockText>
        {navPages.map((page) => (
          <BlockPageLink
            key={page.id}
            href={pageHref(lang, page.id)}
            icon={page.icon}
            label={page.label}
          />
        ))}
      </MotionSection>
    </PageShell>
  )
}
