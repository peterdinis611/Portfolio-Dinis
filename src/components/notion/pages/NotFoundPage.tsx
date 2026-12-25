'use client'

import * as stylex from '@stylexjs/stylex'
import { motion } from 'motion/react'
import { type Lang, translations } from '@/i18n/translations'
import { pageHref } from '@/lib/portfolio-route'
import { sx } from '@/lib/sx'
import { BlockText, PageShell, PageTitle } from '../blocks'
import { getNotionPages } from '../nav'
import { BlockCalloutRich, BlockQuote } from '../notion-blocks'
import {
  AnimatedExploreLinks,
  StatusBackLink,
  StatusDetail,
  StatusPageRoot,
  staggerContainer,
  staggerItem,
} from './status-page-parts'

const styles = stylex.create({
  quote: {
    marginTop: '1.5rem',
  },
  tip: {
    marginTop: '1rem',
  },
})

export function NotFoundPage({ lang, attemptedPath }: { lang: Lang; attemptedPath?: string }) {
  const ui = translations[lang].ui
  const pages = getNotionPages(lang).map((page) => ({
    ...page,
    href: pageHref(lang, page.id),
  }))

  return (
    <PageShell>
      <StatusPageRoot watermark={ui.notionNotFoundWatermark} watermarkVariant="not-found">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible">
          <motion.div variants={staggerItem}>
            <StatusBackLink href={pageHref(lang, 'about')}>{ui.notionBackHome}</StatusBackLink>
          </motion.div>

          <motion.div variants={staggerItem}>
            <PageTitle icon="🔎">{ui.notionNotFoundHeading}</PageTitle>
          </motion.div>

          <motion.div variants={staggerItem}>
            <BlockText>{ui.notionNotFoundBody}</BlockText>
          </motion.div>

          {attemptedPath ? (
            <StatusDetail label={ui.notionNotFoundPathLabel} value={`/${attemptedPath}`} />
          ) : null}

          <motion.div variants={staggerItem} {...sx(styles.quote)}>
            <BlockQuote>{ui.notionNotFoundQuote}</BlockQuote>
          </motion.div>

          <motion.div variants={staggerItem} {...sx(styles.tip)}>
            <BlockCalloutRich title={ui.notionNotFoundTipTitle} variant="idea">
              {ui.notionNotFoundTipBody}
            </BlockCalloutRich>
          </motion.div>
        </motion.div>

        <AnimatedExploreLinks title={ui.notionNotFoundExplore} pages={pages} />
      </StatusPageRoot>
    </PageShell>
  )
}
