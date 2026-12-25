'use client'

import dynamic from 'next/dynamic'
import { usePathname, useRouter } from 'next/navigation'
import { type ReactNode, useEffect, useState } from 'react'
import {
  Briefcase,
  Code2,
  FileText,
  Home,
  Moon,
  NotebookPen,
  Rocket,
  Search,
  Settings,
  Sparkles,
  Sun,
  X,
} from '@/components/icons/pulso'
import { NotionLink } from '@/components/notion/NotionLink'
import { getNotionPages } from '@/components/notion/nav'
import type { NotionPageId } from '@/components/notion/types'
import { ProfilePhoto } from '@/components/ui/ProfilePhoto'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { SettingsContext } from '@/context/AppProviders'
import { profile } from '@/data/portfolio'
import { translations } from '@/i18n/translations'
import type { Locale } from '@/lib/locale'
import { swapLocalePath } from '@/lib/locale'
import { pageHref, parsePortfolioRoute } from '@/lib/portfolio-route'
import { cn } from '@/lib/utils'
import * as stylex from '@stylexjs/stylex'
import { sx } from '@/lib/sx'
import { shared } from '@/styles/shared.stylex'

const styles = stylex.create({
  drawerList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
  },
  drawerLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    borderRadius: '0.75rem',
    paddingInline: '0.75rem',
    paddingBlock: '0.625rem',
    fontSize: 15,
    color: {
      default: 'rgba(255,255,255,0.85)',
      ':hover': '#fff',
    },
    backgroundColor: {
      default: 'transparent',
      ':hover': 'rgba(255,255,255,0.1)',
    },
  },
  drawerSearch: {
    marginTop: '0.75rem',
    display: 'flex',
    width: '100%',
    alignItems: 'center',
    gap: '0.75rem',
    borderRadius: '0.75rem',
    paddingInline: '0.75rem',
    paddingBlock: '0.625rem',
    fontSize: 15,
    color: 'rgba(255,255,255,0.85)',
    backgroundColor: {
      default: 'transparent',
      ':hover': 'rgba(255,255,255,0.1)',
    },
  },
  langs: {
    marginTop: '1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    borderWidth: 0,
    padding: 0,
  },
  lang: {
    borderRadius: 999,
    paddingInline: '0.875rem',
    paddingBlock: '0.375rem',
    fontSize: 12,
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  langIdle: {
    backgroundColor: {
      default: 'rgba(255,255,255,0.1)',
      ':hover': 'rgba(255,255,255,0.15)',
    },
    color: {
      default: 'rgba(255,255,255,0.7)',
      ':hover': '#fff',
    },
  },
  langActive: {
    backgroundColor: '#fff',
    color: '#040714',
  },
  settingsLang: {
    borderRadius: 999,
    paddingInline: '0.75rem',
    paddingBlock: '0.25rem',
    fontSize: 11,
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  settingsLangIdle: {
    color: {
      default: 'rgba(255,255,255,0.55)',
      ':hover': '#fff',
    },
  },
  avatar: {
    height: '2rem',
    width: '2rem',
    overflow: 'hidden',
    borderRadius: 999,
  },
})

const ProfileDialog = dynamic(() => import('./ProfileDialog').then((mod) => mod.ProfileDialog), {
  ssr: false,
})

function RailTooltip({
  label,
  children,
  side = 'right',
}: {
  label: string
  children: ReactNode
  side?: 'right' | 'top' | 'bottom' | 'left'
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side={side}>{label}</TooltipContent>
    </Tooltip>
  )
}

const RAIL: Array<{ id: NotionPageId; icon: typeof Home }> = [
  { id: 'about', icon: Home },
  { id: 'projects', icon: Rocket },
  { id: 'tech', icon: Code2 },
  { id: 'experience', icon: Briefcase },
  { id: 'notes', icon: NotebookPen },
  { id: 'cv', icon: FileText },
]

type StreamingSidebarProps = {
  locale: Locale
  onOpenSearch: () => void
}

export function StreamingSidebar({ locale, onOpenSearch }: StreamingSidebarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const route = parsePortfolioRoute(pathname)
  const ui = translations[locale].ui
  const pages = getNotionPages(locale)
  const labelById = Object.fromEntries(pages.map((p) => [p.id, p.label])) as Record<string, string>
  const theme = SettingsContext.useSelector((s) => s.context.theme)
  const animations = SettingsContext.useSelector((s) => s.context.animations)
  const actor = SettingsContext.useActorRef()
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  useEffect(() => {
    void pathname
    setMobileOpen(false)
    setSettingsOpen(false)
    setProfileOpen(false)
  }, [pathname])

  const switchLang = (next: Locale) => {
    router.replace(swapLocalePath(pathname, next))
  }

  const isActive = (id: NotionPageId) =>
    id === 'about' ? route.page === 'about' : route.page === id

  return (
    <>
      {profileOpen ? (
        <ProfileDialog lang={locale} open={profileOpen} onOpenChange={setProfileOpen} />
      ) : null}

      <TooltipProvider delayDuration={200} skipDelayDuration={120}>
        <aside className="streaming-rail" aria-label={ui.notionPages}>
          <RailTooltip label={profile.name}>
            <button
              type="button"
              className="streaming-rail__avatar"
              aria-label={profile.name}
              aria-haspopup="dialog"
              aria-expanded={profileOpen}
              onClick={() => setProfileOpen(true)}
            >
              <ProfilePhoto className="streaming-rail__avatar-img" priority sizes="2.35rem" />
            </button>
          </RailTooltip>

          <RailTooltip label={`${ui.notionQuickFind} (⌘K)`}>
            <button
              type="button"
              className="streaming-rail__btn"
              onClick={onOpenSearch}
              aria-label={ui.notionQuickFind}
            >
              <Search className="streaming-rail__icon" strokeWidth={1.75} aria-hidden />
            </button>
          </RailTooltip>

          <nav className="streaming-rail__nav">
            {RAIL.map(({ id, icon: Icon }) => {
              const active = isActive(id)
              const label = labelById[id] ?? id
              return (
                <RailTooltip key={id} label={label}>
                  <NotionLink
                    href={pageHref(locale, id)}
                    className={cn('streaming-rail__btn', active && 'streaming-rail__btn--active')}
                    aria-current={active ? 'page' : undefined}
                    aria-label={label}
                  >
                    <Icon className="streaming-rail__icon" strokeWidth={1.75} aria-hidden />
                    <span className="sr-only">{label}</span>
                  </NotionLink>
                </RailTooltip>
              )
            })}
          </nav>

          <div className="streaming-rail__footer">
            <fieldset className="streaming-rail__langs">
              <legend className="sr-only">{ui.notionLang}</legend>
              {(['sk', 'en'] as const).map((code) => (
                <RailTooltip key={code} label={code.toUpperCase()}>
                  <button
                    type="button"
                    lang={code}
                    aria-pressed={locale === code}
                    aria-label={code.toUpperCase()}
                    onClick={() => switchLang(code)}
                    className={cn(
                      'streaming-rail__lang',
                      locale === code && 'streaming-rail__lang--active',
                    )}
                  >
                    {code}
                  </button>
                </RailTooltip>
              ))}
            </fieldset>

            <RailTooltip label={ui.notionMenu}>
              <button
                type="button"
                className={cn('streaming-rail__btn', settingsOpen && 'streaming-rail__btn--active')}
                onClick={() => setSettingsOpen((o) => !o)}
                aria-expanded={settingsOpen}
                aria-label={ui.notionMenu}
              >
                <Settings className="streaming-rail__icon" strokeWidth={1.75} aria-hidden />
              </button>
            </RailTooltip>
          </div>
        </aside>
      </TooltipProvider>

      <button
        type="button"
        className="streaming-rail-mobile-toggle"
        onClick={() => setMobileOpen((o) => !o)}
        aria-expanded={mobileOpen}
        aria-label={ui.notionMenu}
      >
        {mobileOpen ? (
          <X {...sx(shared.iconMd)} aria-hidden />
        ) : (
          <ProfilePhoto className={sx(styles.avatar).className} sizes="2rem" />
        )}
      </button>

      {mobileOpen ? (
        <div className="streaming-rail-drawer">
          <nav aria-label={ui.notionPages}>
            <ul {...sx(styles.drawerList)}>
              {pages.map((page) => (
                <li key={page.id}>
                  <NotionLink href={pageHref(locale, page.id)} {...sx(styles.drawerLink)}>
                    {page.label}
                  </NotionLink>
                </li>
              ))}
            </ul>
            <button
              type="button"
              {...sx(styles.drawerSearch)}
              onClick={() => {
                setMobileOpen(false)
                onOpenSearch()
              }}
            >
              <Search {...sx(shared.iconSm)} aria-hidden />
              {ui.notionQuickFind}
            </button>
            <fieldset {...sx(styles.langs)}>
              <legend className="sr-only">{ui.notionLang}</legend>
              {(['sk', 'en'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  lang={code}
                  aria-pressed={locale === code}
                  onClick={() => {
                    switchLang(code)
                    setMobileOpen(false)
                  }}
                  {...sx(styles.lang, locale === code ? styles.langActive : styles.langIdle)}
                >
                  {code}
                </button>
              ))}
            </fieldset>
          </nav>
        </div>
      ) : null}

      {settingsOpen ? (
        <div className="streaming-rail-settings" role="dialog" aria-label={ui.notionMenu}>
          <button
            type="button"
            className="streaming-rail-settings__row"
            onClick={() => actor.send({ type: 'TOGGLE_THEME' })}
          >
            {theme === 'dark' ? <Sun {...sx(shared.iconSm)} /> : <Moon {...sx(shared.iconSm)} />}
            {theme === 'dark' ? ui.themeLight : ui.themeDark}
          </button>
          <button
            type="button"
            className="streaming-rail-settings__row"
            onClick={() => actor.send({ type: 'TOGGLE_ANIMATIONS' })}
          >
            <Sparkles {...sx(shared.iconSm)} />
            {animations === 'on' ? ui.animationsOff : ui.animationsOn}
          </button>
          <div className="streaming-rail-settings__langs">
            {(['sk', 'en'] as const).map((code) => (
              <button
                key={code}
                type="button"
                lang={code}
                aria-pressed={locale === code}
                onClick={() => switchLang(code)}
                {...sx(
                  styles.settingsLang,
                  locale === code ? styles.langActive : styles.settingsLangIdle,
                )}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </>
  )
}
