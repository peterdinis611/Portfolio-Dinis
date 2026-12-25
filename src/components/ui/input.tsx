import * as stylex from '@stylexjs/stylex'
import type { InputHTMLAttributes } from 'react'
import { sx } from '@/lib/sx'
import { colors } from '@/styles/tokens.stylex'

const styles = stylex.create({
  root: {
    display: 'flex',
    height: '2.25rem',
    width: '100%',
    borderRadius: '0.375rem',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: colors.input,
    backgroundColor: colors.background,
    paddingInline: '0.75rem',
    paddingBlock: '0.25rem',
    fontSize: 14,
    boxShadow: {
      default: '0 1px 2px rgba(0,0,0,0.05)',
      ':focus-visible': '0 0 0 2px var(--ring)',
    },
    transitionProperty: 'color, background-color, border-color, box-shadow',
    transitionDuration: '150ms',
    outline: {
      default: null,
      ':focus-visible': 'none',
    },
  },
})

export function Input({ className, type, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input type={type} {...sx(styles.root, className)} {...props} />
}
