import * as ScrollAreaPrimitive from '@radix-ui/react-scroll-area'
import * as stylex from '@stylexjs/stylex'
import { sx } from '@/lib/sx'
import { colors } from '@/styles/tokens.stylex'

const styles = stylex.create({
  root: {
    position: 'relative',
    overflow: 'hidden',
  },
  viewport: {
    height: '100%',
    width: '100%',
    borderRadius: 'inherit',
  },
  bar: {
    display: 'flex',
    touchAction: 'none',
    userSelect: 'none',
    transitionProperty: 'color, background-color',
    transitionDuration: '150ms',
  },
  vertical: {
    height: '100%',
    width: '0.625rem',
    borderLeftWidth: 1,
    borderLeftStyle: 'solid',
    borderLeftColor: 'transparent',
    padding: 1,
  },
  horizontal: {
    height: '0.625rem',
    flexDirection: 'column',
    borderTopWidth: 1,
    borderTopStyle: 'solid',
    borderTopColor: 'transparent',
    padding: 1,
  },
  thumb: {
    position: 'relative',
    flex: 1,
    borderRadius: 999,
    backgroundColor: colors.border,
  },
})

export function ScrollArea({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ScrollAreaPrimitive.Root>) {
  return (
    <ScrollAreaPrimitive.Root {...sx(styles.root, className)} {...props}>
      <ScrollAreaPrimitive.Viewport {...sx(styles.viewport)}>{children}</ScrollAreaPrimitive.Viewport>
      <ScrollBar />
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  )
}

function ScrollBar({
  className,
  orientation = 'vertical',
  ...props
}: React.ComponentProps<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>) {
  return (
    <ScrollAreaPrimitive.ScrollAreaScrollbar
      {...sx(styles.bar, orientation === 'vertical' ? styles.vertical : styles.horizontal, className)}
      orientation={orientation}
      {...props}
    >
      <ScrollAreaPrimitive.ScrollAreaThumb {...sx(styles.thumb)} />
    </ScrollAreaPrimitive.ScrollAreaScrollbar>
  )
}
