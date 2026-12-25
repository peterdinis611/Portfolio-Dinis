import * as stylex from '@stylexjs/stylex'
import { highlightParts } from '@/lib/search-utils'
import { sx } from '@/lib/sx'

const styles = stylex.create({
  mark: {
    borderRadius: 2,
    backgroundColor: {
      default: 'color-mix(in srgb, var(--primary) 28%, transparent)',
      [stylex.when.ancestor('[class~="dark"]')]:
        'color-mix(in srgb, var(--primary) 34%, transparent)',
    },
    paddingInline: '0.125rem',
    color: 'inherit',
  },
})

/** Render text with Fuse-friendly query highlights. */
export function HighlightedText({
  text,
  query,
  className,
}: {
  text: string
  query?: string
  className?: string
}) {
  if (!query?.trim()) {
    return <span className={className}>{text}</span>
  }

  const parts = highlightParts(text, query)
  return (
    <span className={className}>
      {parts.map((part, index) =>
        part.match ? (
          <mark
            // biome-ignore lint/suspicious/noArrayIndexKey: highlight segments are positional
            key={index}
            {...sx(styles.mark)}
          >
            {part.text}
          </mark>
        ) : (
          // biome-ignore lint/suspicious/noArrayIndexKey: highlight segments are positional
          <span key={index}>{part.text}</span>
        ),
      )}
    </span>
  )
}
