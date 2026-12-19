import { useSyncExternalStore } from 'react'

type Listener = () => void

let pathname = '/en'
let search = ''
let cachedSearch = ''
let cachedParams = new URLSearchParams()
const listeners = new Set<Listener>()

function emit() {
  for (const listener of listeners) listener()
}

function subscribe(listener: Listener) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function splitHref(href: string) {
  const [path, query = ''] = href.split('?')
  return { path: path || '/en', query }
}

export function setMockLocation(nextPath: string, nextSearch = '') {
  pathname = nextPath
  search = nextSearch.startsWith('?') ? nextSearch.slice(1) : nextSearch
  emit()
}

export function getMockPathname() {
  return pathname
}

export function usePathname() {
  return useSyncExternalStore(subscribe, getMockPathname, getMockPathname)
}

function getMockSearchParams() {
  if (search !== cachedSearch) {
    cachedSearch = search
    cachedParams = new URLSearchParams(search)
  }
  return cachedParams
}

export function useSearchParams() {
  return useSyncExternalStore(subscribe, getMockSearchParams, getMockSearchParams)
}

export function useRouter() {
  return {
    push(href: string) {
      const next = splitHref(href)
      setMockLocation(next.path, next.query)
    },
    replace(href: string) {
      const next = splitHref(href)
      setMockLocation(next.path, next.query)
    },
    prefetch() {},
    back() {},
    forward() {},
    refresh() {},
  }
}

export function useParams() {
  return {}
}

export function redirect() {}

export function notFound() {
  throw new Error('notFound() is not available in Storybook')
}
