'use client'

import { Search } from 'lucide-react'
import { ContentRow } from '@/components/streaming/ContentRow'
import { MediaCard } from '@/components/streaming/MediaCard'
import { ScrollReveal } from '@/components/streaming/ScrollReveal'
import { getProjectCover } from '@/data/page-covers'
import { getProjectsForList, type ProjectListId, projects } from '@/data/portfolio'
import { type Lang, translations } from '@/i18n/translations'
import { projectHref } from '@/lib/portfolio-route'
import { getProjectListLabel } from '../nav'
import { PageCtaPanel } from '../PageCtaPanel'

type ProjectsPageProps = {
  lang: Lang
  projectList?: ProjectListId
}

function openPortfolioSearch() {
  window.dispatchEvent(new CustomEvent('portfolio:open-search'))
}

export function ProjectsPage({ lang, projectList }: ProjectsPageProps) {
  const ui = translations[lang].ui
  const items = projectList ? getProjectsForList(projectList) : projects
  const pageTitle = projectList ? getProjectListLabel(lang, projectList) : ui.projects
  const descriptions = Object.fromEntries(
    translations[lang].projects.map((p) => [p.id, p.description]),
  ) as Record<string, string>

  const popular = items
  const trending = [...items].reverse()
  const yearReview = items.filter((_, i) => i % 2 === 0).concat(items.filter((_, i) => i % 2 === 1))

  const searchPlaceholder =
    lang === 'sk' ? 'Hľadať podľa názvu, stacku alebo typu' : 'Search by title, stack, or genre'

  return (
    <div className="streaming-browse">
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
        {projectList ? (
          <p className="streaming-browse__filter">
            {lang === 'sk' ? 'Filter' : 'Filter'}: <strong>{pageTitle}</strong>
          </p>
        ) : null}
      </section>

      <div className="streaming-browse__body">
        <ScrollReveal>
          <ContentRow title={lang === 'sk' ? 'Obľúbené vyhľadávania' : 'Popular Searches'}>
            {popular.map((project, i) => (
              <MediaCard
                key={project.id}
                href={projectHref(lang, project.id)}
                title={project.name}
                subtitle={descriptions[project.id] ?? project.tech}
                cover={getProjectCover(project.id)}
                projectId={project.id}
                variant="landscape"
                badge={i === 0 ? (lang === 'sk' ? 'Nové' : 'New') : undefined}
                priority={i < 2}
              />
            ))}
          </ContentRow>
        </ScrollReveal>

        <ScrollReveal delay={60}>
          <ContentRow title={lang === 'sk' ? 'Trendy vyhľadávania' : 'Trending Searches'}>
            {trending.map((project, i) => (
              <MediaCard
                key={`trend-${project.id}`}
                href={projectHref(lang, project.id)}
                title={project.name}
                subtitle={project.tech}
                cover={getProjectCover(project.id)}
                projectId={project.id}
                variant="landscape"
                badge={i === 1 ? (lang === 'sk' ? 'Hit' : 'Hot') : undefined}
              />
            ))}
          </ContentRow>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <ContentRow title={lang === 'sk' ? '2026 v skratke' : '2026 in Review'}>
            {yearReview.map((project, i) => (
              <MediaCard
                key={`year-${project.id}`}
                href={projectHref(lang, project.id)}
                title={project.name}
                subtitle={descriptions[project.id] ?? project.tech}
                cover={getProjectCover(project.id)}
                projectId={project.id}
                variant="landscape"
                badge={i === 0 ? (lang === 'sk' ? 'Finale' : 'Finale') : undefined}
              />
            ))}
          </ContentRow>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          <ContentRow title={lang === 'sk' ? 'Odporúčané plagáty' : 'Recommended For You'}>
            {items.map((project, i) => (
              <MediaCard
                key={`poster-${project.id}`}
                href={projectHref(lang, project.id)}
                title={project.name}
                subtitle={project.tech}
                cover={getProjectCover(project.id)}
                projectId={project.id}
                variant="poster"
                badge={i === 0 ? (lang === 'sk' ? 'Nové' : 'New') : undefined}
              />
            ))}
          </ContentRow>
        </ScrollReveal>

        <ScrollReveal delay={140}>
          <div className="px-4 sm:px-6 lg:px-10">
            <PageCtaPanel lang={lang} />
          </div>
        </ScrollReveal>
        <div className="h-12" aria-hidden />
      </div>
    </div>
  )
}
