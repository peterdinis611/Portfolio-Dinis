import * as DialogPrimitive from '@radix-ui/react-dialog'
import * as stylex from '@stylexjs/stylex'
import type { ComponentProps } from 'react'
import { sx } from '@/lib/sx'
import { colors } from '@/styles/tokens.stylex'

export const Dialog = DialogPrimitive.Root
export const DialogTrigger = DialogPrimitive.Trigger
export const DialogClose = DialogPrimitive.Close
export const DialogPortal = DialogPrimitive.Portal

const styles = stylex.create({
  overlay: {
    position: 'fixed',
    inset: 0,
    zIndex: 50,
    backgroundColor: 'rgba(0,0,0,0.3)',
    backdropFilter: 'blur(4px)',
  },
  content: {
    position: 'fixed',
    top: '12vh',
    left: '50%',
    zIndex: 50,
    width: 'min(36rem, calc(100vw - 2rem))',
    translate: '-50% 0',
    overflow: 'hidden',
    borderRadius: 10,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: {
      default: 'rgba(55,53,47,0.12)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.12)',
    },
    backgroundColor: colors.popover,
    color: colors.popoverForeground,
    boxShadow: '0 14px 45px -12px rgba(15,15,15,0.28)',
    outline: 'none',
  },
  title: {
    fontSize: 16,
    fontWeight: 600,
  },
  description: {
    fontSize: 14,
    color: colors.mutedForeground,
  },
})

export function DialogOverlay({
  className,
  ...props
}: ComponentProps<typeof DialogPrimitive.Overlay>) {
  return <DialogPrimitive.Overlay {...props} {...sx(styles.overlay, 'ui-overlay', className)} />
}

export function DialogContent({
  className,
  overlayClassName,
  children,
  ...props
}: ComponentProps<typeof DialogPrimitive.Content> & { overlayClassName?: string }) {
  return (
    <DialogPortal>
      <DialogOverlay className={overlayClassName} />
      <DialogPrimitive.Content {...props} {...sx(styles.content, 'ui-dialog', className)}>
        {children}
      </DialogPrimitive.Content>
    </DialogPortal>
  )
}

export function DialogTitle({ className, ...props }: ComponentProps<typeof DialogPrimitive.Title>) {
  return <DialogPrimitive.Title {...sx(styles.title, className)} {...props} />
}

export function DialogDescription({
  className,
  ...props
}: ComponentProps<typeof DialogPrimitive.Description>) {
  return <DialogPrimitive.Description {...sx(styles.description, className)} {...props} />
}
