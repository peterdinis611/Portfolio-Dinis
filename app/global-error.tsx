'use client'

import { useEffect } from 'react'
import { ErrorPage } from '@/components/notion/pages/ErrorPage'
import type { PortfolioError } from '@/components/notion/portfolio-error'
import { DEFAULT_LOCALE } from '@/lib/locale'
import '@/index.css'

/** Replaces the root layout when an error escapes all other boundaries. */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('[portfolio:global]', error)
  }, [error])

  return (
    <html
      lang={DEFAULT_LOCALE}
      className="dark"
      data-theme="dark"
      data-animations="on"
      suppressHydrationWarning
    >
      <body style={{ minHeight: '100dvh', background: 'var(--background)', color: 'var(--foreground)' }}>
        <main
          style={{
            marginInline: 'auto',
            minHeight: '100dvh',
            maxWidth: 720,
            padding: '2rem 1rem',
          }}
        >
          <ErrorPage lang={DEFAULT_LOCALE} error={error as PortfolioError} onRetry={reset} />
        </main>
      </body>
    </html>
  )
}
