'use client'

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { PortfolioCursor } from '@/components/PortfolioCursor'
import { ToastProvider } from '@/components/ui/Toast'
import type { Theme } from '@/i18n/translations'
import {
  type AnimationsPref,
  applyAnimations,
  applyTheme,
  persistAnimations,
  persistTheme,
  readStoredAnimations,
  readStoredTheme,
} from '@/lib/settings'

type SettingsContextValue = {
  theme: Theme
  animations: AnimationsPref
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
  setAnimations: (animations: AnimationsPref) => void
  toggleAnimations: () => void
}

const SettingsContext = createContext<SettingsContextValue | null>(null)

export function useSettings(): SettingsContextValue {
  const value = useContext(SettingsContext)
  if (!value) {
    throw new Error('useSettings must be used within AppProviders')
  }
  return value
}

function SettingsProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('dark')
  const [animations, setAnimationsState] = useState<AnimationsPref>('on')

  useEffect(() => {
    const storedTheme = readStoredTheme()
    const storedAnimations = readStoredAnimations()
    setThemeState(storedTheme)
    setAnimationsState(storedAnimations)
    applyTheme(storedTheme)
    applyAnimations(storedAnimations)
  }, [])

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next)
    persistTheme(next)
  }, [])

  const toggleTheme = useCallback(() => {
    setThemeState((current) => {
      const next = current === 'dark' ? 'light' : 'dark'
      persistTheme(next)
      return next
    })
  }, [])

  const setAnimations = useCallback((next: AnimationsPref) => {
    setAnimationsState(next)
    persistAnimations(next)
  }, [])

  const toggleAnimations = useCallback(() => {
    setAnimationsState((current) => {
      const next = current === 'on' ? 'off' : 'on'
      persistAnimations(next)
      return next
    })
  }, [])

  const value = useMemo(
    () => ({
      theme,
      animations,
      setTheme,
      toggleTheme,
      setAnimations,
      toggleAnimations,
    }),
    [theme, animations, setTheme, toggleTheme, setAnimations, toggleAnimations],
  )

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

/** Custom cursor is non-critical — mount after idle / fine pointer only. */
function DeferredPortfolioCursor() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (!window.matchMedia('(pointer: fine)').matches) return

    const enable = () => setReady(true)
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(enable, { timeout: 2000 })
      return () => window.cancelIdleCallback(id)
    }
    const timer = setTimeout(enable, 1)
    return () => clearTimeout(timer)
  }, [])

  if (!ready) return null
  return <PortfolioCursor />
}

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <SettingsProvider>
      <ToastProvider>
        <DeferredPortfolioCursor />
        {children}
      </ToastProvider>
    </SettingsProvider>
  )
}
