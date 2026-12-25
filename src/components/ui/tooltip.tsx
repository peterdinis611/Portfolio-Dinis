'use client'

import * as TooltipPrimitive from '@radix-ui/react-tooltip'
import * as stylex from '@stylexjs/stylex'
import type { ComponentProps } from 'react'
import { sx } from '@/lib/sx'

export const TooltipProvider = TooltipPrimitive.Provider
export const Tooltip = TooltipPrimitive.Root
export const TooltipTrigger = TooltipPrimitive.Trigger

const styles = stylex.create({
  content: {
    zIndex: 80,
    maxWidth: '14rem',
    borderRadius: '0.375rem',
    paddingInline: '0.625rem',
    paddingBlock: '0.375rem',
    fontSize: 12,
    fontWeight: 600,
    letterSpacing: '0.025em',
    color: '#fff',
    backgroundColor: '#1a243f',
    boxShadow: '0 8px 24px rgba(0,0,0,0.45)',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: 'rgba(255,255,255,0.15)',
  },
})

export function TooltipContent({
  className,
  sideOffset = 10,
  ...props
}: ComponentProps<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        sideOffset={sideOffset}
        {...props}
        {...sx(styles.content, 'streaming-tooltip ui-pop', className)}
      />
    </TooltipPrimitive.Portal>
  )
}
