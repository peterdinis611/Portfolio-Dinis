'use client'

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
import { AvailabilityBanner } from '../AvailabilityBanner'
import { NotionLink } from '../NotionLink'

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
                priority={i < 2}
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
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/70 sm:text-[16px]">
                  {template.aboutShort}. {t.profile.tagline}
                </p>
                <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-white/55">
                  {blocks.currentlyText}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {stats.map((stat) => (
                    <div key={stat.label} className="streaming-stat">
                      <span className="streaming-stat__value">{stat.value}</span>
                      <span className="streaming-stat__label">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col items-start gap-4 sm:items-end">
                <ProfilePhoto
                  className="h-36 w-36 overflow-hidden rounded-2xl bg-white ring-1 ring-white/15 sm:h-44 sm:w-44"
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
            <p className="mt-2 text-[15px] text-white/65">
              {template.profileFacts.livesIn} · {template.profileFacts.speaks}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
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
            <p className="mt-3 max-w-lg text-[15px] text-white/65">{template.contactShort}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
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
                  className="streaming-btn streaming-btn--ghost inline-flex items-center gap-2"
                >
                  <BrandIcon slug={s.icon} size={16} label={s.name} theme="dark" />
                  {s.name}
                </ExternalLink>
              ))}
            </div>
          </section>
        </ScrollReveal>

        <div className="h-16" aria-hidden />
      </div>
    </div>
  )
}
