import { StreamingSuspenseFallback } from '@/components/streaming/StreamingSuspenseFallback'

/** App Router Suspense boundary for the locale segment. */
export default function LocaleLoading() {
  return <StreamingSuspenseFallback />
}
