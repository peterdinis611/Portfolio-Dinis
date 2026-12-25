'use client'

import * as stylex from '@stylexjs/stylex'
import { Children, isValidElement, type ReactNode } from 'react'
import { BrandIcon } from '@/components/icons/BrandIcon'
import { ChevronRight } from '@/components/icons/pulso'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { sx } from '@/lib/sx'
import { colors, fonts } from '@/styles/tokens.stylex'
import { NotionLink } from './NotionLink'

const styles = stylex.create({
  h1: {
    marginBottom: '0.25rem',
    marginTop: '2rem',
    fontSize: 30,
    fontWeight: 700,
    lineHeight: 1.2,
    letterSpacing: '-0.01em',
    color: colors.foreground,
    ':first-child': {
      marginTop: 0,
    },
  },
  h2: {
    marginBottom: '0.25rem',
    marginTop: '1.5rem',
    scrollMarginTop: '6rem',
    fontSize: 24,
    fontWeight: 600,
    lineHeight: 1.3,
    letterSpacing: '-0.01em',
    color: colors.foreground,
    ':first-child': {
      marginTop: 0,
    },
  },
  h3: {
    marginBottom: '0.25rem',
    marginTop: '1rem',
    scrollMarginTop: '6rem',
    fontSize: 20,
    fontWeight: 600,
    lineHeight: 1.3,
    color: colors.foreground,
    ':first-child': {
      marginTop: 0,
    },
  },
  quote: {
    marginBlock: '0.75rem',
    display: 'flex',
    gap: '0.625rem',
    borderRadius: 6,
    backgroundColor: {
      default: 'rgba(241,241,239,0.9)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.055)',
    },
    paddingInline: '1rem',
    paddingBlock: '0.875rem',
  },
  quoteIcon: {
    marginTop: '0.125rem',
    flexShrink: 0,
    fontSize: 18,
    lineHeight: 1,
  },
  quoteText: {
    margin: 0,
    fontSize: 15,
    lineHeight: 1.65,
    color: {
      default: 'rgba(55,53,47,0.8)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.75)',
    },
  },
  highlight: {
    borderRadius: 3,
    paddingInline: '0.25rem',
    paddingBlock: '0.125rem',
    fontSize: 15,
    lineHeight: 1.5,
    color: colors.foreground,
  },
  highlightYellow: { backgroundColor: 'rgba(255,212,0,0.35)' },
  highlightBlue: { backgroundColor: 'rgba(35,131,226,0.2)' },
  highlightGray: { backgroundColor: 'rgba(135,131,120,0.2)' },
  highlightPink: { backgroundColor: 'rgba(226,85,161,0.2)' },
  toggleTrigger: {
    display: 'flex',
    width: '100%',
    alignItems: 'flex-start',
    gap: '0.375rem',
    borderRadius: 6,
    paddingInline: '0.25rem',
    paddingBlock: '0.5rem',
    textAlign: 'left',
    backgroundColor: {
      default: 'transparent',
      ':hover': 'rgba(55,53,47,0.06)',
    },
    transitionProperty: 'color, background-color, border-color',
    transitionDuration: '150ms',
  },
  toggleTriggerDark: {
    backgroundColor: {
      default: null,
      [stylex.when.ancestor('[class~="dark"]')]: {
        default: null,
        ':hover': 'rgba(255,255,255,0.055)',
      },
    },
  },
  toggleChevronWrap: {
    marginTop: '0.125rem',
    display: 'flex',
    height: '1.5rem',
    width: '1.5rem',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 3,
    color: colors.mutedForeground,
  },
  toggleChevron: {
    width: '0.875rem',
    height: '0.875rem',
    transitionProperty: 'transform',
    transitionDuration: '150ms',
    transform: {
      default: null,
      [stylex.when.ancestor('[data-state="open"]')]: 'rotate(90deg)',
    },
  },
  toggleTitle: {
    minWidth: 0,
    flex: 1,
    paddingBlock: 1,
    fontSize: 16,
    fontWeight: 500,
    lineHeight: 1.5,
    color: colors.foreground,
  },
  toggleContent: {
    paddingBottom: '0.75rem',
    paddingLeft: '2rem',
    paddingTop: '0.25rem',
    fontSize: 16,
    lineHeight: 1.5,
    color: 'color-mix(in srgb, var(--foreground) 90%, transparent)',
  },
  toggleGroup: {
    marginBlock: '0.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
  },
  todoList: {
    marginBlock: '0.25rem',
  },
  todoItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.5rem',
    borderRadius: 4,
    paddingBlock: '0.25rem',
    paddingRight: '0.25rem',
    backgroundColor: {
      default: 'transparent',
      ':hover': 'rgba(55,53,47,0.04)',
    },
    transitionProperty: 'color, background-color, border-color',
    transitionDuration: '150ms',
  },
  todoItemDark: {
    backgroundColor: {
      default: null,
      [stylex.when.ancestor('[class~="dark"]')]: {
        default: null,
        ':hover': 'rgba(255,255,255,0.04)',
      },
    },
  },
  todoText: {
    fontSize: 16,
    lineHeight: 1.5,
  },
  todoDone: {
    color: colors.mutedForeground,
    textDecorationLine: 'line-through',
  },
  todoOpen: {
    color: colors.foreground,
  },
  numbered: {
    marginBlock: '0.25rem',
    listStyleType: 'decimal',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
    paddingLeft: '1.75rem',
    fontSize: 16,
    lineHeight: 1.5,
    color: colors.foreground,
    '::marker': {
      color: colors.mutedForeground,
    },
  },
  numberedItem: {
    paddingLeft: '0.25rem',
  },
  codeBlock: {
    marginBlock: '0.5rem',
    overflow: 'hidden',
    borderRadius: 4,
    backgroundColor: {
      default: 'rgba(135,131,120,0.15)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.055)',
    },
  },
  codeLang: {
    paddingInline: '0.875rem',
    paddingTop: '0.625rem',
    fontFamily: fonts.mono,
    fontSize: 12,
    color: colors.mutedForeground,
  },
  codePre: {
    overflowX: 'auto',
    paddingInline: '0.875rem',
    paddingBlock: '0.75rem',
    fontFamily: fonts.mono,
    fontSize: 13.5,
    lineHeight: 1.5,
    color: colors.foreground,
  },
  inlineCode: {
    borderRadius: 3,
    backgroundColor: {
      default: 'rgba(135,131,120,0.15)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.08)',
    },
    paddingInline: '0.3em',
    paddingBlock: '0.1em',
    fontFamily: fonts.mono,
    fontSize: '85%',
    color: 'var(--code-inline)',
  },
  bookmark: {
    marginBlock: '0.5rem',
    display: 'flex',
    overflow: 'hidden',
    borderRadius: 4,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: {
      default: 'rgba(55,53,47,0.16)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.13)',
    },
    backgroundColor: {
      default: 'transparent',
      ':hover': 'rgba(55,53,47,0.04)',
    },
    transitionProperty: 'color, background-color, border-color',
    transitionDuration: '150ms',
  },
  bookmarkDark: {
    backgroundColor: {
      default: null,
      [stylex.when.ancestor('[class~="dark"]')]: {
        default: null,
        ':hover': 'rgba(255,255,255,0.04)',
      },
    },
  },
  bookmarkBody: {
    minWidth: 0,
    flex: 1,
    paddingInline: '0.875rem',
    paddingBlock: '0.75rem',
  },
  bookmarkTitle: {
    marginBottom: '0.25rem',
    display: 'block',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    fontSize: 14,
    fontWeight: 500,
    color: colors.foreground,
  },
  bookmarkDesc: {
    marginBottom: '0.375rem',
    display: '-webkit-box',
    overflow: 'hidden',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    fontSize: 12,
    lineHeight: 1.375,
    color: colors.mutedForeground,
  },
  bookmarkMeta: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.375rem',
    fontSize: 12,
    color: colors.mutedForeground,
  },
  bookmarkFavicon: {
    display: 'flex',
    height: '1rem',
    width: '1rem',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 2,
    backgroundColor: {
      default: 'rgba(55,53,47,0.08)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.08)',
    },
    fontSize: 9,
  },
  brandBlock: {
    display: 'block',
  },
  pageLinkIcon: {
    fontSize: '1em',
  },
  pageLinkLabel: {
    textDecorationLine: 'underline',
    textDecorationColor: {
      default: 'rgba(55,53,47,0.25)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.25)',
    },
    textUnderlineOffset: 2,
  },
  toc: {
    marginBlock: '0.75rem',
    paddingBlock: '0.25rem',
  },
  tocTitle: {
    marginBottom: '0.5rem',
    fontSize: 12,
    fontWeight: 500,
    color: colors.mutedForeground,
  },
  tocList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
    borderLeftWidth: 1,
    borderLeftStyle: 'solid',
    borderLeftColor: {
      default: 'rgba(55,53,47,0.12)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.12)',
    },
    paddingLeft: '0.75rem',
  },
  tocLink: {
    marginLeft: -1,
    display: 'block',
    borderLeftWidth: 2,
    borderLeftStyle: 'solid',
    borderLeftColor: 'transparent',
    paddingBlock: '0.375rem',
    paddingLeft: '0.75rem',
    fontSize: 14,
    lineHeight: 1.375,
    color: {
      default: colors.mutedForeground,
      ':hover': colors.foreground,
    },
    transitionProperty: 'color, background-color, border-color',
    transitionDuration: '150ms',
  },
  columns: {
    marginBlock: '0.5rem',
    display: 'grid',
    gap: '1rem',
  },
  columns2: {
    gridTemplateColumns: {
      default: '1fr',
      '@media (min-width: 640px)': 'repeat(2, minmax(0, 1fr))',
    },
  },
  columns3: {
    gridTemplateColumns: {
      default: '1fr',
      '@media (min-width: 640px)': 'repeat(3, minmax(0, 1fr))',
    },
  },
  column: {
    minWidth: 0,
    fontSize: 16,
    lineHeight: 1.5,
  },
  gallery: {
    marginBlock: '0.5rem',
    display: 'grid',
    gap: '0.5rem',
    gridTemplateColumns: {
      default: '1fr',
      '@media (min-width: 640px)': 'repeat(2, minmax(0, 1fr))',
    },
  },
  galleryCard: {
    display: 'flex',
    height: '100%',
    width: '100%',
    flexDirection: 'column',
    borderRadius: 8,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: {
      default: 'rgba(55,53,47,0.1)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.1)',
    },
    padding: '0.75rem',
    textAlign: 'left',
  },
  galleryIcon: {
    marginBottom: '0.625rem',
    transitionProperty: 'transform',
    transitionDuration: '300ms',
    transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
    transform: {
      default: null,
      [stylex.when.ancestor(':hover')]: 'translateY(-0.125rem)',
    },
  },
  galleryTitle: {
    marginBottom: '0.125rem',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    fontSize: 15,
    fontWeight: 500,
    color: {
      default: colors.foreground,
      [stylex.when.ancestor(':hover')]: 'var(--link)',
    },
    transitionProperty: 'color, background-color, border-color',
    transitionDuration: '150ms',
  },
  gallerySubtitle: {
    display: '-webkit-box',
    overflow: 'hidden',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    fontSize: 13,
    lineHeight: 1.375,
    color: colors.mutedForeground,
  },
  galleryTags: {
    marginTop: '0.5rem',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.25rem',
  },
  galleryTag: {
    borderRadius: 3,
    paddingInline: '0.375rem',
    paddingBlock: '0.125rem',
    fontSize: 11,
  },
  galleryTagPrimary: {
    backgroundColor: 'color-mix(in srgb, var(--primary) 16%, transparent)',
    fontWeight: 500,
    color: 'var(--primary)',
  },
  galleryTagMuted: {
    backgroundColor: 'rgba(135,131,120,0.15)',
    color: colors.mutedForeground,
  },
  callout: {
    marginBlock: '0.5rem',
    display: 'flex',
    gap: '0.625rem',
    borderRadius: 4,
    paddingInline: '0.875rem',
    paddingBlock: '0.75rem',
  },
  calloutDefault: {
    backgroundColor: {
      default: 'rgba(241,241,239,0.9)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.055)',
    },
  },
  calloutWarning: { backgroundColor: 'rgba(233,168,0,0.12)' },
  calloutSuccess: { backgroundColor: 'rgba(15,123,108,0.12)' },
  calloutIdea: { backgroundColor: 'rgba(233,168,0,0.12)' },
  calloutInfo: { backgroundColor: 'rgba(35,131,226,0.12)' },
  calloutIcon: {
    marginTop: '0.125rem',
    flexShrink: 0,
    fontSize: 18,
    lineHeight: 1,
  },
  calloutBody: {
    minWidth: 0,
    flex: 1,
  },
  calloutTitle: {
    marginBottom: '0.125rem',
    fontSize: 15,
    fontWeight: 600,
    lineHeight: 1.4,
    color: colors.foreground,
  },
  calloutText: {
    fontSize: 15,
    lineHeight: 1.5,
    color: 'color-mix(in srgb, var(--foreground) 90%, transparent)',
  },
  divider: {
    marginBlock: '0.75rem',
    borderWidth: 0,
    borderTopWidth: 1,
    borderTopStyle: 'solid',
    borderTopColor: {
      default: 'rgba(55,53,47,0.09)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.09)',
    },
  },
})

const calloutVariantMeta = {
  default: { icon: '📝', style: styles.calloutDefault },
  warning: { icon: '⚠️', style: styles.calloutWarning },
  success: { icon: '✅', style: styles.calloutSuccess },
  idea: { icon: '💡', style: styles.calloutIdea },
  info: { icon: 'ℹ️', style: styles.calloutInfo },
} as const

const highlightTone = {
  yellow: styles.highlightYellow,
  blue: styles.highlightBlue,
  gray: styles.highlightGray,
  pink: styles.highlightPink,
} as const

export function BlockH1({ children, className }: { children: ReactNode; className?: string }) {
  return <h1 {...sx(styles.h1, className)}>{children}</h1>
}

export function BlockH2({
  children,
  className,
  id,
}: {
  children: ReactNode
  className?: string
  id?: string
}) {
  return (
    <h2 id={id} {...sx(styles.h2, className)}>
      {children}
    </h2>
  )
}

export function BlockH3({
  children,
  className,
  id,
}: {
  children: ReactNode
  className?: string
  id?: string
}) {
  return (
    <h3 id={id} {...sx(styles.h3, className)}>
      {children}
    </h3>
  )
}

export function BlockQuote({ children }: { children: ReactNode }) {
  return (
    <blockquote {...sx(styles.quote, 'notion-block')}>
      <span {...sx(styles.quoteIcon)} aria-hidden>
        💬
      </span>
      <p {...sx(styles.quoteText)}>{children}</p>
    </blockquote>
  )
}

export function BlockHighlight({
  tone = 'gray',
  children,
}: {
  tone?: 'yellow' | 'blue' | 'gray' | 'pink'
  children: ReactNode
}) {
  return <span {...sx(styles.highlight, highlightTone[tone])}>{children}</span>
}

export function BlockToggle({
  title,
  children,
  defaultOpen = false,
}: {
  title: string
  children: ReactNode
  defaultOpen?: boolean
}) {
  return (
    <Collapsible defaultOpen={defaultOpen} className="notion-block">
      <CollapsibleTrigger className={sx(styles.toggleTrigger, styles.toggleTriggerDark).className}>
        <span {...sx(styles.toggleChevronWrap)}>
          <ChevronRight {...sx(styles.toggleChevron)} />
        </span>
        <span {...sx(styles.toggleTitle)}>{title}</span>
      </CollapsibleTrigger>
      <CollapsibleContent className={sx(styles.toggleContent).className}>
        {children}
      </CollapsibleContent>
    </Collapsible>
  )
}

export function BlockToggleGroup({
  items,
  defaultOpenIndex = 0,
}: {
  items: Array<{ title: string; body: ReactNode }>
  defaultOpenIndex?: number
}) {
  return (
    <div {...sx(styles.toggleGroup)}>
      {items.map((item, index) => (
        <BlockToggle key={item.title} title={item.title} defaultOpen={index === defaultOpenIndex}>
          {item.body}
        </BlockToggle>
      ))}
    </div>
  )
}

export function BlockTodoList({ items }: { items: Array<{ text: string; done?: boolean }> }) {
  return (
    <ul {...sx(styles.todoList)}>
      {items.map((item) => (
        <li key={item.text} {...sx(styles.todoItem, styles.todoItemDark, 'notion-block')}>
          <span className="notion-checkbox" data-checked={item.done ? 'true' : 'false'} aria-hidden>
            {item.done ? '✓' : ''}
          </span>
          <span {...sx(styles.todoText, item.done ? styles.todoDone : styles.todoOpen)}>
            {item.text}
          </span>
        </li>
      ))}
    </ul>
  )
}

export function BlockNumberedList({ items }: { items: readonly string[] }) {
  return (
    <ol {...sx(styles.numbered)}>
      {items.map((item) => (
        <li key={item} {...sx(styles.numberedItem)}>
          {item}
        </li>
      ))}
    </ol>
  )
}

export function BlockCode({ code, language }: { code: string; language?: string }) {
  return (
    <div {...sx(styles.codeBlock, 'notion-block')}>
      {language ? <div {...sx(styles.codeLang)}>{language}</div> : null}
      <pre {...sx(styles.codePre)}>
        <code>{code}</code>
      </pre>
    </div>
  )
}

export function BlockInlineCode({ children }: { children: ReactNode }) {
  return <code {...sx(styles.inlineCode)}>{children}</code>
}

function bookmarkDomain(href: string): string {
  try {
    return new URL(href).hostname.replace(/^www\./, '')
  } catch {
    return href
  }
}

function bookmarkBrandSlug(domain: string): string | null {
  const host = domain.toLowerCase()
  if (host === 'github.com' || host.endsWith('.github.io')) return 'github'
  if (host === 'vercel.app' || host.endsWith('.vercel.app') || host === 'vercel.com')
    return 'vercel'
  if (host.includes('linkedin.com')) return 'linkedin'
  if (host.includes('supabase.')) return 'supabase'
  return null
}

export function BlockBookmark({
  href,
  title,
  description,
  external,
}: {
  href: string
  title: string
  description: string
  external?: boolean
}) {
  const domain = bookmarkDomain(href)
  const brand = bookmarkBrandSlug(domain)

  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      {...sx(styles.bookmark, styles.bookmarkDark, 'notion-block')}
    >
      <span {...sx(styles.bookmarkBody)}>
        <span {...sx(styles.bookmarkTitle)}>{title}</span>
        <span {...sx(styles.bookmarkDesc)}>{description}</span>
        <span {...sx(styles.bookmarkMeta)}>
          <span {...sx(styles.bookmarkFavicon)}>
            {brand ? (
              <BrandIcon
                slug={brand}
                size={12}
                className={sx(styles.brandBlock).className}
                label={domain}
              />
            ) : (
              domain.slice(0, 1).toUpperCase()
            )}
          </span>
          {domain}
        </span>
      </span>
    </a>
  )
}

export function BlockPageLink({
  href,
  icon,
  label,
}: {
  href: string
  icon: string
  label: string
}) {
  return (
    <NotionLink href={href} className="notion-page-mention">
      <span {...sx(styles.pageLinkIcon)} aria-hidden>
        {icon}
      </span>
      <span {...sx(styles.pageLinkLabel)}>{label}</span>
    </NotionLink>
  )
}

export function BlockTableOfContents({
  title,
  items,
}: {
  title: string
  items: Array<{ id: string; label: string }>
}) {
  return (
    <nav {...sx(styles.toc, 'notion-block')} aria-label={title}>
      <p {...sx(styles.tocTitle)}>{title}</p>
      <ul {...sx(styles.tocList)}>
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} {...sx(styles.tocLink)}>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function BlockColumns({ children, cols = 2 }: { children: ReactNode; cols?: 2 | 3 }) {
  const items = Children.toArray(children)
  return (
    <div {...sx(styles.columns, cols === 2 ? styles.columns2 : styles.columns3)}>
      {items.map((child, index) => (
        <div
          key={isValidElement(child) && child.key != null ? String(child.key) : `col-${index}`}
          {...sx(styles.column)}
        >
          {child}
        </div>
      ))}
    </div>
  )
}

export function BlockGallery({
  items,
  onItemSelect,
}: {
  items: Array<{
    id: string
    href: string
    icon: ReactNode
    title: string
    subtitle: string
    tags: string[]
  }>
  onItemSelect?: (id: string) => void
}) {
  return (
    <ul {...sx(styles.gallery, 'notion-gallery')}>
      {items.map((item, index) => {
        const cardProps = sx(styles.galleryCard, 'notion-gallery-card', 'notion-block')
        const body = (
          <>
            <span {...sx(styles.galleryIcon)}>{item.icon}</span>
            <span {...sx(styles.galleryTitle)}>{item.title}</span>
            <span {...sx(styles.gallerySubtitle)}>{item.subtitle}</span>
            {item.tags.length > 0 ? (
              <span {...sx(styles.galleryTags)}>
                {item.tags.slice(0, 4).map((tag, tagIndex) => (
                  <span
                    key={tag}
                    {...sx(
                      styles.galleryTag,
                      tagIndex === 0 ? styles.galleryTagPrimary : styles.galleryTagMuted,
                    )}
                  >
                    {tag}
                  </span>
                ))}
              </span>
            ) : null}
          </>
        )

        return (
          <li
            key={item.id}
            className="notion-gallery-item"
            style={{ animationDelay: `${80 + index * 55}ms` }}
          >
            {onItemSelect ? (
              <button
                type="button"
                className={cardProps.className}
                style={cardProps.style}
                onClick={() => onItemSelect(item.id)}
              >
                {body}
              </button>
            ) : (
              <NotionLink href={item.href} className={cardProps.className} style={cardProps.style}>
                {body}
              </NotionLink>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export function BlockCalloutRich({
  icon,
  title,
  children,
  variant = 'default',
}: {
  icon?: string
  title?: string
  children: ReactNode
  variant?: keyof typeof calloutVariantMeta
}) {
  const meta = calloutVariantMeta[variant]

  return (
    <div {...sx(styles.callout, meta.style, 'notion-block')}>
      <span {...sx(styles.calloutIcon)} aria-hidden>
        {icon ?? meta.icon}
      </span>
      <div {...sx(styles.calloutBody)}>
        {title ? <p {...sx(styles.calloutTitle)}>{title}</p> : null}
        <div {...sx(styles.calloutText)}>{children}</div>
      </div>
    </div>
  )
}

export function BlockDividerDots() {
  return <hr {...sx(styles.divider, 'notion-block')} />
}
