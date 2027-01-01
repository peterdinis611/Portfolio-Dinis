'use client'

import * as stylex from '@stylexjs/stylex'
import dynamic from 'next/dynamic'
import { usePathname, useRouter } from 'next/navigation'
import { type ReactNode, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { PortfolioErrorBoundary } from '@/components/notion/PortfolioErrorBoundary'
import type { PortfolioError } from '@/components/notion/portfolio-error'
import { RoutePendingProvider, useRoutePending } from '@/components/notion/RoutePending'
import { ScrollToTop } from '@/components/notion/ScrollToTop'
import { PreloadScreen } from '@/components/PreloadScreen'
import { useSettings } from '@/context/AppProviders'
import { translations } from '@/i18n/translations'
import { consumeContinueRestore, paneProgress, snapshotContinue } from '@/lib/continue-browsing'
import type { Locale } from '@/lib/locale'
import { swapLocalePath } from '@/lib/locale'
import { type PortfolioRoute, parsePortfolioRoute, routeToPath } from '@/lib/portfolio-route'
import { sx } from '@/lib/sx'

const styles = stylex.create({
  app: {
    position: 'relative',
    display: 'flex',
    height: '100dvh',
    overflow: 'hidden',
    backgroundColor: 'var(--background)',
  },
  stage: {
    position: 'relative',
    flex: 1,
    overflowY: 'auto',
  },
  smooth: {
    scrollBehavior: 'smooth',
  },
})

import { ContinueBar } from './ContinueBar'
import { StreamingHeader } from './StreamingHeader'
import { StreamingRoutePending } from './StreamingRoutePending'
import { StreamingSidebar } from './StreamingSidebar'
import { StreamingSuspenseFallback } from './StreamingSuspenseFallback'

const StreamingSearchDialog = dynamic(
  () =>
    import('@/components/streaming/StreamingSearchDialog').then((mod) => mod.StreamingSearchDialog),
  { ssr: false },
)

const ErrorPage = dynamic(
  () => import('@/components/notion/pages/ErrorPage').then((mod) => mod.ErrorPage),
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
  const { theme, animations, toggleTheme, toggleAnimations } = useSettings()
  const pathname = usePathname()
  const router = useRouter()
  const { showSpinner, begin: beginPending } = useRoutePending()
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [introDone, setIntroDone] = useState(false)
  const finishIntro = useCallback(() => setIntroDone(true), [])
  const [runtimeError, setRuntimeError] = useState<PortfolioError | null>(null)
  const [errorResetKey, setErrorResetKey] = useState(0)
  const scrollPositions = useRef(new Map<string, number>())
  const isPopNavigation = useRef(false)
  const lastProgress = useRef(0)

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
    const continueProgress = consumeContinueRestore(pathname)
    const y =
      continueProgress != null
        ? continueProgress * Math.max(0, pane.scrollHeight - pane.clientHeight)
        : restore
          ? (scrollPositions.current.get(pathname) ?? 0)
          : 0
    lastProgress.current = continueProgress ?? paneProgress(pane)
    let tries = 0
    let raf = 0
    const applyScroll = () => {
      const max = Math.max(0, pane.scrollHeight - pane.clientHeight)
      if (continueProgress != null && max <= 0 && tries < 12) {
        tries += 1
        raf = window.requestAnimationFrame(applyScroll)
        return
      }
      const nextY = continueProgress != null ? continueProgress * max : y
      pane.scrollTo({ top: nextY, behavior: 'auto' })
      lastProgress.current = continueProgress ?? paneProgress(pane)
      snapshotContinue(pathname, locale, lastProgress.current)
    }
    raf = window.requestAnimationFrame(applyScroll)
    return () => {
      window.cancelAnimationFrame(raf)
      scrollPositions.current.set(pathname, pane.scrollTop)
      snapshotContinue(pathname, locale, lastProgress.current)
    }
  }, [pathname, locale])

  useEffect(() => {
    const pane = document.getElementById('main-content')
    if (!pane) return
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        lastProgress.current = paneProgress(pane)
        snapshotContinue(pathname, locale, lastProgress.current)
      })
    }
    pane.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      pane.removeEventListener('scroll', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [pathname, locale])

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
    <div {...sx(styles.app, 'streaming-app')}>
      <a href="#main-content" className="skip-link">
        {ui.skipToContent}
      </a>

      {!introDone ? <PreloadScreen lang={locale} onDone={finishIntro} /> : null}

      <StreamingHeader
        locale={locale}
        menuOpen={menuOpen}
        onMenuOpenChange={setMenuOpen}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <StreamingSidebar
        locale={locale}
        open={menuOpen}
        onOpenChange={setMenuOpen}
        onOpenSearch={() => setSearchOpen(true)}
      />

      {parsePortfolioRoute(pathname).page === 'about' ? <ContinueBar lang={locale} /> : null}

      {searchOpen ? (
        <StreamingSearchDialog
          lang={locale}
          open={searchOpen}
          onOpenChange={setSearchOpen}
          onNavigate={navigate}
          actions={{
            theme,
            animations,
            onToggleTheme: toggleTheme,
            onToggleLang: () => switchLang(locale === 'sk' ? 'en' : 'sk'),
            onToggleAnimations: toggleAnimations,
          }}
        />
      ) : null}

      <main
        {...sx(styles.stage, animations === 'on' && styles.smooth, 'streaming-stage')}
        id="main-content"
        tabIndex={-1}
        aria-label={ui.notionMain}
        aria-busy={showSpinner || undefined}
      >
        {mainContent}
        <StreamingRoutePending lang={locale} active={showSpinner} />
        <ScrollToTop lang={locale} />
      </main>
    </div>
  )
}
