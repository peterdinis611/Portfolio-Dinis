'use client'

import { type ReactNode, useEffect, useMemo, useRef, useState } from 'react'
import {
  Briefcase,
  Code2,
  Copy,
  FileText,
  Home,
  Languages,
  Leaf,
  Mail,
  Moon,
  NotebookPen,
  Printer,
  type PulsoIcon,
  Radio,
  Rocket,
  Search,
  SearchX,
  Sparkles,
  Sun,
  Wrench,
} from '@/components/icons/pulso'
import type { CommandPaletteActions } from '@/components/notion/NotionSearchDialog'
import { getNotionPages } from '@/components/notion/nav'
import type { NotionPageId } from '@/components/notion/types'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { HighlightedText } from '@/components/ui/HighlightedText'
import { useToast } from '@/components/ui/Toast'
import { notes } from '@/data/notes'
import { getProjectCover } from '@/data/page-covers'
import { projects } from '@/data/portfolio'
import { type Lang, translations } from '@/i18n/translations'
import { celebrateCvExport } from '@/lib/cv-celebrate'
import { decodeEmail } from '@/lib/email'
import type { PortfolioRoute } from '@/lib/portfolio-route'
import { searchPortfolio } from '@/lib/portfolio-search'
import { cn } from '@/lib/utils'
import { sx } from '@/lib/sx'
import { shared } from '@/styles/shared.stylex'
import { CoverImage, LANDSCAPE_SIZES } from './CoverImage'

const PAGE_ICONS: Partial<Record<NotionPageId, PulsoIcon>> = {
  about: Home,
  now: Radio,
  tech: Code2,
  experience: Briefcase,
  projects: Rocket,
  notes: NotebookPen,
  oss: Leaf,
  uses: Wrench,
  cv: FileText,
  contact: Mail,
}

type SearchItem = {
  id: string
  group: 'pages' | 'projects' | 'notes' | 'actions' | 'results'
  icon: ReactNode
  title: string
  subtitle?: string
  query?: string
  coverSrc?: string
  coverWebp?: string
  objectPosition?: string
  run: () => void
}

type StreamingSearchDialogProps = {
  lang: Lang
  open: boolean
  onOpenChange: (open: boolean) => void
  onNavigate: (route: PortfolioRoute) => void
  actions: CommandPaletteActions
}

export function StreamingSearchDialog({
  lang,
  open,
  onOpenChange,
  onNavigate,
  actions,
}: StreamingSearchDialogProps) {
  const ui = translations[lang].ui
  const { toast } = useToast()
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [copied, setCopied] = useState(false)

  const close = () => onOpenChange(false)
  const go = (route: PortfolioRoute) => {
    onNavigate(route)
    close()
  }

  const searchResults = useMemo(() => searchPortfolio(lang, query, 12), [lang, query])
  const trimmed = query.trim()
  const searchPlaceholder =
    lang === 'sk' ? 'Hľadať podľa názvu, stacku alebo typu' : 'Search by title, stack, or genre'

  const pages: SearchItem[] = getNotionPages(lang).map((page) => {
    const Icon = PAGE_ICONS[page.id] ?? Sparkles
    return {
      id: `page-${page.id}`,
      group: 'pages' as const,
      icon: <Icon {...sx(shared.iconSm)} strokeWidth={1.75} aria-hidden />,
      title: page.label,
      subtitle: ui.notionPages,
      run: () => go({ page: page.id }),
    }
  })

  const projectItems: SearchItem[] = projects.map((project) => {
    const cover = getProjectCover(project.id)
    return {
      id: `project-${project.id}`,
      group: 'projects' as const,
      icon: <Rocket {...sx(shared.iconSm)} strokeWidth={1.75} aria-hidden />,
      title: project.name,
      subtitle: project.tech,
      coverSrc: cover?.src,
      coverWebp: cover?.srcWebp,
      objectPosition: cover?.objectPosition,
      run: () => go({ page: 'projects', projectId: project.id }),
    }
  })

  const noteItems: SearchItem[] = notes.map((note) => ({
    id: `note-${note.id}`,
    group: 'notes' as const,
    icon: <NotebookPen {...sx(shared.iconSm)} strokeWidth={1.75} aria-hidden />,
    title: note.title[lang],
    subtitle: note.summary[lang],
    run: () => go({ page: 'notes', noteId: note.id }),
  }))

  const actionItems: SearchItem[] = [
    {
      id: 'action-theme',
      group: 'actions',
      icon:
        actions.theme === 'dark' ? (
          <Sun {...sx(shared.iconSm)} strokeWidth={1.75} />
        ) : (
          <Moon {...sx(shared.iconSm)} strokeWidth={1.75} />
        ),
      title: ui.cmdToggleTheme,
      subtitle: actions.theme === 'dark' ? ui.themeLight : ui.themeDark,
      run: () => {
        actions.onToggleTheme()
        close()
      },
    },
    {
      id: 'action-lang',
      group: 'actions',
      icon: <Languages {...sx(shared.iconSm)} strokeWidth={1.75} />,
      title: ui.cmdToggleLang,
      subtitle: lang === 'sk' ? 'EN' : 'SK',
      run: () => {
        actions.onToggleLang()
        close()
      },
    },
    {
      id: 'action-animations',
      group: 'actions',
      icon: <Sparkles {...sx(shared.iconSm)} strokeWidth={1.75} />,
      title: ui.cmdToggleAnimations,
      subtitle: actions.animations === 'on' ? ui.animationsOff : ui.animationsOn,
      run: () => {
        actions.onToggleAnimations()
        close()
      },
    },
    {
      id: 'action-email',
      group: 'actions',
      icon: <Copy {...sx(shared.iconSm)} strokeWidth={1.75} />,
      title: copied ? ui.cmdEmailCopied : ui.cmdCopyEmail,
      run: () => {
        void navigator.clipboard.writeText(decodeEmail()).then(() => {
          setCopied(true)
          window.setTimeout(() => setCopied(false), 1600)
        })
      },
    },
    {
      id: 'action-cv',
      group: 'actions',
      icon: <FileText {...sx(shared.iconSm)} strokeWidth={1.75} />,
      title: ui.cmdOpenCv,
      run: () => go({ page: 'cv' }),
    },
    {
      id: 'action-print',
      group: 'actions',
      icon: <Printer {...sx(shared.iconSm)} strokeWidth={1.75} />,
      title: ui.cmdPrintCv,
      run: () => {
        go({ page: 'cv' })
        celebrateCvExport('print', lang, toast)
        window.setTimeout(() => window.print(), 420)
      },
    },
  ]

  const items: SearchItem[] = !trimmed
    ? [...pages, ...projectItems, ...noteItems, ...actionItems]
    : [
        ...searchResults.map((result): SearchItem => {
          const cover = result.projectId ? getProjectCover(result.projectId) : undefined
          const Icon = PAGE_ICONS[result.page] ?? Search
          return {
            id: `result-${result.page}-${result.projectId ?? ''}-${result.noteId ?? ''}-${result.title}`,
            group: 'results',
            icon: <Icon {...sx(shared.iconSm)} strokeWidth={1.75} aria-hidden />,
            title: result.title,
            subtitle: result.subtitle,
            query: result.query,
            coverSrc: cover?.src,
            coverWebp: cover?.srcWebp,
            objectPosition: cover?.objectPosition,
            run: () =>
              go({
                page: result.page,
                projectId: result.projectId,
                noteId: result.noteId,
              }),
          }
        }),
        ...actionItems.filter((item) => {
          const q = trimmed.toLowerCase()
          return item.title.toLowerCase().includes(q) || item.subtitle?.toLowerCase().includes(q)
        }),
      ]

  const safeIndex = items.length === 0 ? 0 : Math.min(activeIndex, items.length - 1)
  const tileItems = items.filter((item) => item.coverSrc).slice(0, 8)
  const listItems = items.filter((item) => !item.coverSrc)

  useEffect(() => {
    if (!open) {
      setQuery('')
      setActiveIndex(0)
      setCopied(false)
      return
    }
    const id = window.setTimeout(() => inputRef.current?.focus(), 0)
    return () => window.clearTimeout(id)
  }, [open])

  useEffect(() => {
    if (!open) return
    const active = listRef.current?.querySelector<HTMLElement>(`[data-cmd-index="${safeIndex}"]`)
    active?.scrollIntoView({ block: 'nearest' })
  }, [open, safeIndex])

  const groupLabel = (group: SearchItem['group']) => {
    if (group === 'pages') return ui.notionSearchPages
    if (group === 'projects') return ui.cmdProjects
    if (group === 'notes') return ui.cmdNotes
    if (group === 'actions') return ui.cmdActions
    return lang === 'sk' ? 'Výsledky' : 'Results'
  }

  let lastGroup: SearchItem['group'] | null = null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        overlayClassName="streaming-search-overlay"
        className="streaming-search-dialog"
        aria-describedby={undefined}
      >
        <DialogTitle className="sr-only">{ui.notionQuickFind}</DialogTitle>

        <div className="streaming-search">
          <search className="streaming-search__bar">
            <Search className="streaming-search__icon" strokeWidth={1.75} aria-hidden />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setActiveIndex(0)
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown') {
                  e.preventDefault()
                  setActiveIndex((i) => Math.min(i + 1, Math.max(items.length - 1, 0)))
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault()
                  setActiveIndex((i) => Math.max(i - 1, 0))
                } else if (e.key === 'Enter') {
                  e.preventDefault()
                  items[safeIndex]?.run()
                }
              }}
              placeholder={searchPlaceholder}
              className="streaming-search__input"
              role="combobox"
              aria-label={ui.notionQuickFind}
              aria-expanded={true}
              aria-controls="streaming-search-listbox"
              aria-autocomplete="list"
              aria-activedescendant={items[safeIndex] ? `cmd-${items[safeIndex].id}` : undefined}
            />
            <kbd className="streaming-search__kbd" aria-hidden>
              Esc
            </kbd>
          </search>

          <div ref={listRef} className="streaming-search__body">
            {trimmed && items.length === 0 ? (
              <div className="streaming-search__empty" role="status">
                <SearchX
                  {...sx(shared.iconMd)}
                  strokeWidth={1.5}
                  aria-hidden
                  style={{ width: '2rem', height: '2rem', color: 'rgba(255,255,255,0.35)' }}
                />
                <p className="streaming-search__empty-title">
                  {ui.notionSearchEmptyTitle.replace('{query}', trimmed)}
                </p>
                <p className="streaming-search__empty-body">{ui.notionSearchEmptyBody}</p>
              </div>
            ) : (
              <>
                {tileItems.length > 0 ? (
                  <section className="streaming-search__row" aria-label={ui.cmdProjects}>
                    <h3 className="streaming-search__row-title">
                      {trimmed
                        ? lang === 'sk'
                          ? 'Projekty'
                          : 'Projects'
                        : lang === 'sk'
                          ? 'Obľúbené vyhľadávania'
                          : 'Popular Searches'}
                    </h3>
                    <div className="streaming-search__tiles">
                      {tileItems.map((item) => {
                        const index = items.findIndex((i) => i.id === item.id)
                        const selected = index === safeIndex
                        return (
                          <button
                            key={item.id}
                            type="button"
                            id={`cmd-${item.id}`}
                            data-cmd-index={index}
                            aria-current={selected ? 'true' : undefined}
                            className={cn(
                              'streaming-search__tile',
                              selected && 'streaming-search__tile--active',
                            )}
                            onMouseEnter={() => setActiveIndex(index)}
                            onClick={() => item.run()}
                          >
                            <div className="streaming-search__tile-media">
                              {item.coverSrc ? (
                                <CoverImage
                                  cover={{
                                    src: item.coverSrc,
                                    srcWebp: item.coverWebp,
                                    alt: item.title,
                                    objectPosition: item.objectPosition,
                                  }}
                                  sizes={LANDSCAPE_SIZES}
                                />
                              ) : null}
                            </div>
                            <span className="streaming-search__tile-label">{item.title}</span>
                          </button>
                        )
                      })}
                    </div>
                  </section>
                ) : null}

                <div
                  id="streaming-search-listbox"
                  role="listbox"
                  aria-label={ui.notionQuickFind}
                  className="streaming-search__list"
                >
                  {listItems.map((item) => {
                    const showHeading = item.group !== lastGroup
                    lastGroup = item.group
                    const index = items.findIndex((i) => i.id === item.id)
                    const selected = index === safeIndex
                    return (
                      <div key={item.id}>
                        {showHeading ? (
                          <p className="streaming-search__group">{groupLabel(item.group)}</p>
                        ) : null}
                        <button
                          type="button"
                          id={`cmd-${item.id}`}
                          role="option"
                          aria-selected={selected}
                          data-cmd-index={index}
                          className={cn(
                            'streaming-search__item',
                            selected && 'streaming-search__item--active',
                          )}
                          onMouseEnter={() => setActiveIndex(index)}
                          onClick={() => item.run()}
                        >
                          <span className="streaming-search__item-icon" aria-hidden>
                            {item.icon}
                          </span>
                          <span className="streaming-search__item-text">
                            <span className="streaming-search__item-title">
                              <HighlightedText text={item.title} query={item.query} />
                            </span>
                            {item.subtitle ? (
                              <span className="streaming-search__item-sub">
                                <HighlightedText text={item.subtitle} query={item.query} />
                              </span>
                            ) : null}
                          </span>
                        </button>
                      </div>
                    )
                  })}
                </div>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
