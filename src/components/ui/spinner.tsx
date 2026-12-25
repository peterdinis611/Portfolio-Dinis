import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

type SpinnerSize = 'sm' | 'default' | 'lg'

type SpinnerProps = ComponentProps<'div'> & {
  size?: SpinnerSize
  /** Accessible label; defaults to “Loading”. */
  label?: string
}

function Spinner({ className, size = 'default', label = 'Loading', ...props }: SpinnerProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className={cn(
        'notion-spinner',
        size === 'sm' ? 'notion-spinner--sm' : size === 'lg' ? 'notion-spinner--lg' : 'notion-spinner--md',
        className,
      )}
      {...props}
    >
      <span className="notion-spinner__dot" aria-hidden />
      <span className="notion-spinner__dot" aria-hidden />
      <span className="notion-spinner__dot" aria-hidden />
      <span className="sr-only">{label}</span>
    </div>
  )
}

export { Spinner }
