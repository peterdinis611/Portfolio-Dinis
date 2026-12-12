import { notFound } from 'next/navigation'
import { type ReactNode, Suspense } from 'react'
import { LocaleLang } from '@/components/LocaleLang'
import { StreamingShell } from '@/components/streaming/StreamingShell'
import { StreamingSuspenseFallback } from '@/components/streaming/StreamingSuspenseFallback'
import { AppProviders } from '@/context/AppProviders'
import { isLocale, LOCALES, type Locale } from '@/lib/locale'

export const dynamic = 'force-static'

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  return (
    <AppProviders>
      <LocaleLang locale={locale} />
      <StreamingShell locale={locale}>
        <Suspense fallback={<StreamingSuspenseFallback lang={locale as Locale} />}>
          {children}
        </Suspense>
      </StreamingShell>
    </AppProviders>
  )
}
