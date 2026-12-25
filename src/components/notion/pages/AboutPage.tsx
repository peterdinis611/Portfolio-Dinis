'use client'

import * as stylex from '@stylexjs/stylex'
import { BrandIcon } from '@/components/icons/BrandIcon'
import { CollectionTiles } from '@/components/streaming/CollectionTiles'
import { ContentRow } from '@/components/streaming/ContentRow'
import { HeroCarousel } from '@/components/streaming/HeroCarousel'
import { HubPills } from '@/components/streaming/HubPills'
import { MediaCard } from '@/components/streaming/MediaCard'
import { ScrollReveal } from '@/components/streaming/ScrollReveal'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { MailtoLink } from '@/components/ui/MailtoLink'
import { ProfilePhoto } from '@/components/ui/ProfilePhoto'
import { getProjectCover, pageCoverImages } from '@/data/page-covers'
import { profile, projects, socials } from '@/data/portfolio'
import { portfolioStats } from '@/data/portfolio-meta'
import { techCategories } from '@/data/technologies'
import { notionPageBlocks } from '@/i18n/notion-blocks-content'
import { aboutTemplateContent } from '@/i18n/portfolio-template'
import { type Lang, translations } from '@/i18n/translations'
import { pageHref, projectHref } from '@/lib/portfolio-route'
import { projectPlayTarget } from '@/lib/project-shelves'
import { sx } from '@/lib/sx'
import { AvailabilityBanner } from '../AvailabilityBanner'
import { NotionLink } from '../NotionLink'

const styles = stylex.create({
  lead: {
    marginTop: '0.75rem',
    maxWidth: '36rem',
    fontSize: 15,
    lineHeight: 1.625,
    color: 'rgba(255,255,255,0.7)',
    '@media (min-width: 640px)': {
      fontSize: 16,
    },
  },
  currently: {
    marginTop: '0.75rem',
    maxWidth: '36rem',
    fontSize: 14,
    lineHeight: 1.625,
    color: 'rgba(255,255,255,0.55)',
  },
  statsRow: {
    marginTop: '1.25rem',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
  },
  photoCol: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '1rem',
    '@media (min-width: 640px)': {
      alignItems: 'flex-end',
    },
  },
  photo: {
    height: '9rem',
    width: '9rem',
    overflow: 'hidden',
    borderRadius: '1rem',
    backgroundColor: '#fff',
    boxShadow: '0 0 0 1px rgba(255,255,255,0.15)',
    '@media (min-width: 640px)': {
      height: '11rem',
      width: '11rem',
    },
  },
  eduMeta: {
    marginTop: '0.5rem',
    fontSize: 15,
    color: 'rgba(255,255,255,0.65)',
  },
  eduLinks: {
    marginTop: '1.25rem',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
  },
  contactLead: {
    marginTop: '0.75rem',
    maxWidth: '32rem',
    fontSize: 15,
    color: 'rgba(255,255,255,0.65)',
  },
  contactActions: {
    marginTop: '1.5rem',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '0.75rem',
  },
  socialBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  spacer: {
    height: '4rem',
  },
})

const statLabelKey = {
  years: 'statYears',
  roles: 'statRoles',
  products: 'statProducts',
  mentored: 'statMentored',
} as const

export function AboutPage({ lang }: { lang: Lang }) {
  const t = translations[lang]
  const ui = t.ui
  const template = aboutTemplateContent[lang]
  const blocks = notionPageBlocks[lang].about
  const featured = projects[0]
  const projectDescriptions = Object.fromEntries(
    t.projects.map((p) => [p.id, p.description]),
  ) as Record<string, string>
  const titleMap = Object.fromEntries(t.techCategories.map((c) => [c.id, c.title])) as Record<
    string,
    string
  >

  const playLabel = lang === 'sk' ? 'Prehrať' : 'Play'
  const moreLabel = lang === 'sk' ? 'Viac info' : 'More Info'
  const featuredPlay = featured ? projectPlayTarget(featured) : null

  const heroSlides = [
    {
      id: 'me',
      title: profile.name,
      description: `${t.profile.title} — ${t.profile.tagline}`,
      ctaLabel: playLabel,
      ctaHref:
        featuredPlay?.href ??
        (featured ? projectHref(lang, featured.id) : pageHref(lang, 'contact')),
      moreInfoHref: featured ? projectHref(lang, featured.id) : pageHref(lang, 'contact'),
      moreInfoLabel: moreLabel,
      cover: pageCoverImages.about,
      badge: lang === 'sk' ? 'LIVE' : 'LIVE',
      meta: `${t.profile.title} · ${template.profileFacts.livesIn}`,
    },
    ...projects.slice(0, 3).map((project) => {
      const play = projectPlayTarget(project)
      return {
        id: project.id,
        title: project.name,
        description: projectDescriptions[project.id] ?? project.tech,
        ctaLabel: playLabel,
        ctaHref: play?.href ?? projectHref(lang, project.id),
        moreInfoHref: projectHref(lang, project.id),
        moreInfoLabel: moreLabel,
        cover: getProjectCover(project.id) ?? pageCoverImages.projects,
        badge: lang === 'sk' ? 'Nové' : 'New',
        meta: project.tech.split(' · ').slice(0, 3).join(' · '),
      }
    }),
  ]

  const skillChips = techCategories.flatMap((cat) =>
    cat.items.slice(0, 5).map((item) => ({
      ...item,
      category: titleMap[cat.id] ?? cat.id,
    })),
  )

  const stats = portfolioStats.map((item) => ({
    value: item.value,
    label: ui[statLabelKey[item.id]],
  }))

  const hubItems = [
    {
      id: 'for-you',
      label: lang === 'sk' ? 'Pre vás' : 'For You',
      href: pageHref(lang, 'about'),
      active: true,
    },
    { id: 'projects', label: ui.projects, href: pageHref(lang, 'projects') },
    { id: 'tech', label: ui.tech, href: pageHref(lang, 'tech') },
    { id: 'notes', label: ui.notes, href: pageHref(lang, 'notes') },
    { id: 'contact', label: ui.contact, href: pageHref(lang, 'contact') },
  ]

  return (
    <div className="streaming-home streaming-home--rail">
      <div className="streaming-home__hub">
        <HubPills items={hubItems} />
      </div>

      <HeroCarousel
        slides={heroSlides}
        eyebrow={lang === 'sk' ? 'Odporúčané pre vás' : 'Recommended for you'}
      />

      <div className="streaming-home__body">
        <ScrollReveal>
          <ContentRow title={lang === 'sk' ? 'Odporúčané pre vás' : 'Recommended for you'}>
            {projects.map((project, i) => (
              <MediaCard
                key={project.id}
                href={projectHref(lang, project.id)}
                title={project.name}
                subtitle={project.tech}
                description={projectDescriptions[project.id] ?? project.tech}
                cover={getProjectCover(project.id)}
                projectId={project.id}
                variant="poster"
                badge={i === 0 ? (lang === 'sk' ? 'Nové' : 'New') : undefined}
                liveUrl={project.liveUrl}
                githubUrl={project.githubUrl}
                lang={lang}
              />
            ))}
          </ContentRow>
        </ScrollReveal>

        <ScrollReveal delay={60}>
          <CollectionTiles lang={lang} />
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <ContentRow title={lang === 'sk' ? 'Zručnosti' : 'Skills'}>
            {skillChips.map((item) => (
              <div key={item.id} className="streaming-skill-card">
                <div className="streaming-skill-card__icon">
                  <BrandIcon slug={item.icon} size={28} label={item.name} theme="dark" />
                </div>
                <p className="streaming-skill-card__title">{item.name}</p>
                <p className="streaming-skill-card__sub">{item.category}</p>
              </div>
            ))}
          </ContentRow>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          <section className="streaming-panel" aria-labelledby="about-heading">
            <div className="streaming-panel__grid">
              <div>
                <p className="streaming-kicker">{lang === 'sk' ? 'O mne' : 'About'}</p>
                <h2 id="about-heading" className="streaming-section-title">
                  {profile.name}
                </h2>
                <p {...sx(styles.lead)}>
                  {template.aboutShort}. {t.profile.tagline}
                </p>
                <p {...sx(styles.currently)}>{blocks.currentlyText}</p>
                <div {...sx(styles.statsRow)}>
                  {stats.map((stat) => (
                    <div key={stat.label} className="streaming-stat">
                      <span className="streaming-stat__value">{stat.value}</span>
                      <span className="streaming-stat__label">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div {...sx(styles.photoCol)}>
                <ProfilePhoto
                  className={sx(styles.photo).className}
                  sizes="(max-width: 640px) 9rem, 11rem"
                  priority
                />
                <AvailabilityBanner lang={lang} />
              </div>
            </div>
          </section>
        </ScrollReveal>

        <ScrollReveal delay={140}>
          <section className="streaming-panel" aria-labelledby="edu-heading">
            <p className="streaming-kicker">{lang === 'sk' ? 'Vzdelanie' : 'Education'}</p>
            <h2 id="edu-heading" className="streaming-section-title">
              {template.profileFacts.education}
            </h2>
            <p {...sx(styles.eduMeta)}>
              {template.profileFacts.livesIn} · {template.profileFacts.speaks}
            </p>
            <div {...sx(styles.eduLinks)}>
              <NotionLink
                href={pageHref(lang, 'experience')}
                className="streaming-btn streaming-btn--ghost"
              >
                {ui.experience}
              </NotionLink>
              <NotionLink
                href={pageHref(lang, 'cv')}
                className="streaming-btn streaming-btn--ghost"
              >
                {ui.cv}
              </NotionLink>
              <NotionLink
                href={pageHref(lang, 'tech')}
                className="streaming-btn streaming-btn--ghost"
              >
                {ui.tech}
              </NotionLink>
            </div>
          </section>
        </ScrollReveal>

        <ScrollReveal delay={160}>
          <section
            className="streaming-panel streaming-panel--cta"
            aria-labelledby="contact-heading"
          >
            <p className="streaming-kicker">{ui.contact}</p>
            <h2 id="contact-heading" className="streaming-section-title">
              {ui.getInTouch}
            </h2>
            <p {...sx(styles.contactLead)}>{template.contactShort}</p>
            <div {...sx(styles.contactActions)}>
              <MailtoLink className="streaming-btn streaming-btn--primary">
                {ui.getInTouch}
              </MailtoLink>
              <NotionLink
                href={pageHref(lang, 'contact')}
                className="streaming-btn streaming-btn--ghost"
              >
                {ui.contact}
              </NotionLink>
              {socials.map((s) => (
                <ExternalLink
                  key={s.name}
                  href={s.url}
                  {...sx(styles.socialBtn, 'streaming-btn streaming-btn--ghost')}
                >
                  <BrandIcon slug={s.icon} size={16} label={s.name} theme="dark" />
                  {s.name}
                </ExternalLink>
              ))}
            </div>
          </section>
        </ScrollReveal>

        <div {...sx(styles.spacer)} aria-hidden />
      </div>
    </div>
  )
}
