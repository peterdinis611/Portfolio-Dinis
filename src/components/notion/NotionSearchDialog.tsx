'use client'

import * as stylex from '@stylexjs/stylex'
import { type ReactNode, useEffect, useMemo, useRef, useState } from 'react'
import {
  Copy,
  FileText,
  Languages,
  Moon,
  Printer,
  Search,
  SearchX,
  Sparkles,
  Sun,
} from '@/components/icons/pulso'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { HighlightedText } from '@/components/ui/HighlightedText'
import { useToast } from '@/components/ui/Toast'
import { notes } from '@/data/notes'
import { projects } from '@/data/portfolio'
import { type Lang, translations } from '@/i18n/translations'
import { celebrateCvExport } from '@/lib/cv-celebrate'
import { decodeEmail } from '@/lib/email'
import type { PortfolioRoute } from '@/lib/portfolio-route'
import { searchPortfolio } from '@/lib/portfolio-search'
import { sx } from '@/lib/sx'
import { shared } from '@/styles/shared.stylex'
import { colors } from '@/styles/tokens.stylex'
import { getNotionPages } from './nav'
import { ProjectIcon } from './ProjectIcon'

const styles = stylex.create({
  dialog: {
    gap: 0,
    overflow: 'hidden',
    padding: 0,
    maxWidth: {
      default: null,
      '@media (min-width: 640px)': '32rem',
    },
  },
  searchRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    borderBottomWidth: 1,
    borderBottomStyle: 'solid',
    borderBottomColor: colors.border,
    paddingInline: '0.75rem',
  },
  searchIcon: {
    width: '0.875rem',
    height: '0.875rem',
    flexShrink: 0,
    color: colors.mutedForeground,
  },
  input: {
    height: '2.75rem',
    width: '100%',
    backgroundColor: 'transparent',
    fontSize: 14,
    outline: 'none',
    '::placeholder': {
      color: colors.mutedForeground,
    },
  },
  esc: {
    display: {
      default: 'none',
      '@media (min-width: 640px)': 'inline',
    },
    borderRadius: '0.25rem',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: colors.border,
    paddingInline: '0.375rem',
    paddingBlock: '0.125rem',
    fontFamily: 'var(--font-mono)',
    fontSize: 10,
    color: colors.mutedForeground,
  },
  list: {
    maxHeight: 'min(28rem, 55vh)',
    overflowY: 'auto',
    padding: '0.5rem',
  },
  empty: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    paddingInline: '1rem',
    paddingBlock: '2rem',
    textAlign: 'center',
  },
  emptyIcon: {
    marginBottom: '0.75rem',
    display: 'flex',
    height: '2.5rem',
    width: '2.5rem',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: colors.border,
    backgroundColor: 'color-mix(in srgb, var(--muted) 40%, transparent)',
    color: colors.mutedForeground,
  },
  emptyTitle: {
    fontSize: 13,
    fontWeight: 600,
    color: colors.foreground,
  },
  emptyBody: {
    marginTop: '0.375rem',
    maxWidth: '15rem',
    fontSize: 11,
    lineHeight: 1.625,
    color: colors.mutedForeground,
  },
  results: {
    display: 'flex',
    flexDirection: 'column',
    gap: 1,
  },
  groupLabel: {
    paddingInline: '0.5rem',
    paddingTop: '0.5rem',
    paddingBottom: '0.25rem',
    fontSize: 11,
    fontWeight: 500,
    color: colors.mutedForeground,
  },
  item: {
    display: 'flex',
    width: '100%',
    alignItems: 'flex-start',
    gap: '0.625rem',
    borderRadius: 6,
    paddingInline: '0.5rem',
    paddingBlock: '0.375rem',
    textAlign: 'left',
  },
  itemSelected: {
    backgroundColor: 'color-mix(in srgb, var(--muted) 90%, transparent)',
  },
  itemIdle: {
    backgroundColor: {
      default: 'transparent',
      ':hover': 'color-mix(in srgb, var(--muted) 70%, transparent)',
    },
  },
  itemIcon: {
    marginTop: '0.125rem',
    display: 'flex',
    height: '1.25rem',
    width: '1.25rem',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    color: colors.mutedForeground,
  },
  itemBody: {
    minWidth: 0,
    flex: 1,
  },
  itemTitle: {
    display: 'block',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    fontSize: 14,
    color: colors.foreground,
  },
  itemSubtitle: {
    display: 'block',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    fontSize: 12,
    color: colors.mutedForeground,
  },
  hint: {
    marginTop: '0.5rem',
    paddingInline: '0.5rem',
    paddingBottom: '0.25rem',
    fontSize: 11,
    lineHeight: 1.625,
    color: colors.mutedForeground,
  },
})

export type CommandPaletteActions = {
  onToggleTheme: () => void
  onToggleLang: () => void
  onToggleAnimations: () => void
  theme: 'light' | 'dark'
  animations: 'on' | 'off'
}

type CommandItem = {
  id: string
  group: 'pages' | 'projects' | 'notes' | 'actions' | 'results'
  icon: ReactNode
  title: string
  subtitle?: string
  query?: string
  run: () => void
}

type NotionSearchDialogProps = {
  lang: Lang
  open: boolean
  onOpenChange: (open: boolean) => void
  onNavigate: (route: PortfolioRoute) => void
  actions: CommandPaletteActions
}

export function NotionSearchDialog({
  lang,
  open,
  onOpenChange,
  onNavigate,
  actions,
}: NotionSearchDialogProps) {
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

  const searchResults = useMemo(() => searchPortfolio(lang, query, 10), [lang, query])
  const trimmed = query.trim()

  const pages = getNotionPages(lang).map(
    (page): CommandItem => ({
      id: `page-${page.id}`,
      group: 'pages',
      icon: <span aria-hidden>{page.icon}</span>,
      title: page.label,
      subtitle: ui.notionPages,
      run: () => go({ page: page.id }),
    }),
  )

  const projectItems = projects.map(
    (project): CommandItem => ({
      id: `project-${project.id}`,
      group: 'projects',
      icon: <ProjectIcon projectId={project.id} size="xs" />,
      title: project.name,
      subtitle: project.tech,
      run: () => go({ page: 'projects', projectId: project.id }),
    }),
  )

  const noteItems = notes.map(
    (note): CommandItem => ({
      id: `note-${note.id}`,
      group: 'notes',
      icon: <span aria-hidden>{note.icon}</span>,
      title: note.title[lang],
      subtitle: note.summary[lang],
      run: () => go({ page: 'notes', noteId: note.id }),
    }),
  )

  const actionItems: CommandItem[] = [
    {
      id: 'action-theme',
      group: 'actions',
      icon:
        actions.theme === 'dark' ? <Sun {...sx(shared.iconXs)} /> : <Moon {...sx(shared.iconXs)} />,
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
      icon: <Languages {...sx(shared.iconXs)} />,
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
      icon: <Sparkles {...sx(shared.iconXs)} />,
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
      icon: <Copy {...sx(shared.iconXs)} />,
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
      icon: <FileText {...sx(shared.iconXs)} />,
      title: ui.cmdOpenCv,
      run: () => go({ page: 'cv' }),
    },
    {
      id: 'action-print',
      group: 'actions',
      icon: <Printer {...sx(shared.iconXs)} />,
      title: ui.cmdPrintCv,
      run: () => {
        go({ page: 'cv' })
        celebrateCvExport('print', lang, toast)
        window.setTimeout(() => window.print(), 420)
      },
    },
  ]

  const items: CommandItem[] = !trimmed
    ? [...pages, ...projectItems, ...noteItems, ...actionItems]
    : [
        ...searchResults.map(
          (result): CommandItem => ({
            id: `result-${result.page}-${result.projectId ?? ''}-${result.noteId ?? ''}-${result.title}`,
            group: 'results',
            icon: <span aria-hidden>{result.pageIcon}</span>,
            title: result.title,
            subtitle: result.subtitle,
            query: result.query,
            run: () =>
              go({
                page: result.page,
                projectId: result.projectId,
                noteId: result.noteId,
              }),
          }),
        ),
        ...actionItems.filter((item) => {
          const q = trimmed.toLowerCase()
          return item.title.toLowerCase().includes(q) || item.subtitle?.toLowerCase().includes(q)
        }),
      ]

  const safeIndex = items.length === 0 ? 0 : Math.min(activeIndex, items.length - 1)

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

  const groupLabel = (group: CommandItem['group']) => {
    if (group === 'pages') return ui.notionSearchPages
    if (group === 'projects') return ui.cmdProjects
    if (group === 'notes') return ui.cmdNotes
    if (group === 'actions') return ui.cmdActions
    return ui.notionSearchPages
  }

  let lastGroup: CommandItem['group'] | null = null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={sx(styles.dialog).className}>
        <DialogTitle className="sr-only">{ui.notionQuickFind}</DialogTitle>
        <div {...sx(styles.searchRow)} role="search">
          <Search {...sx(styles.searchIcon)} aria-hidden />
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
            placeholder={ui.notionSearchHint}
            {...sx(styles.input)}
            role="combobox"
            aria-label={ui.notionQuickFind}
            aria-expanded={true}
            aria-controls="notion-cmd-listbox"
            aria-autocomplete="list"
            aria-activedescendant={items[safeIndex] ? `cmd-${items[safeIndex].id}` : undefined}
          />
          <kbd {...sx(styles.esc)} aria-hidden>
            Esc
          </kbd>
        </div>

        <div ref={listRef} {...sx(styles.list)}>
          {trimmed && items.length === 0 ? (
            <div {...sx(styles.empty)} role="status">
              <div {...sx(styles.emptyIcon)} aria-hidden>
                <SearchX {...sx(shared.iconSm)} strokeWidth={1.75} />
              </div>
              <p {...sx(styles.emptyTitle)}>
                {ui.notionSearchEmptyTitle.replace('{query}', trimmed)}
              </p>
              <p {...sx(styles.emptyBody)}>{ui.notionSearchEmptyBody}</p>
            </div>
          ) : (
            <ul
              id="notion-cmd-listbox"
              role="listbox"
              aria-label={ui.notionQuickFind}
              {...sx(styles.results)}
            >
              {items.map((item, index) => {
                const showHeading = item.group !== lastGroup
                lastGroup = item.group
                const selected = index === safeIndex
                return (
                  <li key={item.id} role="presentation">
                    {showHeading && !trimmed ? (
                      <p {...sx(styles.groupLabel)} role="presentation">
                        {groupLabel(item.group)}
                      </p>
                    ) : null}
                    <button
                      type="button"
                      id={`cmd-${item.id}`}
                      role="option"
                      aria-selected={selected}
                      data-cmd-index={index}
                      data-active={selected ? 'true' : undefined}
                      {...sx(
                        styles.item,
                        'notion-cmd-item',
                        selected ? styles.itemSelected : styles.itemIdle,
                      )}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => item.run()}
                    >
                      <span {...sx(styles.itemIcon)} aria-hidden>
                        {item.icon}
                      </span>
                      <span {...sx(styles.itemBody)}>
                        <span {...sx(styles.itemTitle)}>
                          <HighlightedText text={item.title} query={item.query} />
                        </span>
                        {item.subtitle ? (
                          <span {...sx(styles.itemSubtitle)}>
                            <HighlightedText text={item.subtitle} query={item.query} />
                          </span>
                        ) : null}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}

          {!trimmed ? (
            <p {...sx(styles.hint)} id="notion-cmd-hint">
              {ui.notionSearchIntro}
            </p>
          ) : null}
        </div>
      </DialogContent>
    </Dialog>
  )
}
