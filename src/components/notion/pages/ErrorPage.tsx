'use client'

import * as stylex from '@stylexjs/stylex'
import { motion } from 'motion/react'
import { type Lang, translations } from '@/i18n/translations'
import { pageHref } from '@/lib/portfolio-route'
import { sx } from '@/lib/sx'
import { BlockText, PageShell, PageTitle } from '../blocks'
import { getNotionPages } from '../nav'
import { BlockCalloutRich, BlockQuote } from '../notion-blocks'
import type { PortfolioError } from '../portfolio-error'
import {
  AnimatedExploreLinks,
  createDemoPortfolioError,
  StatusBackLink,
  StatusDetail,
  StatusPageRoot,
  StatusRetryButton,
  StatusStackTrace,
  staggerContainer,
  staggerItem,
} from './status-page-parts'

const styles = stylex.create({
  quote: {
    marginTop: '1.5rem',
  },
  retry: {
    marginTop: '1.25rem',
  },
  tip: {
    marginTop: '1rem',
  },
})

type ErrorPageProps = {
  lang: Lang
  error?: PortfolioError
  demo?: boolean
  onRetry?: () => void
}

export function ErrorPage({ lang, error, demo = false, onRetry }: ErrorPageProps) {
  const ui = translations[lang].ui
  const pages = getNotionPages(lang).map((page) => ({
    ...page,
    href: pageHref(lang, page.id),
  }))
  const resolvedError = error ?? (demo ? createDemoPortfolioError() : undefined)
  const detail = resolvedError?.message ?? (demo ? ui.notionErrorDemoDetail : undefined)
  const handleRetry =
    onRetry ??
    (demo
      ? () => {
          if (typeof window !== 'undefined') window.location.reload()
        }
      : undefined)

  return (
    <PageShell>
      <StatusPageRoot watermark={ui.notionErrorWatermark} watermarkVariant="error">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible">
          <motion.div variants={staggerItem}>
            <StatusBackLink href={pageHref(lang, 'about')}>{ui.notionBackHome}</StatusBackLink>
          </motion.div>

          <motion.div variants={staggerItem}>
            <PageTitle icon="🧭">{ui.notionErrorHeading}</PageTitle>
          </motion.div>

          <motion.div variants={staggerItem}>
            <BlockText>{ui.notionErrorBody}</BlockText>
          </motion.div>

          {detail ? <StatusDetail label={ui.notionErrorDetailLabel} value={detail} /> : null}

          <motion.div variants={staggerItem} {...sx(styles.quote)}>
            <BlockQuote>{ui.notionErrorQuote}</BlockQuote>
          </motion.div>

          {handleRetry ? (
            <div {...sx(styles.retry)}>
              <StatusRetryButton label={ui.notionErrorRetry} onClick={handleRetry} />
            </div>
          ) : null}

          <motion.div variants={staggerItem} {...sx(styles.tip)}>
            <BlockCalloutRich title={ui.notionErrorTipTitle} variant="warning">
              {ui.notionErrorTipBody}
            </BlockCalloutRich>
          </motion.div>

          {resolvedError ? (
            <StatusStackTrace title={ui.notionErrorStackTitle} error={resolvedError} />
          ) : null}
        </motion.div>

        <AnimatedExploreLinks title={ui.notionNotFoundExplore} pages={pages} />
      </StatusPageRoot>
    </PageShell>
  )
}
