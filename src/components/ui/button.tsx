import { Slot } from '@radix-ui/react-slot'
import * as stylex from '@stylexjs/stylex'
import type { ButtonHTMLAttributes } from 'react'
import { sx } from '@/lib/sx'
import { colors } from '@/styles/tokens.stylex'

const styles = stylex.create({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.375rem',
    whiteSpace: 'nowrap',
    borderRadius: '0.25rem',
    fontSize: 13,
    fontWeight: 500,
    transitionProperty: 'color, background-color, opacity',
    transitionDuration: '150ms',
    outline: {
      default: null,
      ':focus-visible': 'none',
    },
    boxShadow: {
      default: null,
      ':focus-visible': '0 0 0 1px var(--ring)',
    },
    pointerEvents: {
      default: null,
      ':disabled': 'none',
    },
    opacity: {
      default: 1,
      ':disabled': 0.5,
    },
  },
  default: {
    backgroundColor: colors.primary,
    color: colors.primaryForeground,
    opacity: {
      default: 1,
      ':hover': 0.9,
    },
  },
  secondary: {
    backgroundColor: colors.secondary,
    color: colors.secondaryForeground,
    opacity: {
      default: 1,
      ':hover': 0.8,
    },
  },
  ghost: {
    backgroundColor: {
      default: 'transparent',
      ':hover': colors.accent,
    },
    color: {
      default: 'inherit',
      ':hover': colors.accentForeground,
    },
  },
  outline: {
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: colors.border,
    backgroundColor: {
      default: colors.background,
      ':hover': colors.accent,
    },
  },
  sizeDefault: {
    height: '2rem',
    paddingInline: '0.75rem',
    paddingBlock: '0.375rem',
  },
  sizeSm: {
    height: '1.75rem',
    borderRadius: '0.25rem',
    paddingInline: '0.625rem',
    fontSize: 12,
  },
  sizeIcon: {
    height: '1.75rem',
    width: '1.75rem',
  },
})

type ButtonVariant = 'default' | 'secondary' | 'ghost' | 'outline'
type ButtonSize = 'default' | 'sm' | 'icon'

export function Button({
  className,
  variant = 'default',
  size = 'default',
  asChild = false,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
  asChild?: boolean
}) {
  const Comp = asChild ? Slot : 'button'
  return (
    <Comp
      {...props}
      {...sx(
        styles.base,
        styles[variant],
        size === 'sm' ? styles.sizeSm : size === 'icon' ? styles.sizeIcon : styles.sizeDefault,
        className,
      )}
    />
  )
}
