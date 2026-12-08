import { i18n, languages, localizePath } from '~/lib/i18n'

export type TanStackLocation = {
    to: string
    params?: Record<string, string>
    search?: Record<string, string>
    hash?: string
}

export function toTanStackLocation(href: string): TanStackLocation | null {
    const url = new URL(href, 'https://solar-icons.invalid')
    if (url.origin !== 'https://solar-icons.invalid') return null

    const search = Object.fromEntries(url.searchParams.entries())
    const hash = url.hash ? url.hash.slice(1) : undefined
    const path = url.pathname
    const extras = {
        ...(Object.keys(search).length > 0 ? { search } : {}),
        ...(hash ? { hash } : {}),
    }

    // A link inside Markdown can point at a localized page. The prefix is read
    // from `languages` rather than spelled out, so a new language needs no change
    // here.
    for (const locale of languages) {
        if (locale === i18n.defaultLanguage) continue

        const docsRoot = localizePath('/docs', locale)
        if (path === docsRoot || path.startsWith(`${docsRoot}/`)) {
            return {
                to: '/$lang/docs/$',
                params: {
                    lang: locale,
                    _splat: decodeURIComponent(path.slice(`${docsRoot}/`.length) || 'v2'),
                },
                ...extras,
            }
        }

        const blogRoot = localizePath('/blog', locale)
        if (path === blogRoot || path === `${blogRoot}/`) {
            return { to: '/$lang/blog', params: { lang: locale }, ...extras }
        }

        if (path.startsWith(`${blogRoot}/`)) {
            return {
                to: '/$lang/blog/$',
                params: {
                    lang: locale,
                    _splat: decodeURIComponent(path.slice(`${blogRoot}/`.length)),
                },
                ...extras,
            }
        }
    }

    if (path === '/docs' || path.startsWith('/docs/')) {
        const splat = path.slice('/docs/'.length) || 'v2'
        return {
            to: '/docs/$',
            params: { _splat: decodeURIComponent(splat) },
            ...extras,
        }
    }

    if (path === '/blog' || path === '/blog/') {
        return { to: '/blog', ...extras }
    }

    if (path.startsWith('/blog/')) {
        return {
            to: '/blog/$',
            params: { _splat: decodeURIComponent(path.slice('/blog/'.length)) },
            ...extras,
        }
    }

    return { to: path, ...extras }
}
