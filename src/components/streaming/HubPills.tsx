'use client'

import { NotionLink } from '@/components/notion/NotionLink'
import { cn } from '@/lib/utils'

export type HubPill = {
  id: string
  label: string
  href?: string
  active?: boolean
  onClick?: () => void
}

export function HubPills({ items, className }: { items: HubPill[]; className?: string }) {
  return (
    <div className={cn('streaming-hub', className)} role="tablist" aria-label="Hub">
      {items.map((item) => {
        const classNameItem = cn(
          'streaming-hub__pill',
          item.active && 'streaming-hub__pill--active',
        )
        if (item.href) {
          return (
            <NotionLink
              key={item.id}
              href={item.href}
              className={classNameItem}
              aria-current={item.active ? 'page' : undefined}
            >
              {item.label}
            </NotionLink>
          )
        }
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.active}
            className={classNameItem}
            onClick={item.onClick}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}
