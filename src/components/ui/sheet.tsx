import * as SheetPrimitive from '@radix-ui/react-dialog'
import * as stylex from '@stylexjs/stylex'
import { X } from '@/components/icons/pulso'
import { sx } from '@/lib/sx'
import { colors } from '@/styles/tokens.stylex'
import { shared } from '@/styles/shared.stylex'

export const Sheet = SheetPrimitive.Root
export const SheetTrigger = SheetPrimitive.Trigger
export const SheetClose = SheetPrimitive.Close

const styles = stylex.create({
  overlay: {
    position: 'fixed',
    inset: 0,
    zIndex: 40,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  content: {
    position: 'fixed',
    zIndex: 50,
    display: 'flex',
    height: '100%',
    width: 'min(var(--sidebar-width), 88vw)',
    flexDirection: 'column',
    backgroundColor: colors.sidebar,
    color: colors.sidebarForeground,
    boxShadow: 'none',
  },
  left: {
    top: 0,
    bottom: 0,
    left: 0,
    borderRightWidth: 1,
    borderRightStyle: 'solid',
    borderRightColor: colors.border,
  },
  right: {
    top: 0,
    bottom: 0,
    right: 0,
    borderLeftWidth: 1,
    borderLeftStyle: 'solid',
    borderLeftColor: colors.border,
  },
  close: {
    position: 'absolute',
    top: '0.625rem',
    right: '0.625rem',
    borderRadius: '0.25rem',
    padding: '0.25rem',
    color: {
      default: colors.mutedForeground,
      ':hover': colors.sidebarForeground,
    },
    backgroundColor: {
      default: 'transparent',
      ':hover': colors.sidebarAccent,
    },
  },
})

export function SheetContent({
  className,
  children,
  side = 'left',
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Content> & {
  side?: 'left' | 'right'
}) {
  return (
    <SheetPrimitive.Portal>
      <SheetPrimitive.Overlay {...sx(styles.overlay, 'ui-overlay')} />
      <SheetPrimitive.Content
        {...props}
        {...sx(
          styles.content,
          side === 'left' ? styles.left : styles.right,
          side === 'left' ? 'ui-sheet-left' : 'ui-sheet-right',
          className,
        )}
      >
        {children}
        <SheetPrimitive.Close {...sx(styles.close)}>
          <X {...sx(shared.iconSm)} />
          <span className="sr-only">Close</span>
        </SheetPrimitive.Close>
      </SheetPrimitive.Content>
    </SheetPrimitive.Portal>
  )
}
