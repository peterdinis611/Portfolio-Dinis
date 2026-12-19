import { type ComponentProps, forwardRef, type MouseEvent } from 'react'
import { setMockLocation } from './navigation'

type LinkProps = Omit<ComponentProps<'a'>, 'href'> & {
  href: string | { pathname?: string }
  prefetch?: boolean
  replace?: boolean
  scroll?: boolean
}

function hrefToString(href: LinkProps['href']) {
  return typeof href === 'string' ? href : (href.pathname ?? '/')
}

const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { href, onClick, prefetch: _prefetch, replace: _replace, scroll: _scroll, children, ...props },
  ref,
) {
  const url = hrefToString(href)

  return (
    <a
      ref={ref}
      href={url}
      onClick={(event: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        if (event.button !== 0) return
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        const [path, query = ''] = url.split('?')
        setMockLocation(path || '/', query)
      }}
      {...props}
    >
      {children}
    </a>
  )
})

export default Link
