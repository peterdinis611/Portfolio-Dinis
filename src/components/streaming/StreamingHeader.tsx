'use client'

import dynamic from 'next/dynamic'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useId, useRef, useState } from 'react'
import { Menu, Moon, Search, Settings, Sparkles, Sun, X } from '@/components/icons/pulso'
import { NotionLink } from '@/components/notion/NotionLink'
import { getNotionPages } from '@/components/notion/nav'
import type { NotionPageId } from '@/components/notion/types'
import { ProfilePhoto } from '@/components/ui/ProfilePhoto'
import { useSettings } from '@/context/AppProviders'
import { profile } from '@/data/portfolio'
import { translations } from '@/i18n/translations'
import type { Locale } from '@/lib/locale'
import { swapLocalePath } from '@/lib/locale'
import { pageHref, parsePortfolioRoute } from '@/lib/portfolio-route'
import { sx } from '@/lib/sx'
import { cn } from '@/lib/utils'
import { shared } from '@/styles/shared.stylex'

const ProfileDialog = dynamic(() => import('./ProfileDialog').then((mod) => mod.ProfileDialog), {
  ssr: false,
})

const PRIMARY: NotionPageId[] = ['about', 'projects', 'tech', 'experience', 'notes', 'contact']

const MORE: NotionPageId[] = ['now', 'oss', 'uses', 'cv']

type StreamingHeaderProps = {
  locale: Locale
  menuOpen: boolean
  onMenuOpenChange: (open: boolean) => void
  onOpenSearch: () => void
}

function routeOverlaysHero(pathname: string) {
  const route = parsePortfolioRoute(pathname)
  return route.page === 'about' || Boolean(route.projectId)
}

export function StreamingHeader({
  locale,
  menuOpen,
  onMenuOpenChange,
  onOpenSearch,
}: StreamingHeaderProps) {
  const pathname = usePathname()
  const router = useRouter()
  const route = parsePortfolioRoute(pathname)
  const ui = translations[locale].ui
  const pages = getNotionPages(locale)
  const labelById = Object.fromEntries(pages.map((page) => [page.id, page.label])) as Record<
    string,
    string
  >
  const { theme, animations, toggleTheme, toggleAnimations } = useSettings()
  const [scrolled, setScrolled] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const settingsId = useId()
  const moreId = useId()
  const moreRef = useRef<HTMLDivElement>(null)
  const settingsRef = useRef<HTMLDivElement>(null)
  const overlayHero = routeOverlaysHero(pathname)
  const moreActive = MORE.includes(route.page as NotionPageId)

  useEffect(() => {
    void pathname
    setSettingsOpen(false)
    setMoreOpen(false)
    setProfileOpen(false)
    onMenuOpenChange(false)
  }, [pathname, onMenuOpenChange])

  useEffect(() => {
    const pane = document.getElementById('main-content')
    if (!pane) return
    const onScroll = () => setScrolled(pane.scrollTop > 18)
    onScroll()
    pane.addEventListener('scroll', onScroll, { passive: true })
    return () => pane.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!moreOpen && !settingsOpen && !menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setMoreOpen(false)
      setSettingsOpen(false)
      onMenuOpenChange(false)
    }
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node
      if (moreOpen && moreRef.current && !moreRef.current.contains(target)) setMoreOpen(false)
      if (settingsOpen && settingsRef.current && !settingsRef.current.contains(target)) {
        setSettingsOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointer)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointer)
    }
  }, [menuOpen, moreOpen, onMenuOpenChange, settingsOpen])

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

      <header
        className={cn(
          'streaming-header',
          overlayHero && 'streaming-header--over-hero',
          (scrolled || !overlayHero || menuOpen) && 'streaming-header--solid',
        )}
      >
        <div className="streaming-header__bar">
          <div className="streaming-header__brand">
            <button
              type="button"
              className="streaming-header__avatar"
              aria-label={profile.name}
              aria-haspopup="dialog"
              aria-expanded={profileOpen}
              onClick={() => setProfileOpen(true)}
            >
              <ProfilePhoto className="streaming-header__avatar-img" priority sizes="2rem" />
            </button>
            <NotionLink href={pageHref(locale, 'about')} className="streaming-header__wordmark">
              {profile.name}
            </NotionLink>
          </div>

          <nav className="streaming-header__nav" aria-label={ui.notionSidebar}>
            {PRIMARY.map((id) => {
              const active = isActive(id)
              return (
                <NotionLink
                  key={id}
                  href={pageHref(locale, id)}
                  className={cn(
                    'streaming-header__link',
                    active && 'streaming-header__link--active',
                  )}
                  aria-current={active ? 'page' : undefined}
                >
                  {labelById[id] ?? id}
                </NotionLink>
              )
            })}
            <div className="streaming-header__more" ref={moreRef}>
              <button
                type="button"
                className={cn(
                  'streaming-header__link',
                  'streaming-header__more-btn',
                  (moreActive || moreOpen) && 'streaming-header__link--active',
                )}
                aria-expanded={moreOpen}
                aria-controls={moreId}
                onClick={() => setMoreOpen((open) => !open)}
              >
                {ui.notionMore}
              </button>
              {moreOpen ? (
                <div id={moreId} className="streaming-header__more-menu" role="menu">
                  {MORE.map((id) => {
                    const active = isActive(id)
                    return (
                      <NotionLink
                        key={id}
                        href={pageHref(locale, id)}
                        role="menuitem"
                        className={cn(
                          'streaming-header__more-item',
                          active && 'streaming-header__more-item--active',
                        )}
                        aria-current={active ? 'page' : undefined}
                      >
                        {labelById[id] ?? id}
                      </NotionLink>
                    )
                  })}
                </div>
              ) : null}
            </div>
          </nav>

          <div className="streaming-header__tools">
            <button
              type="button"
              className="streaming-header__icon-btn"
              onClick={onOpenSearch}
              aria-label={`${ui.notionQuickFind} (⌘K)`}
            >
              <Search className="streaming-header__icon" strokeWidth={1.85} aria-hidden />
            </button>

            <fieldset className="streaming-header__langs">
              <legend className="sr-only">{ui.notionLang}</legend>
              {(['sk', 'en'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  lang={code}
                  aria-pressed={locale === code}
                  aria-label={code.toUpperCase()}
                  onClick={() => switchLang(code)}
                  className={cn(
                    'streaming-header__lang',
                    locale === code && 'streaming-header__lang--active',
                  )}
                >
                  {code}
                </button>
              ))}
            </fieldset>

            <div className="streaming-header__settings" ref={settingsRef}>
              <button
                type="button"
                className={cn(
                  'streaming-header__icon-btn',
                  settingsOpen && 'streaming-header__icon-btn--active',
                )}
                aria-label={ui.notionToolbar}
                aria-expanded={settingsOpen}
                aria-controls={settingsId}
                onClick={() => setSettingsOpen((open) => !open)}
              >
                <Settings className="streaming-header__icon" strokeWidth={1.85} aria-hidden />
              </button>
              {settingsOpen ? (
                <div
                  id={settingsId}
                  className="streaming-header__settings-menu"
                  role="dialog"
                  aria-label={ui.notionToolbar}
                >
                  <button
                    type="button"
                    className="streaming-header__settings-row"
                    onClick={toggleTheme}
                  >
                    {theme === 'dark' ? (
                      <Sun {...sx(shared.iconSm)} />
                    ) : (
                      <Moon {...sx(shared.iconSm)} />
                    )}
                    {theme === 'dark' ? ui.themeLight : ui.themeDark}
                  </button>
                  <button
                    type="button"
                    className="streaming-header__settings-row"
                    onClick={toggleAnimations}
                  >
                    <Sparkles {...sx(shared.iconSm)} />
                    {animations === 'on' ? ui.animationsOff : ui.animationsOn}
                  </button>
                </div>
              ) : null}
            </div>

            <button
              type="button"
              className="streaming-header__menu"
              aria-label={menuOpen ? ui.notionCloseSidebar : ui.notionOpenSidebar}
              aria-expanded={menuOpen}
              onClick={() => onMenuOpenChange(!menuOpen)}
            >
              {menuOpen ? (
                <X className="streaming-header__icon" strokeWidth={1.85} aria-hidden />
              ) : (
                <Menu className="streaming-header__icon" strokeWidth={1.85} aria-hidden />
              )}
            </button>
          </div>
        </div>
      </header>
    </>
  )
}
