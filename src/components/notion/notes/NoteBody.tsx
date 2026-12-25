import * as stylex from '@stylexjs/stylex'
import { useMemo } from 'react'
import type { NoteBlock } from '@/lib/note-blocks'
import { withHeadingIds } from '@/lib/note-blocks'
import { sx } from '@/lib/sx'
import { colors, fonts } from '@/styles/tokens.stylex'

const styles = stylex.create({
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  inlineCode: {
    borderRadius: 4,
    backgroundColor: {
      default: 'rgba(55,53,47,0.08)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.1)',
    },
    paddingInline: '0.25rem',
    paddingBlock: '0.125rem',
    fontFamily: fonts.mono,
    fontSize: '0.86em',
    color: colors.foreground,
  },
  h2: {
    scrollMarginTop: '6rem',
    paddingTop: '1rem',
    fontSize: 22,
    fontWeight: 600,
    letterSpacing: '-0.02em',
    color: colors.foreground,
  },
  h3: {
    scrollMarginTop: '6rem',
    paddingTop: '0.5rem',
    fontSize: 17,
    fontWeight: 600,
    letterSpacing: '-0.01em',
    color: colors.foreground,
  },
  paragraph: {
    fontSize: 15.5,
    lineHeight: 1.7,
    color: 'color-mix(in srgb, var(--foreground) 90%, transparent)',
  },
  list: {
    paddingInlineStart: '1.25rem',
    fontSize: 15,
    lineHeight: 1.625,
    color: 'color-mix(in srgb, var(--foreground) 90%, transparent)',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.375rem',
  },
  listDisc: {
    listStyleType: 'disc',
  },
  listDecimal: {
    listStyleType: 'decimal',
  },
  codeBlock: {
    overflowX: 'auto',
    borderRadius: 10,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: {
      default: 'rgba(55,53,47,0.1)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.1)',
    },
    backgroundColor: 'color-mix(in srgb, var(--editor-surface) 70%, #0f172a)',
    padding: '1rem',
    fontSize: 12.5,
    lineHeight: 1.625,
    color: '#e2e8f0',
  },
  codeInner: {
    fontFamily: fonts.mono,
    whiteSpace: 'pre',
  },
  callout: {
    borderRadius: 10,
    borderWidth: 1,
    borderStyle: 'solid',
    paddingInline: '0.875rem',
    paddingBlock: '0.75rem',
    fontSize: 14,
    lineHeight: 1.625,
    color: colors.foreground,
  },
  calloutTip: {
    borderColor: 'color-mix(in srgb, var(--primary) 35%, transparent)',
    backgroundColor: 'color-mix(in srgb, var(--primary) 8%, transparent)',
  },
  calloutInfo: {
    borderColor: 'rgba(35,131,226,0.35)',
    backgroundColor: 'rgba(35,131,226,0.08)',
  },
  calloutWarn: {
    borderColor: 'rgba(233,168,0,0.4)',
    backgroundColor: 'rgba(233,168,0,0.1)',
  },
  quote: {
    borderLeftWidth: 3,
    borderLeftStyle: 'solid',
    borderLeftColor: 'color-mix(in srgb, var(--primary) 55%, transparent)',
    paddingLeft: '1rem',
    fontSize: 15,
    lineHeight: 1.625,
    color: colors.mutedForeground,
    fontStyle: 'italic',
  },
  cite: {
    marginTop: '0.5rem',
    display: 'block',
    fontSize: 12,
    fontStyle: 'normal',
    opacity: 0.8,
  },
})

function InlineCode({ children }: { children: string }) {
  return <code {...sx(styles.inlineCode)}>{children}</code>
}

/** Very light inline markdown: `code` spans only. */
function RichText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g)
  return (
    <>
      {parts.map((part) => {
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          return <InlineCode key={part}>{part.slice(1, -1)}</InlineCode>
        }
        return <span key={part}>{part}</span>
      })}
    </>
  )
}

const calloutTone = {
  tip: styles.calloutTip,
  info: styles.calloutInfo,
  warn: styles.calloutWarn,
} as const

export function NoteBody({ blocks, className }: { blocks: NoteBlock[]; className?: string }) {
  const rendered = useMemo(() => withHeadingIds(blocks), [blocks])

  return (
    <div {...sx(styles.root, 'note-body', className)}>
      {rendered.map((block, index) => {
        const key = `${block.type}-${index}`
        switch (block.type) {
          case 'h2':
            return (
              <h2 key={key} id={block.id} {...sx(styles.h2, 'note-h2')}>
                {block.text}
              </h2>
            )
          case 'h3':
            return (
              <h3 key={key} id={block.id} {...sx(styles.h3, 'note-h3')}>
                {block.text}
              </h3>
            )
          case 'p':
            return (
              <p key={key} {...sx(styles.paragraph)}>
                <RichText text={block.text} />
              </p>
            )
          case 'ul':
            return (
              <ul key={key} {...sx(styles.list, styles.listDisc)}>
                {block.items.map((item) => (
                  <li key={item}>
                    <RichText text={item} />
                  </li>
                ))}
              </ul>
            )
          case 'ol':
            return (
              <ol key={key} {...sx(styles.list, styles.listDecimal)}>
                {block.items.map((item) => (
                  <li key={item}>
                    <RichText text={item} />
                  </li>
                ))}
              </ol>
            )
          case 'code':
            return (
              <pre key={key} {...sx(styles.codeBlock, 'note-code')}>
                <code {...sx(styles.codeInner)}>{block.code}</code>
              </pre>
            )
          case 'callout':
            return (
              <aside
                key={key}
                {...sx(styles.callout, calloutTone[block.tone ?? 'tip'] ?? styles.calloutTip)}
              >
                <RichText text={block.text} />
              </aside>
            )
          case 'quote':
            return (
              <blockquote key={key} {...sx(styles.quote)}>
                <p>
                  <RichText text={block.text} />
                </p>
                {block.cite ? <cite {...sx(styles.cite)}>— {block.cite}</cite> : null}
              </blockquote>
            )
          default:
            return null
        }
      })}
    </div>
  )
}
