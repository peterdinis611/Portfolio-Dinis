import { getNotionPages } from '@/components/notion/nav'
import { getNote } from '@/data/notes'
import type { Locale } from '@/lib/locale'
import { getProjectName, type PortfolioRoute, parsePortfolioRoute } from '@/lib/portfolio-route'

export const CONTINUE_STORAGE_KEY = 'pixel-portfolio:continue:v1'
export const CONTINUE_RESTORE_KEY = 'pixel-portfolio:continue-restore:v1'

export type ContinueKind = 'project' | 'note' | 'page'

export type ContinueItem = {
  href: string
  title: string
  kind: ContinueKind
  progress: number
  at: number
}

function canUseStorage() {
  return typeof window !== 'undefined'
}

export function continueFromRoute(
  href: string,
  route: PortfolioRoute,
  locale: Locale,
  progress: number,
): ContinueItem | null {
  if (route.page === 'about' || route.page === 'not-found' || route.page === 'error') {
    return null
  }

  if (route.projectId) {
    const title = getProjectName(route.projectId)
    if (!title) return null
    return { href, title, kind: 'project', progress, at: Date.now() }
  }

  if (route.noteId) {
    const note = getNote(route.noteId)
    if (!note) return null
    return { href, title: note.title[locale], kind: 'note', progress, at: Date.now() }
  }

  const pages = getNotionPages(locale)
  const label = pages.find((page) => page.id === route.page)?.label
  if (!label) return null
  return { href, title: label, kind: 'page', progress, at: Date.now() }
}

export function readContinue(): ContinueItem | null {
  if (!canUseStorage()) return null
  try {
    const raw = window.localStorage.getItem(CONTINUE_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as ContinueItem
    if (!parsed?.href || !parsed?.title) return null
    return {
      href: parsed.href,
      title: parsed.title,
      kind: parsed.kind ?? 'page',
      progress: Number.isFinite(parsed.progress) ? Math.min(1, Math.max(0, parsed.progress)) : 0,
      at: parsed.at ?? 0,
    }
  } catch {
    return null
  }
}

export function writeContinue(item: ContinueItem) {
  if (!canUseStorage()) return
  try {
    window.localStorage.setItem(CONTINUE_STORAGE_KEY, JSON.stringify(item))
    window.dispatchEvent(new Event('portfolio:continue'))
  } catch {
    /* private mode */
  }
}

export function snapshotContinue(pathname: string, locale: Locale, progress: number) {
  const route = parsePortfolioRoute(pathname)
  const item = continueFromRoute(pathname, route, locale, progress)
  if (item) writeContinue(item)
  return item
}

export function requestContinueRestore(href: string, progress: number) {
  if (!canUseStorage()) return
  try {
    window.sessionStorage.setItem(
      CONTINUE_RESTORE_KEY,
      JSON.stringify({ href, progress: Math.min(1, Math.max(0, progress)) }),
    )
  } catch {
    /* ignore */
  }
}

export function consumeContinueRestore(pathname: string): number | null {
  if (!canUseStorage()) return null
  try {
    const raw = window.sessionStorage.getItem(CONTINUE_RESTORE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as { href?: string; progress?: number }
    if (parsed.href !== pathname) return null
    window.sessionStorage.removeItem(CONTINUE_RESTORE_KEY)
    const progress = Number(parsed.progress)
    return Number.isFinite(progress) ? Math.min(1, Math.max(0, progress)) : 0
  } catch {
    return null
  }
}

export function paneProgress(pane: HTMLElement | null) {
  if (!pane) return 0
  const max = pane.scrollHeight - pane.clientHeight
  if (max <= 0) return 0
  return Math.min(1, Math.max(0, pane.scrollTop / max))
}
