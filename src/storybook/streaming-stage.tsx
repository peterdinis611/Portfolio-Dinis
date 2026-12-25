import * as stylex from '@stylexjs/stylex'
import type { ReactNode } from 'react'
import { sx } from '@/lib/sx'

const styles = stylex.create({
  stage: {
    position: 'relative',
    minHeight: '100dvh',
    overflowY: 'auto',
    backgroundColor: 'var(--background)',
    color: 'var(--foreground)',
  },
})

type StreamingStageProps = {
  children: ReactNode
  className?: string
}

/** Full-bleed Disney stage used by page stories — matches the live streaming shell. */
export function StreamingStage({ children, className }: StreamingStageProps) {
  return (
    <div
      id="main-content"
      {...sx(styles.stage, 'streaming-app streaming-stage', className)}
    >
      {children}
    </div>
  )
}
