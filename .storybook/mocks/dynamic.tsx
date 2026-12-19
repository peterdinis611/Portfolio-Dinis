import { type ComponentType, lazy, type ReactNode, Suspense } from 'react'

type Loader<P> = () => Promise<ComponentType<P> | { default: ComponentType<P> }>

export default function dynamic<P extends object>(
  loader: Loader<P>,
  _options?: { ssr?: boolean; loading?: () => ReactNode },
) {
  const Lazy = lazy(async () => {
    const loaded = await loader()
    if (typeof loaded === 'function') return { default: loaded }
    return loaded
  })

  return function DynamicComponent(props: P) {
    return (
      <Suspense fallback={null}>
        <Lazy {...props} />
      </Suspense>
    )
  }
}
