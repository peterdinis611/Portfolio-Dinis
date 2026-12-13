'use client'

import * as TooltipPrimitive from '@radix-ui/react-tooltip'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export const TooltipProvider = TooltipPrimitive.Provider
export const Tooltip = TooltipPrimitive.Root
export const TooltipTrigger = TooltipPrimitive.Trigger

export function TooltipContent({
  className,
  sideOffset = 10,
  ...props
}: ComponentProps<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        sideOffset={sideOffset}
        className={cn(
          'streaming-tooltip z-[80] max-w-[14rem] rounded-md px-2.5 py-1.5 text-[12px] font-semibold tracking-wide text-white',
          'bg-[#1a243f] shadow-[0_8px_24px_rgba(0,0,0,0.45)]',
          'border border-white/15',
          'animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95',
          'data-[side=right]:slide-in-from-left-1 data-[side=left]:slide-in-from-right-1',
          'data-[side=top]:slide-in-from-bottom-1 data-[side=bottom]:slide-in-from-top-1',
          className,
        )}
        {...props}
      />
    </TooltipPrimitive.Portal>
  )
}
