'use client'

import { usePathname } from 'next/navigation'
import { NotionPageView } from '@/components/notion/NotionPageView'
import { StreamingShell } from '@/components/streaming/StreamingShell'
import { parsePortfolioRoute, stripLocaleFromPath } from '@/lib/portfolio-route'

/** Live streaming shell driven by the Storybook pathname mock. */
export function PortfolioStoryApp() {
  const pathname = usePathname()
  const { locale } = stripLocaleFromPath(pathname)
  const route = parsePortfolioRoute(pathname)

  return (
    <div style={{ height: '100dvh', overflow: 'hidden' }}>
      <StreamingShell locale={locale}>
        <NotionPageView lang={locale} route={route} />
      </StreamingShell>
    </div>
  )
}
