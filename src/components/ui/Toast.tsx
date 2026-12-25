'use client'

import * as stylex from '@stylexjs/stylex'
import { AnimatePresence, motion } from 'motion/react'
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { createPortal } from 'react-dom'
import { useMotionDisabled } from '@/hooks/useMotionDisabled'
import { sx } from '@/lib/sx'
import { colors } from '@/styles/tokens.stylex'

export type ToastPayload = {
  id?: string
  icon?: string
  title: string
  description?: string
  durationMs?: number
}

type ToastItem = Required<Pick<ToastPayload, 'id' | 'title'>> &
  Omit<ToastPayload, 'id' | 'title'> & { durationMs: number }

type ToastContextValue = {
  toast: (payload: ToastPayload) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

let toastSeq = 0

const styles = stylex.create({
  viewport: {
    pointerEvents: 'none',
    position: 'fixed',
    left: 0,
    right: 0,
    bottom: '1.25rem',
    zIndex: 2147483001,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.5rem',
    paddingInline: '1rem',
    '@media print': {
      display: 'none',
    },
  },
  toast: {
    pointerEvents: 'auto',
    width: '100%',
    maxWidth: '24rem',
    borderRadius: 8,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: {
      default: 'rgba(55,53,47,0.12)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.12)',
    },
    backgroundColor: 'color-mix(in srgb, var(--editor-surface) 94%, var(--primary))',
    paddingInline: '0.875rem',
    paddingBlock: '0.75rem',
    boxShadow: '0 12px 40px -18px rgba(15,40,42,0.55)',
  },
  row: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.625rem',
  },
  icon: {
    marginTop: '0.125rem',
    fontSize: 18,
    lineHeight: 1,
  },
  copy: {
    minWidth: 0,
  },
  title: {
    fontSize: 14,
    fontWeight: 600,
    letterSpacing: '-0.01em',
    color: colors.foreground,
  },
  description: {
    marginTop: '0.125rem',
    fontSize: 13,
    lineHeight: 1.375,
    color: colors.mutedForeground,
  },
  close: {
    marginLeft: 'auto',
    flexShrink: 0,
    borderRadius: 4,
    paddingInline: '0.375rem',
    paddingBlock: '0.125rem',
    fontSize: 12,
    color: {
      default: colors.mutedForeground,
      ':hover': colors.foreground,
    },
    backgroundColor: {
      default: 'transparent',
      ':hover': 'rgba(55,53,47,0.08)',
    },
    transitionProperty: 'color, background-color',
    transitionDuration: '150ms',
  },
})

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([])
  const [mounted, setMounted] = useState(false)
  const motionOff = useMotionDisabled()

  useEffect(() => {
    setMounted(true)
  }, [])

  const dismiss = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const toast = useCallback(
    (payload: ToastPayload) => {
      const id = payload.id ?? `toast-${++toastSeq}`
      const durationMs = payload.durationMs ?? 3800
      setItems((prev) => [
        ...prev.filter((item) => item.id !== id),
        {
          id,
          icon: payload.icon,
          title: payload.title,
          description: payload.description,
          durationMs,
        },
      ])
      window.setTimeout(() => dismiss(id), durationMs)
    },
    [dismiss],
  )

  const value = useMemo(() => ({ toast }), [toast])

  return (
    <ToastContext.Provider value={value}>
      {children}
      {mounted
        ? createPortal(
            <div {...sx(styles.viewport)} aria-live="polite">
              <AnimatePresence mode="sync">
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    role="status"
                    initial={motionOff ? false : { opacity: 0, y: 14, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={motionOff ? undefined : { opacity: 0, y: 8, scale: 0.97 }}
                    transition={
                      motionOff
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 28, mass: 0.7 }
                    }
                    {...sx(styles.toast)}
                  >
                    <div {...sx(styles.row)}>
                      <span {...sx(styles.icon)} aria-hidden>
                        {item.icon ?? '✨'}
                      </span>
                      <div {...sx(styles.copy)}>
                        <p {...sx(styles.title)}>{item.title}</p>
                        {item.description ? (
                          <p {...sx(styles.description)}>{item.description}</p>
                        ) : null}
                      </div>
                      <button
                        type="button"
                        onClick={() => dismiss(item.id)}
                        {...sx(styles.close)}
                        aria-label="Close"
                      >
                        ✕
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>,
            document.body,
          )
        : null}
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) {
    throw new Error('useToast must be used within ToastProvider')
  }
  return ctx
}
