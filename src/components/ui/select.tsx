'use client'

import * as SelectPrimitive from '@radix-ui/react-select'
import * as stylex from '@stylexjs/stylex'
import type { ComponentProps } from 'react'
import { Check, ChevronDown, ChevronUp } from '@/components/icons/pulso'
import { sx } from '@/lib/sx'
import { shared } from '@/styles/shared.stylex'
import { colors } from '@/styles/tokens.stylex'

export const Select = SelectPrimitive.Root
export const SelectGroup = SelectPrimitive.Group
export const SelectValue = SelectPrimitive.Value

const styles = stylex.create({
  trigger: {
    display: 'inline-flex',
    height: '2rem',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '0.375rem',
    whiteSpace: 'nowrap',
    borderRadius: 6,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: {
      default: 'rgba(55,53,47,0.12)',
      ':focus-visible': 'color-mix(in srgb, var(--primary) 40%, transparent)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.12)',
    },
    backgroundColor: {
      default: 'rgba(55,53,47,0.04)',
      ':hover': 'rgba(55,53,47,0.08)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.06)',
    },
    paddingInline: '0.625rem',
    fontSize: 12,
    fontWeight: 500,
    color: colors.foreground,
    outline: 'none',
    transitionProperty: 'color, background-color, border-color, box-shadow',
    transitionDuration: '150ms',
    boxShadow: {
      default: null,
      ':focus-visible': '0 0 0 2px color-mix(in srgb, var(--primary) 18%, transparent)',
    },
    opacity: {
      default: 1,
      ':disabled': 0.5,
    },
    cursor: {
      default: 'pointer',
      ':disabled': 'not-allowed',
    },
  },
  triggerIcon: {
    width: '0.875rem',
    height: '0.875rem',
    flexShrink: 0,
    color: colors.mutedForeground,
    opacity: 0.8,
  },
  scrollBtn: {
    display: 'flex',
    cursor: 'default',
    alignItems: 'center',
    justifyContent: 'center',
    paddingBlock: '0.25rem',
    color: colors.mutedForeground,
  },
  content: {
    position: 'relative',
    zIndex: 50,
    maxHeight: 'min(20rem, var(--radix-select-content-available-height))',
    minWidth: '8rem',
    overflow: 'hidden',
    borderRadius: 8,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: {
      default: 'rgba(55,53,47,0.12)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.12)',
    },
    backgroundColor: colors.popover,
    color: colors.popoverForeground,
    boxShadow: {
      default: '0 12px 36px -14px rgba(15,15,15,0.35)',
      [stylex.when.ancestor('[class~="dark"]')]: '0 14px 40px -16px rgba(0,0,0,0.65)',
    },
  },
  viewport: {
    padding: '0.25rem',
  },
  viewportPopper: {
    height: 'var(--radix-select-trigger-height)',
    width: '100%',
    minWidth: 'var(--radix-select-trigger-width)',
  },
  label: {
    paddingInline: '0.5rem',
    paddingBlock: '0.375rem',
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.025em',
    color: colors.mutedForeground,
  },
  item: {
    position: 'relative',
    display: 'flex',
    width: '100%',
    cursor: 'default',
    userSelect: 'none',
    alignItems: 'center',
    borderRadius: 5,
    paddingBlock: '0.375rem',
    paddingRight: '2rem',
    paddingLeft: '0.5rem',
    fontSize: 13,
    outline: 'none',
    backgroundColor: {
      default: 'transparent',
      ':focus': 'rgba(55,53,47,0.08)',
    },
    opacity: {
      default: 1,
      ':disabled': 0.5,
    },
    pointerEvents: {
      default: null,
      ':disabled': 'none',
    },
  },
  itemIndicator: {
    position: 'absolute',
    right: '0.5rem',
    display: 'flex',
    height: '0.875rem',
    width: '0.875rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  check: {
    width: '0.875rem',
    height: '0.875rem',
    color: colors.primary,
  },
  separator: {
    marginInline: '-0.25rem',
    marginBlock: '0.25rem',
    height: 1,
    backgroundColor: {
      default: 'rgba(55,53,47,0.1)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.1)',
    },
  },
})

/** shadcn Select — Notion-soft trigger + menu. */
export function SelectTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof SelectPrimitive.Trigger>) {
  return (
    <SelectPrimitive.Trigger {...props} {...sx(styles.trigger, 'notion-select-trigger', className)}>
      {children}
      <SelectPrimitive.Icon asChild>
        <ChevronDown {...sx(styles.triggerIcon)} strokeWidth={2} />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

export function SelectScrollUpButton({
  className,
  ...props
}: ComponentProps<typeof SelectPrimitive.ScrollUpButton>) {
  return (
    <SelectPrimitive.ScrollUpButton {...props} {...sx(styles.scrollBtn, className)}>
      <ChevronUp {...sx(shared.iconXs)} strokeWidth={2} />
    </SelectPrimitive.ScrollUpButton>
  )
}

export function SelectScrollDownButton({
  className,
  ...props
}: ComponentProps<typeof SelectPrimitive.ScrollDownButton>) {
  return (
    <SelectPrimitive.ScrollDownButton {...props} {...sx(styles.scrollBtn, className)}>
      <ChevronDown {...sx(shared.iconXs)} strokeWidth={2} />
    </SelectPrimitive.ScrollDownButton>
  )
}

export function SelectContent({
  className,
  children,
  position = 'popper',
  ...props
}: ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        position={position}
        {...props}
        {...sx(styles.content, 'notion-select-content ui-pop', className)}
      >
        <SelectScrollUpButton />
        <SelectPrimitive.Viewport
          {...sx(styles.viewport, position === 'popper' && styles.viewportPopper)}
        >
          {children}
        </SelectPrimitive.Viewport>
        <SelectScrollDownButton />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}

export function SelectLabel({ className, ...props }: ComponentProps<typeof SelectPrimitive.Label>) {
  return <SelectPrimitive.Label {...props} {...sx(styles.label, className)} />
}

export function SelectItem({
  className,
  children,
  ...props
}: ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item {...props} {...sx(styles.item, 'notion-select-item', className)}>
      <span {...sx(styles.itemIndicator)}>
        <SelectPrimitive.ItemIndicator>
          <Check {...sx(styles.check)} strokeWidth={2.25} />
        </SelectPrimitive.ItemIndicator>
      </span>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  )
}

export function SelectSeparator({
  className,
  ...props
}: ComponentProps<typeof SelectPrimitive.Separator>) {
  return <SelectPrimitive.Separator {...props} {...sx(styles.separator, className)} />
}
