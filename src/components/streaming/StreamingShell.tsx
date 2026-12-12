'use client'

import dynamic from 'next/dynamic'
import { usePathname, useRouter } from 'next/navigation'
import { type ReactNode, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { PortfolioErrorBoundary } from '@/components/notion/PortfolioErrorBoundary'
import { ErrorPage } from '@/components/notion/pages/ErrorPage'
import type { PortfolioError } from '@/components/notion/portfolio-error'
import { RoutePendingProvider, useRoutePending } from '@/components/notion/RoutePending'
import { ScrollToTop } from '@/components/notion/ScrollToTop'
import { PreloadScreen } from '@/components/PreloadScreen'
import { SettingsContext } from '@/context/AppProviders'
import { translations } from '@/i18n/translations'
import type { Locale } from '@/lib/locale'
import { swapLocalePath } from '@/lib/locale'
import { type PortfolioRoute, parsePortfolioRoute, routeToPath } from '@/lib/portfolio-route'
import { cn } from '@/lib/utils'
import { StreamingRoutePending } from './StreamingRoutePending'
import { StreamingSidebar } from './StreamingSidebar'
import { StreamingSuspenseFallback } from './StreamingSuspenseFallback'

const StreamingSearchDialog = dynamic(
  () =>
    import('@/components/streaming/StreamingSearchDialog').then((mod) => mod.StreamingSearchDialog),
  { ssr: false },
)

type StreamingShellProps = {
  locale: Locale
  children: ReactNode
}

export function StreamingShell({ locale, children }: StreamingShellProps) {
  return (
    <RoutePendingProvider>
      <StreamingShellInner locale={locale}>{children}</StreamingShellInner>
    </RoutePendingProvider>
  )
}

function StreamingShellInner({ locale, children }: StreamingShellProps) {
  const settingsActor = SettingsContext.useActorRef()
  const theme = SettingsContext.useSelector((s) => s.context.theme)
  const animations = SettingsContext.useSelector((s) => s.context.animations)
  const pathname = usePathname()
  const router = useRouter()
  const { showSpinner, begin: beginPending } = useRoutePending()
  const [searchOpen, setSearchOpen] = useState(false)
  const [introDone, setIntroDone] = useState(false)
  const [runtimeError, setRuntimeError] = useState<PortfolioError | null>(null)
  const [errorResetKey, setErrorResetKey] = useState(0)
  const scrollPositions = useRef(new Map<string, number>())
  const isPopNavigation = useRef(false)

  useEffect(() => {
    const onPopState = () => {
      isPopNavigation.current = true
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    setRuntimeError(null)
    setErrorResetKey((key) => key + 1)
    const pane = document.getElementById('main-content')
    if (!pane) return
    const restore = isPopNavigation.current
    isPopNavigation.current = false
    const y = restore ? (scrollPositions.current.get(pathname) ?? 0) : 0
    requestAnimationFrame(() => {
      pane.scrollTo({ top: y, behavior: 'auto' })
    })
    return () => {
      scrollPositions.current.set(pathname, pane.scrollTop)
    }
  }, [pathname])

  useEffect(() => {
    if (typeof window === 'undefined') return
    const hashPath = window.location.hash.replace(/^#\/?/, '').trim()
    if (!hashPath) return
    const hashRoute = parsePortfolioRoute(`/${locale}/${hashPath}`)
    const target = routeToPath(
      locale,
      hashRoute.page === 'not-found' ? { page: 'about' } : hashRoute,
    )
    router.replace(target)
  }, [locale, router])

  const navigate = useCallback(
    (next: PortfolioRoute) => {
      setRuntimeError(null)
      beginPending()
      router.push(routeToPath(locale, next))
    },
    [beginPending, locale, router],
  )

  const switchLang = useCallback(
    (next: Locale) => {
      beginPending()
      router.replace(swapLocalePath(pathname, next))
    },
    [beginPending, pathname, router],
  )

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen((open) => !open)
      }
    }
    const onOpenSearch = () => setSearchOpen(true)
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('portfolio:open-search', onOpenSearch)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('portfolio:open-search', onOpenSearch)
    }
  }, [])

  const ui = translations[locale].ui
  const mainContent = runtimeError ? (
    <ErrorPage
      lang={locale}
      error={runtimeError}
      onRetry={() => {
        setRuntimeError(null)
        setErrorResetKey((k) => k + 1)
      }}
    />
  ) : (
    <PortfolioErrorBoundary resetKey={errorResetKey} onError={(error) => setRuntimeError(error)}>
      <Suspense fallback={<StreamingSuspenseFallback lang={locale} />}>{children}</Suspense>
    </PortfolioErrorBoundary>
  )

  return (
    <div className="streaming-app relative flex h-dvh overflow-hidden bg-background">
      <a href="#main-content" className="skip-link">
        {ui.skipToContent}
      </a>

      {!introDone ? <PreloadScreen lang={locale} onDone={() => setIntroDone(true)} /> : null}

      <StreamingSidebar locale={locale} onOpenSearch={() => setSearchOpen(true)} />

      {searchOpen ? (
        <StreamingSearchDialog
          lang={locale}
          open={searchOpen}
          onOpenChange={setSearchOpen}
          onNavigate={navigate}
          actions={{
            theme,
            animations,
            onToggleTheme: () => settingsActor.send({ type: 'TOGGLE_THEME' }),
            onToggleLang: () => switchLang(locale === 'sk' ? 'en' : 'sk'),
            onToggleAnimations: () => settingsActor.send({ type: 'TOGGLE_ANIMATIONS' }),
          }}
        />
      ) : null}

      <main
        className={cn(
          'streaming-stage relative flex-1 overflow-y-auto',
          animations === 'on' && 'scroll-smooth',
        )}
        id="main-content"
        tabIndex={-1}
        aria-label={ui.notionMain}
        aria-busy={showSpinner || undefined}
      >
        {mainContent}
        <StreamingRoutePending lang={locale} active={showSpinner} />
        <ScrollToTop lang={locale} className="left-4 z-20 sm:left-6" />
      </main>
    </div>
  )
}
