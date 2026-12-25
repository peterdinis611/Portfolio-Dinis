import * as stylex from '@stylexjs/stylex'
import type { ReactNode } from 'react'
import { BrandIcon } from '@/components/icons/BrandIcon'
import { ChevronLeft } from '@/components/icons/pulso'
import { getNotionTagMeta, notionTagStyles } from '@/lib/notion-tags'
import { sx } from '@/lib/sx'
import { shared } from '@/styles/shared.stylex'
import { colors } from '@/styles/tokens.stylex'
import { NotionLink } from './NotionLink'

export type InfoFactTone = 'rose' | 'yellow' | 'blue' | 'sky'

const styles = stylex.create({
  pageWrap: {
    width: '100%',
  },
  page: {
    marginInline: 'auto',
    width: '100%',
    paddingInline: {
      default: '1.5rem',
      '@media (min-width: 640px)': '3rem',
      '@media (min-width: 768px)': 96,
    },
    paddingBottom: '6rem',
  },
  pageWithCover: {
    paddingTop: {
      default: '1.25rem',
      '@media (min-width: 640px)': '1.5rem',
    },
  },
  pageNoCover: {
    paddingTop: {
      default: '2.5rem',
      '@media (min-width: 640px)': '3rem',
      '@media (min-width: 768px)': '3.5rem',
    },
  },
  hero: {
    marginBottom: '1.5rem',
    display: 'flex',
    flexDirection: {
      default: 'column',
      '@media (min-width: 640px)': 'row',
    },
    alignItems: {
      default: 'flex-start',
      '@media (min-width: 640px)': 'center',
    },
    gap: '1rem',
  },
  heroPhoto: {
    overflow: 'hidden',
    backgroundColor: colors.muted,
  },
  heroPhotoRound: {
    borderRadius: 9999,
  },
  heroPhotoSquare: {
    borderRadius: 4,
  },
  heroCopy: {
    maxWidth: '28rem',
  },
  heroName: {
    fontSize: 20,
    fontWeight: 600,
    letterSpacing: '-0.025em',
    color: colors.foreground,
  },
  heroTitle: {
    fontSize: 15,
    color: 'color-mix(in srgb, var(--foreground) 90%, transparent)',
  },
  heroTagline: {
    marginTop: '0.375rem',
    fontSize: 14,
    lineHeight: 1.625,
    color: colors.mutedForeground,
  },
  heroSubtitle: {
    marginTop: '0.125rem',
    fontSize: 13,
    color: colors.mutedForeground,
  },
  tagList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.375rem',
  },
  tagPill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.25rem',
    borderRadius: 3,
    paddingInline: '0.375rem',
    paddingBlock: '0.125rem',
    fontSize: 13,
    fontWeight: 500,
  },
  sectionNav: {
    marginBlock: '0.75rem',
    paddingBlock: '0.25rem',
  },
  sectionNavLabel: {
    marginBottom: '0.5rem',
    fontSize: 12,
    fontWeight: 500,
    color: colors.mutedForeground,
  },
  sectionNavList: {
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
  sectionNavLink: {
    marginLeft: -1,
    display: 'block',
    borderLeftWidth: 2,
    borderLeftStyle: 'solid',
    paddingBlock: '0.375rem',
    paddingLeft: '0.75rem',
    fontSize: 14,
    lineHeight: 1.375,
    transitionProperty: 'color, background-color, border-color',
    transitionDuration: '150ms',
  },
  sectionNavLinkActive: {
    borderLeftColor: 'var(--link)',
    fontWeight: 500,
    color: colors.foreground,
  },
  sectionNavLinkIdle: {
    borderLeftColor: 'transparent',
    color: {
      default: colors.mutedForeground,
      ':hover': colors.foreground,
    },
  },
  tabsWrap: {
    marginBlock: '0.5rem',
  },
  tabsList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.25rem',
    borderRadius: 6,
    backgroundColor: {
      default: 'rgba(55,53,47,0.06)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.06)',
    },
    padding: '0.25rem',
  },
  tab: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.375rem',
    borderRadius: 4,
    paddingInline: '0.75rem',
    paddingBlock: '0.375rem',
    fontSize: 13,
    fontWeight: 500,
    transitionProperty: 'color, background-color, border-color',
    transitionDuration: '150ms',
  },
  tabActive: {
    backgroundColor: colors.background,
    color: colors.foreground,
    boxShadow: '0 1px 2px 0 rgba(0,0,0,0.05)',
  },
  tabIdle: {
    color: {
      default: colors.mutedForeground,
      ':hover': colors.foreground,
    },
  },
  tabIcon: {
    fontSize: 14,
    lineHeight: 1,
  },
  greeting: {
    marginBottom: '1rem',
    fontSize: 30,
    fontWeight: 700,
    lineHeight: 1.2,
    letterSpacing: '-0.01em',
    color: colors.foreground,
  },
  twoCol: {
    marginBlock: '0.5rem',
    display: 'grid',
    gap: '0.5rem',
    gridTemplateColumns: {
      default: '1fr',
      '@media (min-width: 640px)': 'repeat(2, minmax(0, 1fr))',
    },
  },
  twoColCard: {
    borderRadius: 4,
    backgroundColor: {
      default: 'rgba(241,241,239,0.9)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.055)',
    },
    paddingInline: '0.875rem',
    paddingBlock: '0.75rem',
  },
  twoColTitle: {
    marginBottom: '0.25rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: 15,
    fontWeight: 600,
    color: colors.foreground,
  },
  twoColBody: {
    fontSize: 14,
    lineHeight: 1.625,
    color: colors.mutedForeground,
  },
  infoGrid: {
    marginBlock: '0.5rem',
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: '0.5rem',
    '@media (min-width: 640px)': {
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    },
  },
  infoCard: {
    display: 'flex',
    gap: '0.625rem',
    borderRadius: 4,
    paddingInline: '0.75rem',
    paddingBlock: '0.625rem',
    fontSize: 14,
    lineHeight: 1.375,
  },
  infoRose: { backgroundColor: 'rgba(226,85,161,0.12)' },
  infoYellow: { backgroundColor: 'rgba(233,168,0,0.12)' },
  infoBlue: { backgroundColor: 'rgba(35,131,226,0.12)' },
  infoSky: { backgroundColor: 'rgba(15,123,108,0.12)' },
  infoIcon: {
    marginTop: '0.125rem',
    flexShrink: 0,
    fontSize: 16,
    lineHeight: 1,
  },
  minW0: {
    minWidth: 0,
  },
  infoLabel: {
    fontSize: 12,
    fontWeight: 500,
    color: colors.mutedForeground,
  },
  infoValue: {
    marginTop: '0.125rem',
    fontWeight: 500,
    color: colors.foreground,
  },
  navPills: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.375rem',
  },
  navPillLabel: {
    textDecorationLine: 'underline',
    textDecorationColor: {
      default: 'rgba(55,53,47,0.25)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.25)',
    },
    textUnderlineOffset: 2,
  },
  skillList: {
    marginBlock: '0.5rem',
    display: 'grid',
    gap: '0.5rem',
    gridTemplateColumns: {
      default: '1fr',
      '@media (min-width: 640px)': 'repeat(2, minmax(0, 1fr))',
    },
  },
  skillCard: {
    borderRadius: 4,
    backgroundColor: {
      default: 'rgba(241,241,239,0.9)',
      ':hover': 'rgba(55,53,47,0.06)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.055)',
    },
    paddingInline: '0.875rem',
    paddingBlock: '0.75rem',
    transitionProperty: 'color, background-color, border-color',
    transitionDuration: '150ms',
  },
  skillCardDarkHover: {
    backgroundColor: {
      default: null,
      [stylex.when.ancestor('[class~="dark"]')]: {
        default: 'rgba(255,255,255,0.055)',
        ':hover': 'rgba(255,255,255,0.08)',
      },
    },
  },
  skillHead: {
    marginBottom: '0.25rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  skillEmoji: {
    fontSize: 16,
    lineHeight: 1,
  },
  skillTitle: {
    fontSize: 15,
    fontWeight: 600,
    color: colors.foreground,
  },
  skillDesc: {
    fontSize: 14,
    lineHeight: 1.625,
    color: colors.mutedForeground,
  },
  db: {
    marginBlock: '0.5rem',
    overflow: 'hidden',
    borderRadius: 4,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: {
      default: 'rgba(55,53,47,0.09)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.09)',
    },
  },
  dbHead: {
    display: {
      default: 'none',
      '@media (min-width: 640px)': 'grid',
    },
    borderBottomWidth: 1,
    borderBottomStyle: 'solid',
    borderBottomColor: {
      default: 'rgba(55,53,47,0.09)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.09)',
    },
    backgroundColor: {
      default: 'rgba(247,246,243,0.7)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.03)',
    },
    paddingInline: '0.75rem',
    paddingBlock: '0.5rem',
    gridTemplateColumns: 'minmax(0,1.3fr) minmax(0,0.8fr) minmax(0,1.2fr)',
    gap: '0.75rem',
  },
  dbHeadCell: {
    fontSize: 12,
    fontWeight: 500,
    color: colors.mutedForeground,
  },
  dbRow: {
    display: 'grid',
    width: '100%',
    gap: '0.25rem',
    paddingInline: '0.75rem',
    paddingBlock: '0.625rem',
    textAlign: 'left',
    backgroundColor: {
      default: 'transparent',
      ':hover': 'rgba(55,53,47,0.04)',
    },
    transitionProperty: 'color, background-color, border-color',
    transitionDuration: '150ms',
    '@media (min-width: 640px)': {
      gridTemplateColumns: 'minmax(0,1.3fr) minmax(0,0.8fr) minmax(0,1.2fr)',
      alignItems: 'center',
      gap: '0.75rem',
    },
  },
  dbRowDarkHover: {
    backgroundColor: {
      default: null,
      [stylex.when.ancestor('[class~="dark"]')]: {
        default: null,
        ':hover': 'rgba(255,255,255,0.04)',
      },
    },
  },
  dbName: {
    display: 'flex',
    minWidth: 0,
    alignItems: 'center',
    gap: '0.625rem',
    fontSize: 14,
    fontWeight: 500,
    color: colors.foreground,
  },
  dbMuted: {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    fontSize: 13,
    color: colors.mutedForeground,
  },
  truncate: {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  dbItem: {
    borderBottomWidth: 1,
    borderBottomStyle: 'solid',
    borderBottomColor: {
      default: 'rgba(55,53,47,0.06)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.06)',
    },
    ':last-child': {
      borderBottomWidth: 0,
    },
  },
  caseStudy: {
    marginTop: '2rem',
  },
  caseStudyTitle: {
    marginBottom: '0.5rem',
    scrollMarginTop: '6rem',
    fontSize: 24,
    fontWeight: 600,
    lineHeight: 1.3,
    letterSpacing: '-0.01em',
    color: colors.foreground,
  },
  caseStudyBody: {
    fontSize: 16,
    lineHeight: 1.5,
    color: 'color-mix(in srgb, var(--foreground) 90%, transparent)',
  },
  backLink: {
    position: 'relative',
    zIndex: 2,
    marginBottom: '0.75rem',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    borderRadius: 10,
    paddingBlock: '0.25rem',
    paddingRight: '0.625rem',
    paddingLeft: '0.25rem',
    fontSize: 13,
    fontWeight: 500,
    color: {
      default: colors.mutedForeground,
      ':hover': 'var(--link)',
    },
    backgroundColor: {
      default: 'transparent',
      ':hover': 'color-mix(in srgb, var(--primary) 10%, transparent)',
    },
    transitionProperty: 'color, background-color, border-color',
    transitionDuration: '150ms',
  },
  backLinkIcon: {
    display: 'flex',
    height: '1.75rem',
    width: '1.75rem',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: {
      default: 'rgba(55,53,47,0.08)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.1)',
      [stylex.when.ancestor(':hover')]: 'color-mix(in srgb, var(--primary) 35%, transparent)',
    },
    backgroundColor: {
      default: 'rgba(247,246,243,0.95)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.06)',
      [stylex.when.ancestor(':hover')]: colors.background,
    },
    color: {
      default: 'color-mix(in srgb, var(--foreground) 70%, transparent)',
      [stylex.when.ancestor(':hover')]: 'var(--link)',
    },
    boxShadow: '0 1px 2px rgba(15,15,15,0.04)',
    transform: {
      default: null,
      [stylex.when.ancestor(':hover')]: 'translateX(-0.125rem)',
    },
    transitionProperty: 'all',
    transitionDuration: '150ms',
  },
  backLinkText: {
    textDecorationLine: 'underline',
    textDecorationColor: {
      default: 'transparent',
      [stylex.when.ancestor(':hover')]: 'color-mix(in srgb, var(--primary) 45%, transparent)',
    },
    textUnderlineOffset: 3,
    transitionProperty: 'text-decoration-color',
    transitionDuration: '150ms',
  },
  emojiIcon: {
    display: 'inline-flex',
    height: '4.5rem',
    width: '4.5rem',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '1.15rem',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: {
      default: 'rgba(55,53,47,0.08)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.1)',
    },
    backgroundColor: {
      default: 'color-mix(in srgb, var(--editor-surface) 88%, var(--primary))',
      [stylex.when.ancestor('[class~="dark"]')]:
        'color-mix(in srgb, var(--editor-surface) 82%, var(--primary))',
    },
    fontSize: '2.35rem',
    lineHeight: 1,
    boxShadow: {
      default: '0 1px 2px rgba(15,15,15,0.05), inset 0 1px 0 rgba(255,255,255,0.55)',
      [stylex.when.ancestor('[class~="dark"]')]:
        '0 1px 2px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.06)',
    },
  },
  pageTitle: {
    marginBottom: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  pageTitleIcon: {
    position: 'relative',
    zIndex: 2,
    marginBottom: {
      default: '0.75rem',
      '@media (min-width: 640px)': '0.875rem',
    },
  },
  pageTitleHeading: {
    maxWidth: '48rem',
    fontSize: 40,
    fontWeight: 700,
    lineHeight: 1.15,
    letterSpacing: '-0.01em',
    color: colors.foreground,
    textWrap: 'balance',
  },
  pageTitleMeta: {
    marginTop: '0.625rem',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '0.375rem',
  },
  pageTitleDesc: {
    marginTop: '0.75rem',
    maxWidth: '42rem',
    fontSize: 16,
    lineHeight: 1.55,
    color: colors.mutedForeground,
  },
  statGrid: {
    marginBlock: '0.75rem',
    display: 'grid',
    gap: '0.5rem',
  },
  statCols2: {
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  },
  statCols3: {
    gridTemplateColumns: {
      default: '1fr',
      '@media (min-width: 640px)': 'repeat(3, minmax(0, 1fr))',
    },
  },
  statCols4: {
    gridTemplateColumns: {
      default: 'repeat(2, minmax(0, 1fr))',
      '@media (min-width: 640px)': 'repeat(4, minmax(0, 1fr))',
    },
  },
  statCard: {
    borderRadius: 4,
    paddingInline: '0.75rem',
    paddingBlock: '0.75rem',
    textAlign: 'center',
  },
  statSurface0: { backgroundColor: 'rgba(35,131,226,0.12)' },
  statSurface1: { backgroundColor: 'rgba(15,123,108,0.12)' },
  statSurface2: { backgroundColor: 'rgba(105,64,165,0.12)' },
  statSurface3: { backgroundColor: 'rgba(233,168,0,0.14)' },
  statValue: {
    fontSize: 24,
    fontWeight: 700,
    letterSpacing: '-0.02em',
    lineHeight: 1,
  },
  statValue0: {
    color: {
      default: '#0b6e99',
      [stylex.when.ancestor('[class~="dark"]')]: '#6cb5f9',
    },
  },
  statValue1: {
    color: {
      default: '#0f7b6c',
      [stylex.when.ancestor('[class~="dark"]')]: '#4dab9a',
    },
  },
  statValue2: {
    color: {
      default: '#6940a5',
      [stylex.when.ancestor('[class~="dark"]')]: '#9a6dd7',
    },
  },
  statValue3: {
    color: {
      default: '#9a6700',
      [stylex.when.ancestor('[class~="dark"]')]: '#ffdc49',
    },
  },
  statLabel: {
    marginTop: '0.375rem',
    fontSize: 12,
    lineHeight: 1.375,
    color: colors.mutedForeground,
  },
  ctaSection: {
    marginBlock: '0.5rem',
  },
  ctaPanel: {
    display: 'flex',
    gap: '0.625rem',
    borderRadius: 4,
    backgroundColor: 'color-mix(in srgb, var(--primary) 12%, transparent)',
    paddingInline: '0.875rem',
    paddingBlock: '0.875rem',
  },
  ctaIcon: {
    marginTop: '0.125rem',
    flexShrink: 0,
    fontSize: 18,
  },
  ctaBody: {
    minWidth: 0,
    flex: 1,
  },
  ctaRow: {
    display: 'flex',
    flexDirection: {
      default: 'column',
      '@media (min-width: 640px)': 'row',
    },
    gap: '1rem',
    alignItems: {
      default: null,
      '@media (min-width: 640px)': 'flex-start',
    },
    justifyContent: {
      default: null,
      '@media (min-width: 640px)': 'space-between',
    },
  },
  ctaTitle: {
    marginBottom: '0.25rem',
    fontSize: 16,
    fontWeight: 600,
    color: colors.foreground,
  },
  ctaText: {
    fontSize: 15,
    lineHeight: 1.625,
    color: 'color-mix(in srgb, var(--foreground) 85%, transparent)',
  },
  ctaTagline: {
    marginTop: '0.5rem',
    borderLeftWidth: 3,
    borderLeftStyle: 'solid',
    borderLeftColor: {
      default: 'rgba(55,53,47,0.16)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.16)',
    },
    paddingLeft: '0.75rem',
    fontSize: 14,
    fontStyle: 'italic',
    lineHeight: 1.625,
    color: colors.mutedForeground,
  },
  ctaFooter: {
    marginTop: '1rem',
    borderTopWidth: 1,
    borderTopStyle: 'solid',
    borderTopColor: {
      default: 'rgba(55,53,47,0.08)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.08)',
    },
    paddingTop: '0.75rem',
  },
  blockText: {
    fontSize: 16,
    lineHeight: 1.5,
    color: 'color-mix(in srgb, var(--foreground) 90%, transparent)',
  },
  blockHeading: {
    marginBottom: '0.75rem',
    marginTop: '2rem',
    fontSize: 24,
    fontWeight: 600,
    lineHeight: 1.3,
    letterSpacing: '-0.01em',
    color: colors.foreground,
  },
  divider: {
    marginBlock: '1.5rem',
    borderWidth: 0,
    borderTopWidth: 1,
    borderTopStyle: 'solid',
    borderTopColor: {
      default: 'rgba(55,53,47,0.09)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.09)',
    },
  },
  callout: {
    marginBlock: '0.5rem',
    display: 'flex',
    gap: '0.625rem',
    borderRadius: 4,
    backgroundColor: 'rgba(233,168,0,0.12)',
    paddingInline: '0.875rem',
    paddingBlock: '0.75rem',
  },
  calloutIcon: {
    marginTop: '0.125rem',
    flexShrink: 0,
    fontSize: 18,
    lineHeight: 1,
  },
  calloutBody: {
    fontSize: 15,
    lineHeight: 1.5,
    color: 'color-mix(in srgb, var(--foreground) 90%, transparent)',
  },
  bullets: {
    marginBlock: '0.5rem',
    listStyleType: 'disc',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.375rem',
    paddingLeft: '1.75rem',
    fontSize: 16,
    lineHeight: 1.55,
    color: colors.foreground,
    '::marker': {
      color: colors.mutedForeground,
    },
  },
  bulletItem: {
    paddingLeft: '0.25rem',
  },
  propsTable: {
    marginBlock: '0.75rem',
    maxWidth: '36rem',
  },
  propRow: {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: '0.25rem',
    borderRadius: 4,
    paddingInline: '0.25rem',
    paddingBlock: '0.375rem',
    backgroundColor: {
      default: 'transparent',
      ':hover': 'rgba(55,53,47,0.04)',
    },
    transitionProperty: 'color, background-color, border-color',
    transitionDuration: '150ms',
    '@media (min-width: 640px)': {
      gridTemplateColumns: 'minmax(0,10rem) 1fr',
      alignItems: 'center',
      gap: '0.5rem',
    },
  },
  propRowDarkHover: {
    backgroundColor: {
      default: null,
      [stylex.when.ancestor('[class~="dark"]')]: {
        default: null,
        ':hover': 'rgba(255,255,255,0.04)',
      },
    },
  },
  propLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.375rem',
    fontSize: 14,
    color: colors.mutedForeground,
  },
  propIcon: {
    display: 'flex',
    width: '1rem',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 13,
  },
  propValue: {
    minWidth: 0,
    fontSize: 14,
    color: colors.foreground,
  },
})

const infoFactToneStyle = {
  rose: styles.infoRose,
  yellow: styles.infoYellow,
  blue: styles.infoBlue,
  sky: styles.infoSky,
} as const

const infoFactIcon: Record<InfoFactTone, string> = {
  rose: '🏠',
  yellow: '🎓',
  blue: '💬',
  sky: '❤️',
}

const statSurfaces = [
  styles.statSurface0,
  styles.statSurface1,
  styles.statSurface2,
  styles.statSurface3,
] as const

const statValues = [
  styles.statValue0,
  styles.statValue1,
  styles.statValue2,
  styles.statValue3,
] as const

export function PageShell({
  cover,
  children,
  className,
}: {
  cover?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <div {...sx(styles.pageWrap, 'streaming-page')}>
      {cover}
      <article
        {...sx(
          styles.page,
          'notion-page',
          cover ? styles.pageWithCover : styles.pageNoCover,
          cover ? 'notion-page--with-cover' : null,
          className,
        )}
      >
        {children}
      </article>
    </div>
  )
}

export function PageHero({
  name,
  title,
  subtitle,
  tagline,
  photo,
  circular = false,
}: {
  name: string
  title: string
  subtitle?: string
  tagline?: string
  photo: ReactNode
  circular?: boolean
}) {
  return (
    <div {...sx(styles.hero)}>
      <div {...sx(styles.heroPhoto, circular ? styles.heroPhotoRound : styles.heroPhotoSquare)}>
        {photo}
      </div>
      <div {...sx(styles.heroCopy)}>
        <p {...sx(styles.heroName)}>{name}</p>
        <p {...sx(styles.heroTitle)}>{title}</p>
        {tagline ? <p {...sx(styles.heroTagline)}>{tagline}</p> : null}
        {subtitle ? <p {...sx(styles.heroSubtitle)}>{subtitle}</p> : null}
      </div>
    </div>
  )
}

export function BioTagPills({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul {...sx(styles.tagList, className)}>
      {items.map((item) => {
        const meta = getNotionTagMeta(item)
        return (
          <li key={item} {...sx(styles.tagPill, notionTagStyles[meta.color])}>
            {meta.icon ? (
              <BrandIcon
                slug={meta.icon}
                size={14}
                className={sx(shared.shrink0).className}
                label={item}
              />
            ) : null}
            <span>{item}</span>
          </li>
        )
      })}
    </ul>
  )
}

export function SectionAnchorNav({
  label,
  items,
  activeId,
}: {
  label: string
  items: Array<{ id: string; label: string; icon?: string }>
  activeId?: string
}) {
  return (
    <nav {...sx(styles.sectionNav, 'notion-block')} aria-label={label}>
      <p {...sx(styles.sectionNavLabel)}>{label}</p>
      <ul {...sx(styles.sectionNavList)}>
        {items.map((item) => {
          const active = activeId === item.id
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active ? 'location' : undefined}
                {...sx(
                  styles.sectionNavLink,
                  active ? styles.sectionNavLinkActive : styles.sectionNavLinkIdle,
                )}
              >
                {item.label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export function SectionTabs({
  label,
  items,
  value,
  onChange,
}: {
  label?: string
  items: Array<{ id: string; label: string; icon?: string }>
  value: string
  onChange: (id: string) => void
}) {
  return (
    <div {...sx(styles.tabsWrap)}>
      {label ? <p {...sx(styles.sectionNavLabel)}>{label}</p> : null}
      <div role="tablist" aria-label={label} {...sx(styles.tabsList)}>
        {items.map((item) => {
          const active = value === item.id
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={active}
              aria-controls={`panel-${item.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => onChange(item.id)}
              {...sx(styles.tab, active ? styles.tabActive : styles.tabIdle)}
            >
              {item.icon ? (
                <span {...sx(styles.tabIcon)} aria-hidden>
                  {item.icon}
                </span>
              ) : null}
              <span>{item.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function GreetingTitle({ greeting, role }: { greeting: string; role: string }) {
  return (
    <h1 {...sx(styles.greeting)}>
      {greeting} {role}
    </h1>
  )
}

export function TwoColumnCards({
  left,
  right,
}: {
  left: { icon: string; title: string; body: string }
  right: { icon: string; title: string; body: string }
}) {
  return (
    <div {...sx(styles.twoCol)}>
      {[left, right].map((column) => (
        <section key={column.title} {...sx(styles.twoColCard)}>
          <h2 {...sx(styles.twoColTitle)}>
            <span aria-hidden>{column.icon}</span>
            {column.title}
          </h2>
          <p {...sx(styles.twoColBody)}>{column.body}</p>
        </section>
      ))}
    </div>
  )
}

export function InfoFactGrid({
  items,
}: {
  items: Array<{ label: string; value: string; tone: InfoFactTone; icon?: string }>
}) {
  return (
    <div {...sx(styles.infoGrid)}>
      {items.map((item) => (
        <div key={item.label} {...sx(styles.infoCard, infoFactToneStyle[item.tone])}>
          <span {...sx(styles.infoIcon)} aria-hidden>
            {item.icon ?? infoFactIcon[item.tone]}
          </span>
          <div {...sx(styles.minW0)}>
            <p {...sx(styles.infoLabel)}>{item.label}</p>
            <p {...sx(styles.infoValue)}>{item.value}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export function PageNavPills({
  items,
}: {
  items: Array<{ href: string; icon: string; label: string }>
}) {
  return (
    <nav {...sx(styles.navPills)} aria-label="Quick navigation">
      {items.map((item) => (
        <a key={item.href} href={item.href} className="notion-page-mention">
          <span aria-hidden>{item.icon}</span>
          <span {...sx(styles.navPillLabel)}>{item.label}</span>
        </a>
      ))}
    </nav>
  )
}

export function SkillFeatureGrid({
  items,
}: {
  items: Array<{ id: string; icon?: string; title: string; description: string }>
}) {
  return (
    <ul {...sx(styles.skillList)}>
      {items.map((item) => (
        <li key={item.title} {...sx(styles.skillCard, styles.skillCardDarkHover)}>
          <div {...sx(styles.skillHead)}>
            <span {...sx(styles.skillEmoji)} aria-hidden>
              {item.icon ?? '•'}
            </span>
            <h3 {...sx(styles.skillTitle)}>{item.title}</h3>
          </div>
          <p {...sx(styles.skillDesc)}>{item.description}</p>
        </li>
      ))}
    </ul>
  )
}

export function NotionDatabase({
  columns,
  rows,
  onRowSelect,
}: {
  columns: string[]
  rows: Array<{
    id: string
    href: string
    icon: ReactNode
    cells: [string, string, string]
  }>
  onRowSelect?: (id: string) => void
}) {
  const rowProps = sx(styles.dbRow, styles.dbRowDarkHover)
  return (
    <div {...sx(styles.db)}>
      <div {...sx(styles.dbHead)}>
        {columns.map((column) => (
          <span key={column} {...sx(styles.dbHeadCell)}>
            {column}
          </span>
        ))}
      </div>
      <ul>
        {rows.map((row) => {
          const body = (
            <>
              <span {...sx(styles.dbName)}>
                <span {...sx(shared.shrink0)}>{row.icon}</span>
                <span {...sx(styles.truncate)}>{row.cells[0]}</span>
              </span>
              <span {...sx(styles.dbMuted)}>{row.cells[1]}</span>
              <span {...sx(styles.dbMuted)}>{row.cells[2]}</span>
            </>
          )

          return (
            <li key={row.id} {...sx(styles.dbItem)}>
              {onRowSelect ? (
                <button type="button" {...rowProps} onClick={() => onRowSelect(row.id)}>
                  {body}
                </button>
              ) : (
                <a href={row.href} {...rowProps}>
                  {body}
                </a>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function CaseStudySection({
  title,
  id,
  children,
}: {
  title: string
  id?: string
  children: ReactNode
}) {
  return (
    <section {...sx(styles.caseStudy)}>
      <h2 id={id} {...sx(styles.caseStudyTitle)}>
        {title}
      </h2>
      <div {...sx(styles.caseStudyBody)}>{children}</div>
    </section>
  )
}

export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  const linkProps = sx(styles.backLink, 'notion-back-link')
  return (
    <NotionLink href={href} className={linkProps.className} style={linkProps.style}>
      <span {...sx(styles.backLinkIcon)} aria-hidden>
        <ChevronLeft {...sx(shared.iconSm)} strokeWidth={2.25} />
      </span>
      <span {...sx(styles.backLinkText)}>{children}</span>
    </NotionLink>
  )
}

function PageEmojiIcon({ children }: { children: ReactNode }) {
  return (
    <span {...sx(styles.emojiIcon)} aria-hidden>
      {children}
    </span>
  )
}

export function PageTitle({
  children,
  icon,
  description,
  meta,
}: {
  children: ReactNode
  fileName?: string
  icon?: ReactNode
  description?: ReactNode
  meta?: ReactNode
}) {
  const resolvedIcon =
    icon == null ? null : typeof icon === 'string' ? <PageEmojiIcon>{icon}</PageEmojiIcon> : icon

  return (
    <header {...sx(styles.pageTitle, 'notion-page-title')}>
      {resolvedIcon ? (
        <div {...sx(styles.pageTitleIcon, 'page-title-icon')}>{resolvedIcon}</div>
      ) : null}
      <h1 {...sx(styles.pageTitleHeading)}>{children}</h1>
      {meta ? <div {...sx(styles.pageTitleMeta)}>{meta}</div> : null}
      {description ? <p {...sx(styles.pageTitleDesc)}>{description}</p> : null}
    </header>
  )
}

export function StatGrid({ items }: { items: Array<{ value: string; label: string }> }) {
  return (
    <div
      {...sx(
        styles.statGrid,
        items.length <= 2 && styles.statCols2,
        items.length === 3 && styles.statCols3,
        items.length >= 4 && styles.statCols4,
      )}
    >
      {items.map((item, index) => (
        <div key={item.label} {...sx(styles.statCard, statSurfaces[index % statSurfaces.length])}>
          <p {...sx(styles.statValue, statValues[index % statValues.length])}>{item.value}</p>
          <p {...sx(styles.statLabel)}>{item.label}</p>
        </div>
      ))}
    </div>
  )
}

export function AboutCtaPanel({
  title,
  body,
  tagline,
  action,
  footer,
}: {
  title: string
  body: string
  tagline?: string
  action: ReactNode
  footer?: ReactNode
}) {
  return (
    <section {...sx(styles.ctaSection)}>
      <div {...sx(styles.ctaPanel, 'page-cta-panel')}>
        <span {...sx(styles.ctaIcon)} aria-hidden>
          ✉️
        </span>
        <div {...sx(styles.ctaBody)}>
          <div {...sx(styles.ctaRow)}>
            <div {...sx(styles.minW0)}>
              <h2 {...sx(styles.ctaTitle)}>{title}</h2>
              <p {...sx(styles.ctaText)}>{body}</p>
              {tagline ? <p {...sx(styles.ctaTagline)}>{tagline}</p> : null}
            </div>
            <div {...sx(shared.shrink0)}>{action}</div>
          </div>
          {footer ? <div {...sx(styles.ctaFooter)}>{footer}</div> : null}
        </div>
      </div>
    </section>
  )
}

/** Alias for reusable end-of-page CTA. */
export { AboutCtaPanel as PageCtaPanelBase }

export function BlockText({ children, className }: { children: ReactNode; className?: string }) {
  return <p {...sx(styles.blockText, className)}>{children}</p>
}

export function BlockHeading({ children, className }: { children: ReactNode; className?: string }) {
  return <h2 {...sx(styles.blockHeading, className)}>{children}</h2>
}

export function BlockDivider() {
  return <hr {...sx(styles.divider)} />
}

export function BlockCallout({
  icon = '💡',
  children,
}: {
  icon?: string
  variant?: 'default' | 'idea' | 'info'
  children: ReactNode
}) {
  return (
    <div {...sx(styles.callout)}>
      <span {...sx(styles.calloutIcon)} aria-hidden>
        {icon}
      </span>
      <div {...sx(styles.calloutBody)}>{children}</div>
    </div>
  )
}

export function BlockBullets({ items }: { items: readonly string[] }) {
  return (
    <ul {...sx(styles.bullets)}>
      {items.map((item) => (
        <li key={item} {...sx(styles.bulletItem)}>
          {item}
        </li>
      ))}
    </ul>
  )
}

export function PropertyTable({ children }: { children: ReactNode }) {
  return (
    <section {...sx(styles.propsTable)} aria-label="Page properties">
      <dl>{children}</dl>
    </section>
  )
}

export function PropertyRow({
  icon,
  label,
  children,
}: {
  icon?: ReactNode
  label: string
  children: ReactNode
}) {
  return (
    <div {...sx(styles.propRow, styles.propRowDarkHover)}>
      <dt {...sx(styles.propLabel)}>
        {icon ? (
          <span {...sx(styles.propIcon)} aria-hidden>
            {icon}
          </span>
        ) : null}
        <span>{label}</span>
      </dt>
      <dd {...sx(styles.propValue)}>{children}</dd>
    </div>
  )
}

export function TagList({ tags }: { tags: string[] }) {
  return (
    <ul {...sx(styles.tagList)}>
      {tags.map((tag) => {
        const meta = getNotionTagMeta(tag)
        return (
          <li key={tag} {...sx(styles.tagPill, notionTagStyles[meta.color])}>
            {meta.icon ? (
              <BrandIcon
                slug={meta.icon}
                size={14}
                className={sx(shared.shrink0).className}
                label={tag}
              />
            ) : null}
            <span>{tag}</span>
          </li>
        )
      })}
    </ul>
  )
}
