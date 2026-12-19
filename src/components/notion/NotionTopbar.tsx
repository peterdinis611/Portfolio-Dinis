'use client'

import { Menu, PanelLeft, Search, Sparkles } from '@/components/icons/pulso'
import { ThemeToggleIcon } from '@/components/icons/ThemeToggleIcon'
import { Button } from '@/components/ui/button'
import { type Lang, type Theme, translations } from '@/i18n/translations'
import type { PortfolioRoute } from '@/lib/portfolio-route'
import { pageHref } from '@/lib/portfolio-route'
import { cn } from '@/lib/utils'
import { routeToVaultLabel } from '@/lib/vault-path'
import type { AnimationsPref } from '@/machines/settingsMachine'
import { NotionLink } from './NotionLink'
import { getNotionPages } from './nav'
import { ProjectIcon } from './ProjectIcon'

type NotionTopbarProps = {
  lang: Lang
  theme: Theme
  animations: AnimationsPref
  route: PortfolioRoute
  sidebarCollapsed?: boolean
  onMenu: () => void
  onOpenSidebar?: () => void
  onOpenSearch: () => void
  onLang: (lang: Lang) => void
  onTheme: () => void
  onAnimations: () => void
}

export function NotionTopbar({
  lang,
  theme,
  animations,
  route,
  sidebarCollapsed = false,
  onMenu,
  onOpenSidebar,
  onOpenSearch,
  onLang,
  onTheme,
  onAnimations,
}: NotionTopbarProps) {
  const ui = translations[lang].ui
  const pageLabel = routeToVaultLabel(route, lang)
  const pageEmoji = getNotionPages(lang).find((page) => page.id === route.page)?.icon ?? '📄'
  const animationsOn = animations === 'on'

  return (
    <header className="notion-topbar">
      <div className="flex min-w-0 items-center gap-0.5">
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 shrink-0 rounded-[4px] text-muted-foreground hover:bg-[rgba(55,53,47,0.08)] hover:text-foreground md:hidden dark:hover:bg-[rgba(255,255,255,0.055)]"
          onClick={onMenu}
          aria-label={ui.notionMenu}
          aria-haspopup="dialog"
        >
          <Menu className="h-4 w-4" aria-hidden />
        </Button>

        {sidebarCollapsed && onOpenSidebar ? (
          <Button
            variant="ghost"
            size="icon"
            className="hidden h-7 w-7 shrink-0 rounded-[4px] text-muted-foreground hover:bg-[rgba(55,53,47,0.08)] hover:text-foreground md:inline-flex dark:hover:bg-[rgba(255,255,255,0.055)]"
            onClick={onOpenSidebar}
            aria-label={ui.notionOpenSidebar}
            title={`${ui.notionOpenSidebar} (⌘\\)`}
          >
            <PanelLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden />
          </Button>
        ) : null}

        <nav aria-label={ui.notionBreadcrumb}>
          <ol className="flex min-w-0 items-center gap-1 text-[14px]">
            <li className="hidden min-w-0 sm:block">
              <NotionLink
                href={pageHref(lang, 'about')}
                className="max-w-[10rem] truncate rounded-[4px] px-1.5 py-0.5 text-muted-foreground transition-colors hover:bg-[rgba(55,53,47,0.08)] hover:text-foreground dark:hover:bg-[rgba(255,255,255,0.055)]"
              >
                {ui.notionWorkspace}
              </NotionLink>
            </li>
            <li
              className="hidden px-0.5 text-[rgba(55,53,47,0.35)] sm:list-item dark:text-[rgba(255,255,255,0.3)]"
              aria-hidden
            >
              /
            </li>
            <li className="inline-flex min-w-0 items-center gap-1.5 truncate rounded-[4px] px-1.5 py-0.5 text-muted-foreground">
              <span aria-current="page" className="inline-flex min-w-0 items-center gap-1.5 truncate">
                {route.projectId ? (
                  <ProjectIcon projectId={route.projectId} size="xs" />
                ) : (
                  <span className="shrink-0 text-[14px] leading-none" aria-hidden>
                    {pageEmoji}
                  </span>
                )}
                <span className="truncate">{pageLabel}</span>
              </span>
            </li>
          </ol>
        </nav>
      </div>

      <div className="flex items-center gap-0.5" role="toolbar" aria-label={ui.notionToolbar}>
        <button
          type="button"
          className="notion-topbar-find"
          onClick={onOpenSearch}
          aria-label={ui.notionQuickFind}
          aria-haspopup="dialog"
          title={`${ui.notionQuickFind} (⌘K)`}
        >
          <Search className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden />
          <span className="hidden max-w-[7rem] truncate sm:inline">{ui.notionQuickFind}</span>
          <kbd className="notion-topbar-find__kbd" aria-hidden>
            ⌘K
          </kbd>
        </button>

        <div
          className="mx-0.5 flex items-center"
          role="group"
          aria-label={ui.notionLang}
        >
          {(['sk', 'en'] as const).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => onLang(code)}
              className={cn(
                'h-7 rounded-[4px] px-1.5 text-[12px] font-medium transition-colors',
                lang === code
                  ? 'bg-[rgba(55,53,47,0.08)] text-foreground dark:bg-[rgba(255,255,255,0.08)]'
                  : 'text-muted-foreground hover:bg-[rgba(55,53,47,0.06)] hover:text-foreground dark:hover:bg-[rgba(255,255,255,0.055)]',
              )}
              aria-pressed={lang === code}
              lang={code}
            >
              {code === 'sk' ? ui.langSk : ui.langEn}
            </button>
          ))}
        </div>

        <button
          type="button"
          className={cn(
            'inline-flex h-7 items-center gap-1.5 rounded-[6px] border px-2 text-[12px] font-medium transition-colors',
            animationsOn
              ? 'border-[color-mix(in_srgb,var(--primary)_40%,transparent)] bg-[color-mix(in_srgb,var(--primary)_14%,transparent)] text-[var(--primary)] hover:bg-[color-mix(in_srgb,var(--primary)_22%,transparent)]'
              : 'border-border bg-transparent text-muted-foreground hover:bg-[rgba(55,53,47,0.06)] hover:text-foreground dark:hover:bg-[rgba(255,255,255,0.055)]',
          )}
          onClick={onAnimations}
          aria-label={animationsOn ? ui.animationsOff : ui.animationsOn}
          aria-pressed={animationsOn}
          title={animationsOn ? ui.animationsOff : ui.animationsOn}
        >
          <Sparkles className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden />
          <span className="hidden whitespace-nowrap sm:inline">
            {animationsOn ? ui.animationsLabelOn : ui.animationsLabelOff}
          </span>
        </button>

        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 rounded-[4px] text-muted-foreground hover:bg-[rgba(55,53,47,0.08)] hover:text-foreground dark:hover:bg-[rgba(255,255,255,0.055)]"
          onClick={onTheme}
          aria-label={theme === 'dark' ? ui.themeLight : ui.themeDark}
          aria-pressed={theme === 'dark'}
        >
          <ThemeToggleIcon theme={theme} />
        </Button>
      </div>
    </header>
  )
}
