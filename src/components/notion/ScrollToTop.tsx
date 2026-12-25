'use client'

import * as stylex from '@stylexjs/stylex'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { ArrowUp } from '@/components/icons/pulso'
import { Button } from '@/components/ui/button'
import { useMotionDisabled } from '@/hooks/useMotionDisabled'
import { type Lang, translations } from '@/i18n/translations'
import { sx } from '@/lib/sx'
import { shared } from '@/styles/shared.stylex'
import { colors } from '@/styles/tokens.stylex'
import { MOTION_EASE } from './motion'

const SCROLL_THRESHOLD = 320

const styles = stylex.create({
  wrap: {
    position: 'fixed',
    bottom: {
      default: '1rem',
      '@media (min-width: 640px)': '1.5rem',
    },
    zIndex: 30,
  },
  wrapDefaultRight: {
    right: {
      default: '1rem',
      '@media (min-width: 640px)': '1.5rem',
    },
  },
  wrapLeft: {
    left: {
      default: '1rem',
      '@media (min-width: 640px)': '1.5rem',
    },
    zIndex: 20,
  },
  button: {
    height: '2.5rem',
    width: '2.5rem',
    borderRadius: 9999,
    borderColor: {
      default: 'rgba(55,53,47,0.12)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.12)',
    },
    backgroundColor: {
      default: 'color-mix(in srgb, var(--background) 95%, transparent)',
      ':hover': 'rgba(55,53,47,0.06)',
    },
    color: colors.foreground,
    boxShadow: '0 8px 24px -12px rgba(15,15,15,0.45)',
    backdropFilter: 'blur(4px)',
    transitionProperty: 'background-color, transform',
    transitionDuration: '150ms',
    transform: {
      default: null,
      ':hover': 'scale(1.05)',
    },
  },
  buttonDarkHover: {
    backgroundColor: {
      default: null,
      [stylex.when.ancestor('[class~="dark"]')]: {
        default: 'color-mix(in srgb, var(--background) 95%, transparent)',
        ':hover': 'rgba(255,255,255,0.08)',
      },
    },
  },
})

type ScrollToTopProps = {
  lang: Lang
  targetId?: string
  className?: string
  side?: 'left' | 'right'
}

export function ScrollToTop({
  lang,
  targetId = 'main-content',
  className,
  side = 'right',
}: ScrollToTopProps) {
  const [visible, setVisible] = useState(false)
  const label = translations[lang].ui.scrollToTop
  const reduce = useMotionDisabled()

  useEffect(() => {
    const pane = document.getElementById(targetId)
    if (!pane) return

    const onScroll = () => {
      setVisible(pane.scrollTop > SCROLL_THRESHOLD)
    }

    onScroll()
    pane.addEventListener('scroll', onScroll, { passive: true })
    return () => pane.removeEventListener('scroll', onScroll)
  }, [targetId])

  const scrollToTop = () => {
    const pane = document.getElementById(targetId)
    if (!pane) return
    pane.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  const buttonClass = sx(styles.button, styles.buttonDarkHover).className

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          {...sx(
            styles.wrap,
            side === 'left' ? styles.wrapLeft : styles.wrapDefaultRight,
            className,
          )}
          initial={reduce ? false : { opacity: 0, y: 12, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? undefined : { opacity: 0, y: 8, scale: 0.94 }}
          transition={{ duration: 0.28, ease: MOTION_EASE }}
        >
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={scrollToTop}
            aria-label={label}
            title={label}
            className={buttonClass}
          >
            <ArrowUp {...sx(shared.iconSm)} strokeWidth={2} />
          </Button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
