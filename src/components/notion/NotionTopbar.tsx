'use client'

import * as stylex from '@stylexjs/stylex'
import { Menu, PanelLeft, Search, Sparkles } from '@/components/icons/pulso'
import { ThemeToggleIcon } from '@/components/icons/ThemeToggleIcon'
import { Button } from '@/components/ui/button'
import { type Lang, type Theme, translations } from '@/i18n/translations'
import type { PortfolioRoute } from '@/lib/portfolio-route'
import { pageHref } from '@/lib/portfolio-route'
import { sx } from '@/lib/sx'
import { routeToVaultLabel } from '@/lib/vault-path'
import type { AnimationsPref } from '@/machines/settingsMachine'
import { shared } from '@/styles/shared.stylex'
import { colors } from '@/styles/tokens.stylex'
import { NotionLink } from './NotionLink'
import { getNotionPages } from './nav'
import { ProjectIcon } from './ProjectIcon'

const styles = stylex.create({
  cluster: {
    display: 'flex',
    minWidth: 0,
    alignItems: 'center',
    gap: '0.125rem',
  },
  iconBtn: {
    height: '1.75rem',
    width: '1.75rem',
    flexShrink: 0,
    borderRadius: 4,
    color: {
      default: colors.mutedForeground,
      ':hover': colors.foreground,
    },
    backgroundColor: {
      default: 'transparent',
      ':hover': 'rgba(55,53,47,0.08)',
    },
  },
  iconBtnDark: {
    backgroundColor: {
      default: null,
      [stylex.when.ancestor('[class~="dark"]')]: {
        default: null,
        ':hover': 'rgba(255,255,255,0.055)',
      },
    },
  },
  menuBtn: {
    display: {
      default: 'inline-flex',
      '@media (min-width: 768px)': 'none',
    },
  },
  sidebarOpenBtn: {
    display: {
      default: 'none',
      '@media (min-width: 768px)': 'inline-flex',
    },
  },
  crumbs: {
    display: 'flex',
    minWidth: 0,
    alignItems: 'center',
    gap: '0.25rem',
    fontSize: 14,
  },
  crumbHome: {
    display: {
      default: 'none',
      '@media (min-width: 640px)': 'block',
    },
    minWidth: 0,
  },
  crumbHomeLink: {
    maxWidth: '10rem',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    borderRadius: 4,
    paddingInline: '0.375rem',
    paddingBlock: '0.125rem',
    color: {
      default: colors.mutedForeground,
      ':hover': colors.foreground,
    },
    backgroundColor: {
      default: 'transparent',
      ':hover': 'rgba(55,53,47,0.08)',
    },
    transitionProperty: 'color, background-color, border-color',
    transitionDuration: '150ms',
  },
  crumbHomeLinkDark: {
    backgroundColor: {
      default: null,
      [stylex.when.ancestor('[class~="dark"]')]: {
        default: null,
        ':hover': 'rgba(255,255,255,0.055)',
      },
    },
  },
  crumbSep: {
    display: {
      default: 'none',
      '@media (min-width: 640px)': 'list-item',
    },
    paddingInline: '0.125rem',
    color: {
      default: 'rgba(55,53,47,0.35)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.3)',
    },
  },
  crumbCurrent: {
    display: 'inline-flex',
    minWidth: 0,
    alignItems: 'center',
    gap: '0.375rem',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    borderRadius: 4,
    paddingInline: '0.375rem',
    paddingBlock: '0.125rem',
    color: colors.mutedForeground,
  },
  crumbCurrentInner: {
    display: 'inline-flex',
    minWidth: 0,
    alignItems: 'center',
    gap: '0.375rem',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  crumbEmoji: {
    flexShrink: 0,
    fontSize: 14,
    lineHeight: 1,
  },
  truncate: {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  toolbar: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.125rem',
  },
  findLabel: {
    display: {
      default: 'none',
      '@media (min-width: 640px)': 'inline',
    },
    maxWidth: '7rem',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  langGroup: {
    marginInline: '0.125rem',
    display: 'flex',
    alignItems: 'center',
  },
  langBtn: {
    height: '1.75rem',
    borderRadius: 4,
    paddingInline: '0.375rem',
    fontSize: 12,
    fontWeight: 500,
    transitionProperty: 'color, background-color, border-color',
    transitionDuration: '150ms',
  },
  langBtnActive: {
    backgroundColor: {
      default: 'rgba(55,53,47,0.08)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.08)',
    },
    color: colors.foreground,
  },
  langBtnIdle: {
    color: {
      default: colors.mutedForeground,
      ':hover': colors.foreground,
    },
    backgroundColor: {
      default: 'transparent',
      ':hover': 'rgba(55,53,47,0.06)',
    },
  },
  langBtnIdleDark: {
    backgroundColor: {
      default: null,
      [stylex.when.ancestor('[class~="dark"]')]: {
        default: null,
        ':hover': 'rgba(255,255,255,0.055)',
      },
    },
  },
  animBtn: {
    display: 'inline-flex',
    height: '1.75rem',
    alignItems: 'center',
    gap: '0.375rem',
    borderRadius: 6,
    borderWidth: 1,
    borderStyle: 'solid',
    paddingInline: '0.5rem',
    fontSize: 12,
    fontWeight: 500,
    transitionProperty: 'color, background-color, border-color',
    transitionDuration: '150ms',
  },
  animOn: {
    borderColor: 'color-mix(in srgb, var(--primary) 40%, transparent)',
    backgroundColor: {
      default: 'color-mix(in srgb, var(--primary) 14%, transparent)',
      ':hover': 'color-mix(in srgb, var(--primary) 22%, transparent)',
    },
    color: 'var(--primary)',
  },
  animOff: {
    borderColor: colors.border,
    backgroundColor: {
      default: 'transparent',
      ':hover': 'rgba(55,53,47,0.06)',
    },
    color: {
      default: colors.mutedForeground,
      ':hover': colors.foreground,
    },
  },
  animOffDark: {
    backgroundColor: {
      default: null,
      [stylex.when.ancestor('[class~="dark"]')]: {
        default: null,
        ':hover': 'rgba(255,255,255,0.055)',
      },
    },
  },
  animLabel: {
    display: {
      default: 'none',
      '@media (min-width: 640px)': 'inline',
    },
    whiteSpace: 'nowrap',
  },
})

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
  const iconBtnClass = sx(styles.iconBtn, styles.iconBtnDark).className
  const homeLink = sx(styles.crumbHomeLink, styles.crumbHomeLinkDark)

  return (
    <header className="notion-topbar">
      <div {...sx(styles.cluster)}>
        <Button
          variant="ghost"
          size="icon"
          className={sx(styles.iconBtn, styles.iconBtnDark, styles.menuBtn).className}
          onClick={onMenu}
          aria-label={ui.notionMenu}
          aria-haspopup="dialog"
        >
          <Menu {...sx(shared.iconSm)} aria-hidden />
        </Button>

        {sidebarCollapsed && onOpenSidebar ? (
          <Button
            variant="ghost"
            size="icon"
            className={sx(styles.iconBtn, styles.iconBtnDark, styles.sidebarOpenBtn).className}
            onClick={onOpenSidebar}
            aria-label={ui.notionOpenSidebar}
            title={`${ui.notionOpenSidebar} (⌘\\)`}
          >
            <PanelLeft {...sx(shared.iconSm)} strokeWidth={1.75} aria-hidden />
          </Button>
        ) : null}

        <nav aria-label={ui.notionBreadcrumb}>
          <ol {...sx(styles.crumbs)}>
            <li {...sx(styles.crumbHome)}>
              <NotionLink
                href={pageHref(lang, 'about')}
                className={homeLink.className}
                style={homeLink.style}
              >
                {ui.notionWorkspace}
              </NotionLink>
            </li>
            <li {...sx(styles.crumbSep)} aria-hidden>
              /
            </li>
            <li {...sx(styles.crumbCurrent)}>
              <span aria-current="page" {...sx(styles.crumbCurrentInner)}>
                {route.projectId ? (
                  <ProjectIcon projectId={route.projectId} size="xs" />
                ) : (
                  <span {...sx(styles.crumbEmoji)} aria-hidden>
                    {pageEmoji}
                  </span>
                )}
                <span {...sx(styles.truncate)}>{pageLabel}</span>
              </span>
            </li>
          </ol>
        </nav>
      </div>

      <div {...sx(styles.toolbar)} role="toolbar" aria-label={ui.notionToolbar}>
        <button
          type="button"
          className="notion-topbar-find"
          onClick={onOpenSearch}
          aria-label={ui.notionQuickFind}
          aria-haspopup="dialog"
          title={`${ui.notionQuickFind} (⌘K)`}
        >
          <Search {...sx(shared.iconXs, shared.shrink0)} strokeWidth={2} aria-hidden />
          <span {...sx(styles.findLabel)}>{ui.notionQuickFind}</span>
          <kbd className="notion-topbar-find__kbd" aria-hidden>
            ⌘K
          </kbd>
        </button>

        <div {...sx(styles.langGroup)} role="group" aria-label={ui.notionLang}>
          {(['sk', 'en'] as const).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => onLang(code)}
              {...sx(
                styles.langBtn,
                lang === code ? styles.langBtnActive : [styles.langBtnIdle, styles.langBtnIdleDark],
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
          {...sx(
            styles.animBtn,
            animationsOn ? styles.animOn : [styles.animOff, styles.animOffDark],
          )}
          onClick={onAnimations}
          aria-label={animationsOn ? ui.animationsOff : ui.animationsOn}
          aria-pressed={animationsOn}
          title={animationsOn ? ui.animationsOff : ui.animationsOn}
        >
          <Sparkles {...sx(shared.iconXs, shared.shrink0)} strokeWidth={2} aria-hidden />
          <span {...sx(styles.animLabel)}>
            {animationsOn ? ui.animationsLabelOn : ui.animationsLabelOff}
          </span>
        </button>

        <Button
          variant="ghost"
          size="icon"
          className={iconBtnClass}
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
