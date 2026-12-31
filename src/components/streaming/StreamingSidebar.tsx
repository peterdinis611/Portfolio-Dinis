'use client'

import * as stylex from '@stylexjs/stylex'
import { usePathname, useRouter } from 'next/navigation'
import { Search } from '@/components/icons/pulso'
import { NotionLink } from '@/components/notion/NotionLink'
import { getNotionPages } from '@/components/notion/nav'
import { translations } from '@/i18n/translations'
import type { Locale } from '@/lib/locale'
import { swapLocalePath } from '@/lib/locale'
import { pageHref, parsePortfolioRoute } from '@/lib/portfolio-route'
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
  drawerLinkActive: {
    color: '#fff',
    backgroundColor: 'rgba(255,255,255,0.1)',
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
})

type StreamingSidebarProps = {
  locale: Locale
  open: boolean
  onOpenChange: (open: boolean) => void
  onOpenSearch: () => void
}

export function StreamingSidebar({
  locale,
  open,
  onOpenChange,
  onOpenSearch,
}: StreamingSidebarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const route = parsePortfolioRoute(pathname)
  const ui = translations[locale].ui
  const pages = getNotionPages(locale)

  const switchLang = (next: Locale) => {
    router.replace(swapLocalePath(pathname, next))
  }

  if (!open) return null

  return (
    <div
      className="streaming-rail-drawer"
      role="dialog"
      aria-modal="true"
      aria-label={ui.notionPages}
    >
      <nav aria-label={ui.notionPages}>
        <ul {...sx(styles.drawerList)}>
          {pages.map((page) => {
            const active = page.id === 'about' ? route.page === 'about' : route.page === page.id
            return (
              <li key={page.id}>
                <NotionLink
                  href={pageHref(locale, page.id)}
                  aria-current={active ? 'page' : undefined}
                  {...sx(styles.drawerLink, active && styles.drawerLinkActive)}
                >
                  {page.label}
                </NotionLink>
              </li>
            )
          })}
        </ul>
        <button
          type="button"
          {...sx(styles.drawerSearch)}
          onClick={() => {
            onOpenChange(false)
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
                onOpenChange(false)
              }}
              {...sx(styles.lang, locale === code ? styles.langActive : styles.langIdle)}
            >
              {code}
            </button>
          ))}
        </fieldset>
      </nav>
    </div>
  )
}
