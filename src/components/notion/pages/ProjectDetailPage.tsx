'use client'

import * as stylex from '@stylexjs/stylex'
import { BrandIcon } from '@/components/icons/BrandIcon'
import { ArrowUpRight, Info, Play } from '@/components/icons/pulso'
import { ContentRow } from '@/components/streaming/ContentRow'
import { CoverImage, HERO_SIZES } from '@/components/streaming/CoverImage'
import { MediaCard } from '@/components/streaming/MediaCard'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { getProjectCover, pageCoverImages } from '@/data/page-covers'
import { projects } from '@/data/portfolio'
import { projectMeta, projectPageUi } from '@/i18n/portfolio-template'
import { type Lang, translations } from '@/i18n/translations'
import { pageHref, projectHref } from '@/lib/portfolio-route'
import { moreLikeThis, projectGenres, projectPlayTarget } from '@/lib/project-shelves'
import { sx } from '@/lib/sx'
import { shared } from '@/styles/shared.stylex'
import { NotionLink } from '../NotionLink'
import { PageCtaPanel } from '../PageCtaPanel'

const styles = stylex.create({
  githubBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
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

function scrollToDetails() {
  const pane = document.getElementById('main-content')
  const target = document.getElementById('title-details')
  if (!pane || !target) return
  pane.scrollTo({ top: Math.max(0, target.offsetTop - 72), behavior: 'smooth' })
}

export function ProjectDetailPage({ lang, projectId }: { lang: Lang; projectId: string }) {
  const project = projects.find((item) => item.id === projectId)
  const meta = projectMeta[lang][projectId]
  const pageUi = projectPageUi[lang]
  const description = translations[lang].projects.find((p) => p.id === projectId)?.description
  const descriptions = Object.fromEntries(
    translations[lang].projects.map((p) => [p.id, p.description]),
  ) as Record<string, string>

  if (!project || !meta) {
    return (
      <div className="streaming-title streaming-title--empty">
        <NotionLink href={pageHref(lang, 'projects')} className="streaming-title__back">
          {pageUi.backToProjects}
        </NotionLink>
        <p>Project not found.</p>
      </div>
    )
  }

  const cover = getProjectCover(projectId) ?? pageCoverImages.projects
  const play = projectPlayTarget(project)
  const genres = projectGenres(project)
  const similar = moreLikeThis(project, projects)
  const copy = {
    play: lang === 'sk' ? 'Prehrať' : 'Play',
    more: lang === 'sk' ? 'Viac info' : 'More Info',
    like: lang === 'sk' ? 'Podobné tituly' : 'More like this',
    about: lang === 'sk' ? 'O titule' : 'About this title',
  }

  return (
    <div className="streaming-title">
      <section className="streaming-title__hero" aria-labelledby="title-heading">
        <CoverImage
          cover={cover}
          className="streaming-title__backdrop"
          sizes={HERO_SIZES}
          priority
        />
        <div className="streaming-title__veil" aria-hidden />
        <div className="streaming-title__hero-copy">
          <NotionLink href={pageHref(lang, 'projects')} className="streaming-title__back">
            {pageUi.backToProjects}
          </NotionLink>
          <p className="streaming-title__kicker">{meta.type}</p>
          <h1 id="title-heading" className="streaming-title__heading">
            {project.name}
          </h1>
          <p className="streaming-title__meta">
            {meta.date ? `${meta.date} · ` : null}
            {genres.slice(0, 3).join(' · ')}
          </p>
          {description ? <p className="streaming-title__logline">{description}</p> : null}
          <ul className="streaming-title__genres" aria-label={pageUi.toolsUsed}>
            {genres.map((genre) => (
              <li key={genre} className="streaming-title__genre">
                {genre}
              </li>
            ))}
          </ul>
          <div className="streaming-title__actions">
            {play ? (
              <ExternalLink href={play.href} className="streaming-btn streaming-btn--play">
                <Play {...sx(shared.iconSm)} solid aria-hidden />
                {copy.play}
              </ExternalLink>
            ) : (
              <NotionLink
                href={pageHref(lang, 'contact')}
                className="streaming-btn streaming-btn--play"
              >
                <Play {...sx(shared.iconSm)} solid aria-hidden />
                {copy.play}
              </NotionLink>
            )}
            <button
              type="button"
              className="streaming-btn streaming-btn--ghost streaming-btn--more"
              onClick={scrollToDetails}
            >
              <Info {...sx(shared.iconSm)} aria-hidden />
              {copy.more}
            </button>
          </div>
        </div>
      </section>

      <div className="streaming-title__body">
        <section
          id="title-details"
          className="streaming-title__details"
          aria-labelledby="title-about"
        >
          <h2 id="title-about" className="streaming-section-title">
            {copy.about}
          </h2>
          {description ? <p className="streaming-title__about">{description}</p> : null}
          <dl className="streaming-title__facts">
            <div>
              <dt>{pageUi.projectType}</dt>
              <dd>{meta.type}</dd>
            </div>
            {meta.date ? (
              <div>
                <dt>{pageUi.date}</dt>
                <dd>{meta.date}</dd>
              </div>
            ) : null}
            <div>
              <dt>{pageUi.toolsUsed}</dt>
              <dd>{project.tech}</dd>
            </div>
          </dl>
          <div className="streaming-title__links">
            {project.liveUrl ? (
              <ExternalLink href={project.liveUrl} className="streaming-btn streaming-btn--ghost">
                {pageUi.liveDemo}
                <ArrowUpRight {...sx(shared.iconSm)} aria-hidden />
              </ExternalLink>
            ) : null}
            {project.githubUrl ? (
              <ExternalLink
                href={project.githubUrl}
                {...sx(styles.githubBtn, 'streaming-btn streaming-btn--ghost')}
              >
                <BrandIcon slug="github" size={16} label="GitHub" theme="dark" />
                GitHub
              </ExternalLink>
            ) : null}
          </div>
        </section>

        {similar.length > 0 ? (
          <ContentRow title={copy.like} autoPlay={similar.length > 3}>
            {similar.map((item) => (
              <MediaCard
                key={item.id}
                href={projectHref(lang, item.id)}
                title={item.name}
                subtitle={item.tech}
                description={descriptions[item.id] ?? item.tech}
                cover={getProjectCover(item.id)}
                projectId={item.id}
                variant="landscape"
                liveUrl={item.liveUrl}
                githubUrl={item.githubUrl}
                lang={lang}
              />
            ))}
          </ContentRow>
        ) : null}

        <div {...sx(styles.ctaPad)}>
          <PageCtaPanel lang={lang} />
        </div>
        <div {...sx(styles.spacer)} aria-hidden />
      </div>
    </div>
  )
}
