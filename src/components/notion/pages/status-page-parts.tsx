'use client'

import * as stylex from '@stylexjs/stylex'
import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { useEnterMotionReady } from '@/hooks/useEnterMotionReady'
import { sx } from '@/lib/sx'
import { colors, fonts } from '@/styles/tokens.stylex'
import { BackLink, BlockHeading } from '../blocks'
import {
  MOTION_EASE,
  MotionSection,
  staggerContainer,
  staggerItem,
  staggerItemLeft,
} from '../motion'
import { BlockDividerDots, BlockPageLink, BlockToggle } from '../notion-blocks'
import type { PortfolioError } from '../portfolio-error'

export const pageLinkStagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.04, delayChildren: 0.08 },
  },
}

const styles = stylex.create({
  root: {
    position: 'relative',
  },
  watermark: {
    pointerEvents: 'none',
    position: 'absolute',
    right: '-0.25rem',
    top: 0,
    zIndex: 0,
    userSelect: 'none',
    fontSize: 'clamp(4.5rem, 20vw, 8.5rem)',
    fontWeight: 700,
    lineHeight: 1,
    letterSpacing: '-0.05em',
    '@media (min-width: 640px)': {
      right: '0.5rem',
    },
  },
  watermarkNotFound: {
    color: 'color-mix(in srgb, var(--primary) 8%, transparent)',
  },
  watermarkError: {
    color: 'rgba(245, 158, 11, 0.1)',
  },
  content: {
    position: 'relative',
    zIndex: 10,
  },
  detail: {
    marginTop: '1rem',
    fontSize: 13,
    color: colors.mutedForeground,
  },
  detailLabel: {
    fontWeight: 500,
    color: 'color-mix(in srgb, var(--foreground) 80%, transparent)',
  },
  detailCode: {
    borderRadius: 2,
    backgroundColor: colors.muted,
    paddingInline: '0.375rem',
    paddingBlock: '0.125rem',
    fontFamily: fonts.mono,
    fontSize: 12,
    color: colors.foreground,
  },
  retry: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 2,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: colors.border,
    backgroundColor: {
      default: colors.background,
      ':hover': 'color-mix(in srgb, var(--muted) 60%, transparent)',
    },
    paddingInline: '0.75rem',
    paddingBlock: '0.375rem',
    fontFamily: fonts.mono,
    fontSize: 13,
    color: colors.foreground,
    transitionProperty: 'background-color',
    transitionDuration: '150ms',
  },
  stack: {
    marginTop: '1rem',
  },
  pre: {
    maxHeight: '18rem',
    overflow: 'auto',
    borderRadius: 6,
    backgroundColor: 'color-mix(in srgb, var(--muted) 50%, transparent)',
    padding: '0.75rem',
    fontFamily: fonts.mono,
    fontSize: 12,
    lineHeight: 1.625,
    color: colors.mutedForeground,
    whiteSpace: 'pre-wrap',
    overflowWrap: 'break-word',
  },
  explore: {
    marginTop: '2.5rem',
  },
  headingFlush: {
    marginTop: 0,
  },
  links: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.125rem',
  },
})

const watermarkTone = {
  'not-found': styles.watermarkNotFound,
  error: styles.watermarkError,
} as const

export function StatusPageRoot({
  watermark,
  watermarkVariant = 'not-found',
  children,
}: {
  watermark: string
  watermarkVariant?: keyof typeof watermarkTone
  children: ReactNode
}) {
  const enterReady = useEnterMotionReady()

  return (
    <div {...sx(styles.root)}>
      <motion.span
        {...sx(styles.watermark, watermarkTone[watermarkVariant])}
        initial={enterReady ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2, ease: MOTION_EASE }}
        aria-hidden
      >
        {watermark}
      </motion.span>
      <div {...sx(styles.content)}>{children}</div>
    </div>
  )
}

export function StatusDetail({ label, value }: { label: string; value: string }) {
  return (
    <motion.p variants={staggerItem} {...sx(styles.detail)}>
      <span {...sx(styles.detailLabel)}>{label}:</span>{' '}
      <code {...sx(styles.detailCode)}>{value}</code>
    </motion.p>
  )
}

export function StatusRetryButton({ label, onClick }: { label: string; onClick?: () => void }) {
  return (
    <motion.button
      type="button"
      variants={staggerItem}
      onClick={onClick}
      {...sx(styles.retry)}
      whileTap={{ scale: 0.98 }}
    >
      {label}
    </motion.button>
  )
}

export function createDemoPortfolioError(): PortfolioError {
  const error = new Error('ui is not defined') as PortfolioError
  error.name = 'ReferenceError'
  error.stack = [
    'ReferenceError: ui is not defined',
    '    at getProjectNavGroups (src/components/notion/nav.ts:47:14)',
    '    at NotionSidebar (src/components/notion/NotionSidebar.tsx:31:22)',
    '    at renderWithHooks (node_modules/react-dom/cjs/react-dom-client.development.js:15486:18)',
    '    at updateFunctionComponent (node_modules/react-dom/cjs/react-dom-client.development.js:19612:20)',
    '    at beginWork (node_modules/react-dom/cjs/react-dom-client.development.js:21631:16)',
  ].join('\n')
  error.componentStack = [
    '\n    at NotionSidebar (src/components/notion/NotionSidebar.tsx:18:3)',
    '    at NotionPortfolio (src/components/notion/NotionPortfolio.tsx:91:11)',
    '    at AppRoot (src/AppRoot.tsx:42:7)',
  ].join('\n')
  return error
}

export function formatPortfolioErrorStack(error: PortfolioError): string {
  const lines = [error.stack ?? `${error.name}: ${error.message}`]

  if (error.componentStack?.trim()) {
    lines.push('', '--- React component stack ---', error.componentStack.trim())
  }

  return lines.join('\n')
}

export function StatusStackTrace({ title, error }: { title: string; error: PortfolioError }) {
  const content = formatPortfolioErrorStack(error)
  if (!content.trim()) return null

  return (
    <motion.div variants={staggerItem} {...sx(styles.stack)}>
      <BlockToggle title={title} defaultOpen>
        <pre {...sx(styles.pre)}>{content}</pre>
      </BlockToggle>
    </motion.div>
  )
}

export function AnimatedExploreLinks({
  title,
  pages,
}: {
  title: string
  pages: Array<{ id: string; icon: string; label: string; href?: string }>
}) {
  return (
    <MotionSection delay={0.1} className={sx(styles.explore).className}>
      <motion.div
        initial={{ opacity: 0, scaleX: 0.35 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.45, delay: 0.55, ease: MOTION_EASE }}
        style={{ originX: 0 }}
      >
        <BlockDividerDots />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.38, delay: 0.62, ease: MOTION_EASE }}
      >
        <BlockHeading className={sx(styles.headingFlush).className}>{title}</BlockHeading>
      </motion.div>

      <motion.div
        {...sx(styles.links)}
        variants={pageLinkStagger}
        initial="hidden"
        animate="visible"
      >
        {pages.map((page) => (
          <motion.div
            key={page.id}
            variants={staggerItemLeft}
            whileHover={{ x: 3 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
          >
            <BlockPageLink href={page.href ?? '#'} icon={page.icon} label={page.label} />
          </motion.div>
        ))}
      </motion.div>
    </MotionSection>
  )
}

export function StatusBackLink({ href, children }: { href: string; children: ReactNode }) {
  return <BackLink href={href}>{children}</BackLink>
}

export { staggerContainer, staggerItem }
