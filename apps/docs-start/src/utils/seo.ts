import { localeFromPath, numberLocales } from '~/lib/i18n'

import { absoluteUrl, site } from './site'

export interface SeoOptions {
    title: string
    description: string
    path?: string
    image?: string
    imageWidth?: number
    imageHeight?: number
    type?: 'website' | 'article'
    noIndex?: boolean
    /**
     * Every language this page really exists in, `x-default` included.
     *
     * Reciprocal by construction: each variant lists the same set, and each one
     * lists itself, which is what search engines expect.
     */
    alternates?: Array<{ hreflang: string; path: string }>
}

/**
 * Builds the meta/canonical tags for a route. TanStack Router's `head` API
 * expects plain descriptors, so the result is a flat list of meta objects
 * plus the canonical link.
 */
export function seo({
    title,
    description,
    path = '/',
    image,
    imageWidth = 1200,
    imageHeight = 630,
    type = 'website',
    noIndex,
    alternates,
}: SeoOptions) {
    const url = absoluteUrl(path)
    const fullTitle =
        title === site.title || title.startsWith(`${site.name}:`)
            ? title
            : `${title} | ${site.name}`
    const imageUrl = image ? absoluteUrl(image) : undefined

    return {
        meta: [
            { title: fullTitle },
            { name: 'description', content: description },
            { property: 'og:type', content: type },
            { property: 'og:site_name', content: site.name },
            { property: 'og:title', content: fullTitle },
            { property: 'og:description', content: description },
            { property: 'og:url', content: url },
            {
                property: 'og:locale',
                content: numberLocales[localeFromPath(path)].replace('-', '_'),
            },
            ...(imageUrl
                ? [
                      { property: 'og:image', content: imageUrl },
                      { property: 'og:image:width', content: String(imageWidth) },
                      { property: 'og:image:height', content: String(imageHeight) },
                      { name: 'twitter:card', content: 'summary_large_image' },
                  ]
                : [{ name: 'twitter:card', content: 'summary' }]),
            { name: 'twitter:title', content: fullTitle },
            { name: 'twitter:description', content: description },
            ...(imageUrl ? [{ name: 'twitter:image', content: imageUrl }] : []),
            ...(noIndex ? [{ name: 'robots', content: 'noindex, nofollow' }] : []),
        ],
        links: [
            { rel: 'canonical', href: url },
            ...(alternates ?? []).map(alternate => ({
                rel: 'alternate',
                hrefLang: alternate.hreflang,
                href: absoluteUrl(alternate.path),
            })),
        ],
    }
}
