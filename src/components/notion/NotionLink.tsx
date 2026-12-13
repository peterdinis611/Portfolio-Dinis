'use client'

import Link from 'next/link'
import { type ComponentProps, forwardRef, type MouseEvent } from 'react'
import { useRoutePending } from './RoutePending'

type NotionLinkProps = ComponentProps<typeof Link>

function shouldTrackNav(event: MouseEvent<HTMLAnchorElement>): boolean {
  if (event.defaultPrevented) return false
  if (event.button !== 0) return false
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false
  return true
}

/**
 * Next.js Link that registers slow-nav pending with RoutePending.
 * Spinner only appears if the navigation takes longer than the show delay.
 */
export const NotionLink = forwardRef<HTMLAnchorElement, NotionLinkProps>(function NotionLink(
  { onClick, prefetch = true, ...props },
  ref,
) {
  const { begin } = useRoutePending()

  return (
    <Link
      ref={ref}
      prefetch={prefetch}
      onClick={(event) => {
        if (shouldTrackNav(event)) begin()
        onClick?.(event)
      }}
      {...props}
    />
  )
})
