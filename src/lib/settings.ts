import type { Theme } from '@/i18n/translations'

export type AnimationsPref = 'on' | 'off'

export function loadSetting<T extends string>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try {
    const value = localStorage.getItem(key)
    if (value) return value as T
  } catch {
    /* ignore */
  }
  return fallback
}

export function applyTheme(theme: Theme) {
  if (typeof document === 'undefined') return
  document.documentElement.dataset.theme = theme
  document.documentElement.classList.toggle('dark', theme === 'dark')
  try {
    document.cookie = `portfolio-theme=${theme};path=/;max-age=31536000;samesite=lax`
  } catch {
    /* ignore */
  }
}

export function applyAnimations(animations: AnimationsPref) {
  if (typeof document === 'undefined') return
  document.documentElement.dataset.animations = animations
}

export function readStoredTheme(): Theme {
  return loadSetting<Theme>('portfolio-theme', 'dark')
}

export function readStoredAnimations(): AnimationsPref {
  return loadSetting<AnimationsPref>('portfolio-animations', 'on')
}

export function persistTheme(theme: Theme) {
  try {
    localStorage.setItem('portfolio-theme', theme)
  } catch {
    /* ignore */
  }
  applyTheme(theme)
}

export function persistAnimations(animations: AnimationsPref) {
  try {
    localStorage.setItem('portfolio-animations', animations)
  } catch {
    /* ignore */
  }
  applyAnimations(animations)
}
