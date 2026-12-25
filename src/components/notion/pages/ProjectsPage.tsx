'use client'

import * as stylex from '@stylexjs/stylex'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import { ArrowUpRight, Search } from '@/components/icons/pulso'
import { CollectionTiles } from '@/components/streaming/CollectionTiles'
import { ContentRow } from '@/components/streaming/ContentRow'
import { CoverImage, LANDSCAPE_SIZES } from '@/components/streaming/CoverImage'
import { HubPills } from '@/components/streaming/HubPills'
import { MediaCard } from '@/components/streaming/MediaCard'
import { ScrollReveal } from '@/components/streaming/ScrollReveal'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { getProjectCover } from '@/data/page-covers'
import { getProjectsForList, type ProjectListId, projects } from '@/data/portfolio'
import { type Lang, translations } from '@/i18n/translations'
import { projectHref } from '@/lib/portfolio-route'
import { type ProjectShelf, projectMatchesShelf } from '@/lib/project-shelves'
import { sx } from '@/lib/sx'
import { shared } from '@/styles/shared.stylex'
import { NotionLink } from '../NotionLink'
import { getProjectListLabel } from '../nav'
import { PageCtaPanel } from '../PageCtaPanel'

const styles = stylex.create({
  ctaPad: {
    paddingInline: '1rem',
    '@media (min-width: 640px)': {
      paddingInline: '1.5rem',
    },
    '@media (min-width: 1024px)': {
      paddingInline: '2.5rem',
    },
  },
  spacer: {
    height: '3rem',
  },
})

type ProjectsPageProps = {
  lang: Lang
  projectList?: ProjectListId
}

type ShelfFilter = 'all' | ProjectShelf

function openPortfolioSearch() {
  window.dispatchEvent(new CustomEvent('portfolio:open-search'))
}

function parseShelf(value: string | null): ShelfFilter {
  if (value === 'desktop' || value === 'web' || value === 'live') return value
  return 'all'
}

export function ProjectsPage({ lang, projectList }: ProjectsPageProps) {
  const ui = translations[lang].ui
  const items = projectList ? getProjectsForList(projectList) : projects
  const pageTitle = projectList ? getProjectListLabel(lang, projectList) : ui.projects
  const descriptions = Object.fromEntries(
    translations[lang].projects.map((p) => [p.id, p.description]),
  ) as Record<string, string>
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [filter, setFilterState] = useState<ShelfFilter>('all')

  useEffect(() => {
    if (pathname.includes('/projects')) {
      setFilterState(parseShelf(searchParams.get('shelf')))
    }
  }, [pathname, searchParams])

  const setFilter = (next: ShelfFilter) => {
    setFilterState(next)
    const params = new URLSearchParams(searchParams.toString())
    if (next === 'all') params.delete('shelf')
    else params.set('shelf', next)
    const qs = params.toString()
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
  }

  const featured = useMemo(() => items.find((p) => p.liveUrl) ?? items[0], [items])
  const featuredCover = featured ? getProjectCover(featured.id) : undefined

  const filtered = useMemo(() => {
    if (filter === 'all') return items
    return items.filter((project) => projectMatchesShelf(project, filter))
  }, [filter, items])

  const searchPlaceholder =
    lang === 'sk' ? 'Hľadať podľa názvu, stacku alebo typu' : 'Search by title, stack, or genre'

  const copy = {
    eyebrow: lang === 'sk' ? 'Katalóg' : 'Catalog',
    title: pageTitle,
    subtitle:
      lang === 'sk'
        ? 'Vybrané buildy — desktop, web a live demá. Jedna polica, žiadne duplicity.'
        : 'Selected builds — desktop, web, and live demos. One shelf, no duplicates.',
    featured: lang === 'sk' ? 'Odporúčané' : 'Featured',
    all: lang === 'sk' ? 'Všetky projekty' : 'All projects',
    desktop: lang === 'sk' ? 'Desktop & native' : 'Desktop & native',
    web: lang === 'sk' ? 'Web & platformy' : 'Web & platforms',
    live: lang === 'sk' ? 'Live demo' : 'Live demo',
    open: lang === 'sk' ? 'Otvoriť' : 'Open',
    visit: lang === 'sk' ? 'Live demo' : 'Live demo',
    empty: lang === 'sk' ? 'V tomto filtri zatiaľ nič nie je.' : 'Nothing in this filter yet.',
  }

  const pills = [
    { id: 'all', label: copy.all, active: filter === 'all', onClick: () => setFilter('all') },
    {
      id: 'desktop',
      label: copy.desktop,
      active: filter === 'desktop',
      onClick: () => setFilter('desktop'),
    },
    { id: 'web', label: copy.web, active: filter === 'web', onClick: () => setFilter('web') },
    { id: 'live', label: copy.live, active: filter === 'live', onClick: () => setFilter('live') },
  ]

  return (
    <div className="streaming-browse">
      <header className="streaming-browse__header">
        <p className="streaming-browse__eyebrow">{copy.eyebrow}</p>
        <h1 className="streaming-browse__title">{copy.title}</h1>
        <p className="streaming-browse__subtitle">{copy.subtitle}</p>

        <section className="streaming-browse__search" aria-label={ui.notionQuickFind}>
          <button
            type="button"
            className="streaming-browse__search-btn"
            onClick={openPortfolioSearch}
          >
            <Search className="streaming-browse__search-icon" strokeWidth={1.75} aria-hidden />
            <span className="streaming-browse__search-text">{searchPlaceholder}</span>
            <kbd className="streaming-browse__kbd">⌘K</kbd>
          </button>
        </section>

        <HubPills items={pills} className="streaming-browse__pills" />
      </header>

      <div className="streaming-browse__body">
        <ScrollReveal>
          <CollectionTiles
            lang={lang}
            active={filter}
            onSelect={(shelf) => setFilter(filter === shelf ? 'all' : shelf)}
          />
        </ScrollReveal>

        {featured && filter === 'all' ? (
          <ScrollReveal>
            <article className="streaming-featured">
              <div className="streaming-featured__media">
                {featuredCover ? (
                  <CoverImage
                    cover={featuredCover}
                    className="streaming-featured__img"
                    sizes={LANDSCAPE_SIZES}
                    priority
                  />
                ) : null}
                <div className="streaming-featured__veil" aria-hidden />
              </div>
              <div className="streaming-featured__copy">
                <span className="streaming-featured__badge">{copy.featured}</span>
                <h2 className="streaming-featured__title">{featured.name}</h2>
                <p className="streaming-featured__tech">{featured.tech}</p>
                <p className="streaming-featured__desc">
                  {descriptions[featured.id] ?? featured.tech}
                </p>
                <div className="streaming-featured__actions">
                  <NotionLink
                    href={projectHref(lang, featured.id)}
                    className="streaming-btn streaming-btn--play"
                  >
                    {copy.open}
                  </NotionLink>
                  {featured.liveUrl ? (
                    <ExternalLink
                      href={featured.liveUrl}
                      className="streaming-btn streaming-btn--ghost"
                    >
                      {copy.visit}
                      <ArrowUpRight {...sx(shared.iconSm)} aria-hidden />
                    </ExternalLink>
                  ) : null}
                </div>
              </div>
            </article>
          </ScrollReveal>
        ) : null}

        <ScrollReveal delay={40}>
          {filtered.length === 0 ? (
            <p className="streaming-browse__empty" role="status">
              {copy.empty}
            </p>
          ) : (
            <ContentRow
              title={
                filter === 'all'
                  ? copy.all
                  : (pills.find((p) => p.id === filter)?.label ?? copy.all)
              }
              autoPlay={filtered.length > 3}
            >
              {filtered.map((project, i) => (
                <MediaCard
                  key={project.id}
                  href={projectHref(lang, project.id)}
                  title={project.name}
                  subtitle={
                    filter === 'all' ? (descriptions[project.id] ?? project.tech) : project.tech
                  }
                  description={descriptions[project.id] ?? project.tech}
                  cover={getProjectCover(project.id)}
                  projectId={project.id}
                  variant="landscape"
                  showMeta
                  liveUrl={project.liveUrl}
                  githubUrl={project.githubUrl}
                  lang={lang}
                  badge={
                    project.liveUrl
                      ? copy.live
                      : i === 0 && filter === 'all'
                        ? lang === 'sk'
                          ? 'Nové'
                          : 'New'
                        : undefined
                  }
                  priority={i < 2}
                />
              ))}
            </ContentRow>
          )}
        </ScrollReveal>

        <ScrollReveal delay={90}>
          <div {...sx(styles.ctaPad)}>
            <PageCtaPanel lang={lang} />
          </div>
        </ScrollReveal>
        <div {...sx(styles.spacer)} aria-hidden />
      </div>
    </div>
  )
}
