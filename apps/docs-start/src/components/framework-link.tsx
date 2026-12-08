import { Link } from '@tanstack/react-router'
import type { ComponentProps } from 'react'

import { localizePath } from '~/lib/i18n'
import { useSiteLocale } from '~/lib/use-site-locale'
import { toTanStackLocation } from '~/utils/routes'

/**
 * Link of the Fumadocs layouts. It receives an `href` and maps it to the
 * matching route of the app: the docs and the blog are splat routes, so the
 * path after the prefix becomes the splat parameter.
 */
export function FrameworkLink({
    href,
    prefetch,
    ...props
}: { href?: string; prefetch?: boolean } & Omit<ComponentProps<'a'>, 'href'>) {
    const locale = useSiteLocale()
    const target =
        href && /^\/(?:[?#]|$|(?:docs|icons|blog|404)(?:[/?#]|$))/.test(href)
            ? localizePath(href, locale)
            : href
    if (target?.startsWith('#') || /\.(?:mdx|xml)(?:[?#]|$)/.test(target ?? '')) {
        return <a href={target} {...props} />
    }

    const preload = prefetch === false ? false : 'intent'
    const location = toTanStackLocation(target ?? '/')
    if (!location) return <a href={target} {...props} />

    return (
        <Link
            to={location.to as never}
            params={location.params as never}
            search={location.search as never}
            hash={location.hash}
            preload={preload}
            {...props}
        />
    )
}
