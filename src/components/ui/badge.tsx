import * as stylex from '@stylexjs/stylex'
import type { HTMLAttributes } from 'react'
import { sx } from '@/lib/sx'
import { colors } from '@/styles/tokens.stylex'

const styles = stylex.create({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: 'solid',
    paddingInline: '0.625rem',
    paddingBlock: '0.125rem',
    fontSize: 12,
    fontWeight: 500,
    transitionProperty: 'color, background-color, border-color',
    transitionDuration: '150ms',
  },
  default: {
    borderColor: 'transparent',
    backgroundColor: colors.secondary,
    color: colors.secondaryForeground,
  },
  outline: {
    borderColor: colors.border,
    color: colors.foreground,
  },
  success: {
    borderColor: 'transparent',
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    color: {
      default: '#047857',
      [stylex.when.ancestor('[class~="dark"]')]: '#6ee7b7',
    },
  },
})

type BadgeVariant = 'default' | 'outline' | 'success'

export function Badge({
  className,
  variant = 'default',
  ...props
}: HTMLAttributes<HTMLDivElement> & { variant?: BadgeVariant }) {
  return <div {...props} {...sx(styles.base, styles[variant], className)} />
}
