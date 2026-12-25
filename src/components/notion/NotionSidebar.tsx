'use client'

import * as stylex from '@stylexjs/stylex'
import { useEffect, useMemo, useState } from 'react'
import { ChevronRight, PanelLeftClose } from '@/components/icons/pulso'
import { ScrollArea } from '@/components/ui/scroll-area'
import { type Lang, translations } from '@/i18n/translations'
import type { PortfolioRoute } from '@/lib/portfolio-route'
import { routeToPath } from '@/lib/portfolio-route'
import { sx } from '@/lib/sx'
import { shared } from '@/styles/shared.stylex'
import { colors } from '@/styles/tokens.stylex'
import { NotionLink } from './NotionLink'
import { getNotionPages, getProjectNavItems, isProjectsOverviewActive } from './nav'
import { ProjectIcon } from './ProjectIcon'
import type { NotionPageId } from './types'

const styles = stylex.create({
  aside: {
    display: 'flex',
    height: '100%',
    minHeight: 0,
    width: 'var(--sidebar-width)',
    flexShrink: 0,
    flexDirection: 'column',
    backgroundColor: colors.sidebar,
    color: colors.sidebarForeground,
  },
  row: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.25rem',
  },
  expandBtn: {
    display: 'flex',
    height: '2rem',
    width: '1.25rem',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
    color: {
      default: colors.mutedForeground,
      ':hover': colors.foreground,
    },
    opacity: {
      default: 0,
      ':focus-visible': 1,
      [stylex.when.ancestor(':hover')]: 1,
    },
    backgroundColor: {
      default: 'transparent',
      ':hover': colors.sidebarAccent,
    },
    transitionProperty: 'opacity',
    transitionDuration: '150ms',
  },
  chevron: {
    width: '0.875rem',
    height: '0.875rem',
    transitionProperty: 'transform',
    transitionDuration: '150ms',
  },
  chevronOpen: {
    transform: 'rotate(90deg)',
  },
  navItemGrow: {
    minWidth: 0,
    flex: 1,
  },
  pageIcon: {
    fontSize: 15,
    lineHeight: 1,
  },
  truncate: {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  projectList: {
    marginTop: '0.25rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.125rem',
    paddingLeft: '1.25rem',
  },
  projectLink: {
    fontSize: 13,
    color: 'color-mix(in srgb, var(--sidebar-foreground) 85%, transparent)',
  },
  spacer: {
    width: '1.25rem',
    flexShrink: 0,
  },
  workspace: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.25rem',
    paddingInline: '0.625rem',
    paddingTop: '0.75rem',
    paddingBottom: '0.375rem',
  },
  workspaceLink: {
    display: 'flex',
    minWidth: 0,
    flex: 1,
    alignItems: 'center',
    gap: '0.625rem',
    borderRadius: 6,
    paddingInline: '0.5rem',
    paddingBlock: '0.375rem',
    textAlign: 'left',
    backgroundColor: {
      default: 'transparent',
      ':hover': colors.sidebarAccent,
    },
    transitionProperty: 'color, background-color, border-color',
    transitionDuration: '150ms',
  },
  workspaceMark: {
    display: 'flex',
    height: '1.25rem',
    width: '1.25rem',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
    backgroundColor: colors.primary,
    fontSize: 10,
    lineHeight: 1,
    fontWeight: 700,
    color: colors.primaryForeground,
  },
  workspaceName: {
    minWidth: 0,
    flex: 1,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    fontSize: 14,
    fontWeight: 500,
    letterSpacing: '-0.01em',
  },
  collapseBtn: {
    display: 'flex',
    height: '2rem',
    width: '2rem',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
    color: {
      default: colors.mutedForeground,
      ':hover': colors.foreground,
    },
    opacity: {
      default: 0,
      ':focus-visible': 1,
      [stylex.when.ancestor(':hover')]: 1,
    },
    backgroundColor: {
      default: 'transparent',
      ':hover': colors.sidebarAccent,
    },
    transitionProperty: 'opacity',
    transitionDuration: '150ms',
  },
  scroll: {
    minHeight: 0,
    flex: 1,
    paddingInline: '0.625rem',
  },
  pagesHeading: {
    marginBottom: '0.5rem',
    paddingInline: '0.625rem',
    paddingTop: '0.625rem',
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: '0.025em',
    color: 'color-mix(in srgb, var(--muted-foreground) 70%, transparent)',
    textTransform: 'uppercase',
  },
  pagesList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.125rem',
    paddingBottom: '0.75rem',
  },
  footerNav: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.125rem',
    borderTopWidth: 1,
    borderTopStyle: 'solid',
    borderTopColor: {
      default: 'rgba(55,53,47,0.06)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.06)',
    },
    paddingInline: '0.625rem',
    paddingBlock: '0.625rem',
  },
  footerList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.125rem',
  },
})

type NotionSidebarProps = {
  lang: Lang
  route: PortfolioRoute
  onNavigate: (route: PortfolioRoute) => void
  /** Called when a Link handles routing — close sheet / clear errors only. */
  onNavIntent?: () => void
  onCollapse?: () => void
  className?: string
}

function navActive(active: boolean) {
  return {
    'data-active': active ? true : undefined,
    'aria-current': active ? ('page' as const) : undefined,
  }
}

export function NotionSidebar({
  lang,
  route,
  onNavigate: _onNavigate,
  onNavIntent,
  onCollapse,
  className,
}: NotionSidebarProps) {
  // `_onNavigate` kept for Storybook / callers; Links use `onNavIntent` for side effects only.
  void _onNavigate
  const afterLink = onNavIntent ?? (() => {})
  const ui = translations[lang].ui
  const pages = getNotionPages(lang)
  const mainPages = pages.filter(
    (page) => page.id !== 'contact' && page.id !== 'cv' && page.id !== 'uses',
  )
  const footerPages = pages.filter(
    (page) => page.id === 'uses' || page.id === 'cv' || page.id === 'contact',
  )
  const projectItems = useMemo(() => getProjectNavItems(lang), [lang])
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(['projects']))

  useEffect(() => {
    if (route.page !== 'projects' && !route.projectId && !route.projectList) return

    setExpanded((prev) => {
      if (prev.has('projects')) return prev
      const next = new Set(prev)
      next.add('projects')
      return next
    })
  }, [route.page, route.projectId, route.projectList])

  const toggle = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const renderPageButton = (item: (typeof pages)[number]) => {
    const pageActive =
      isProjectsOverviewActive(route) && item.id === 'projects'
        ? true
        : route.page === item.id && item.id !== 'projects'

    if (item.id === 'projects') {
      const projectsOpen = expanded.has('projects')
      const overviewLink = sx(styles.navItemGrow, 'notion-nav-item')

      return (
        <>
          <div {...sx(styles.row)}>
            <button
              type="button"
              {...sx(styles.expandBtn)}
              onClick={() => toggle('projects')}
              aria-expanded={projectsOpen}
              aria-label={projectsOpen ? ui.notionCollapse : ui.notionExpand}
            >
              <ChevronRight {...sx(styles.chevron, projectsOpen && styles.chevronOpen)} />
            </button>
            <NotionLink
              href={routeToPath(lang, { page: 'projects' })}
              className={overviewLink.className}
              style={overviewLink.style}
              {...navActive(isProjectsOverviewActive(route))}
              onClick={afterLink}
            >
              <span {...sx(styles.pageIcon)} aria-hidden>
                {item.icon}
              </span>
              <span {...sx(styles.truncate)}>{item.label}</span>
            </NotionLink>
          </div>

          {projectsOpen ? (
            <ul {...sx(styles.projectList)} aria-label={ui.notionProjectsNav}>
              {projectItems.map((project) => {
                const projectLink = sx(styles.projectLink, 'notion-nav-item')
                return (
                  <li key={project.id}>
                    <NotionLink
                      href={routeToPath(lang, { page: 'projects', projectId: project.id })}
                      className={projectLink.className}
                      style={projectLink.style}
                      {...navActive(route.projectId === project.id)}
                      onClick={afterLink}
                    >
                      <ProjectIcon projectId={project.id} size="xs" />
                      <span {...sx(styles.truncate)}>{project.name}</span>
                    </NotionLink>
                  </li>
                )
              })}
            </ul>
          ) : null}
        </>
      )
    }

    const pageLink = sx(styles.navItemGrow, 'notion-nav-item')
    return (
      <div {...sx(styles.row)}>
        <span {...sx(styles.spacer)} aria-hidden />
        <NotionLink
          href={routeToPath(lang, { page: item.id as NotionPageId })}
          className={pageLink.className}
          style={pageLink.style}
          {...navActive(pageActive)}
          onClick={afterLink}
        >
          <span {...sx(styles.pageIcon)} aria-hidden>
            {item.icon}
          </span>
          <span {...sx(styles.truncate)}>{item.label}</span>
        </NotionLink>
      </div>
    )
  }

  return (
    <aside {...sx(styles.aside, className)} aria-label={ui.notionSidebar}>
      <header {...sx(styles.workspace)}>
        <NotionLink
          href={routeToPath(lang, { page: 'about' })}
          className={sx(styles.workspaceLink).className}
          style={sx(styles.workspaceLink).style}
          onClick={afterLink}
        >
          <span {...sx(styles.workspaceMark)} aria-hidden>
            P
          </span>
          <span {...sx(styles.workspaceName)}>{ui.notionWorkspace}</span>
        </NotionLink>

        {onCollapse ? (
          <button
            type="button"
            onClick={onCollapse}
            {...sx(styles.collapseBtn)}
            aria-label={ui.notionCloseSidebar}
            title={`${ui.notionCloseSidebar} (⌘\\)`}
          >
            <PanelLeftClose {...sx(shared.iconSm)} strokeWidth={1.75} aria-hidden />
          </button>
        ) : null}
      </header>

      <ScrollArea className={sx(styles.scroll).className}>
        <nav aria-label={ui.notionPages}>
          <h2 {...sx(styles.pagesHeading)}>{ui.notionPages}</h2>
          <ul {...sx(styles.pagesList)}>
            {mainPages.map((item) => (
              <li key={item.id}>{renderPageButton(item)}</li>
            ))}
          </ul>
        </nav>
      </ScrollArea>

      {footerPages.length > 0 ? (
        <nav {...sx(styles.footerNav)} aria-label={ui.notionUtilityPages}>
          <ul {...sx(styles.footerList)}>
            {footerPages.map((page) => (
              <li key={page.id}>{renderPageButton(page)}</li>
            ))}
          </ul>
        </nav>
      ) : null}
    </aside>
  )
}
