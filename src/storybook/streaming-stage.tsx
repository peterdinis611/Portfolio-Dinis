import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type StreamingStageProps = {
  children: ReactNode
  className?: string
}

/** Full-bleed Disney stage used by page stories — matches the live streaming shell. */
export function StreamingStage({ children, className }: StreamingStageProps) {
  return (
    <div
      id="main-content"
      className={cn(
        'streaming-app streaming-stage relative min-h-[100dvh] overflow-y-auto bg-background text-foreground',
        className,
      )}
    >
      {children}
    </div>
  )
}
