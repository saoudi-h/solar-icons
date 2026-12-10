import { createFileRoute } from '@tanstack/react-router'

import { i18n, languages, localizePath } from '~/lib/i18n'
import { lastModifiedOf } from '~/lib/last-modified'
import { blogSourceFor, source } from '~/lib/source'
import { siteUrl } from '~/utils/site'

/**
 * Prerendered to `/sitemap.xml`.
 */
export const Route = createFileRoute('/sitemap-xml')({
    server: {
        handlers: {
            GET: async () => {
                const url = (path: string) => new URL(path, siteUrl).toString()

                const docsEntries = languages.flatMap(locale =>
                    source
                        .getPages(locale)
                        .filter(page => page.slugs[0] !== 'v1')
                        .map(page => ({
                            url: url(page.url),
                            lastModified: lastModifiedOf(page),
                            changeFrequency: 'weekly',
                            priority: locale === i18n.defaultLanguage ? 0.5 : 0.4,
                        }))
                )

                const entries: {
                    url: string
                    lastModified?: Date
                    changeFrequency: string
                    priority: number
                }[] = [
                    ...languages.flatMap(locale => [
                        {
                            url: url(localizePath('/', locale)),
                            changeFrequency: 'monthly',
                            priority: 1,
                        },
                        {
                            url: url(localizePath('/icons', locale)),
                            changeFrequency: 'monthly',
                            priority: 0.8,
                        },
                        {
                            url: url(localizePath('/blog', locale)),
                            changeFrequency: 'weekly',
                            priority: 0.8,
                        },
                        ...blogSourceFor(locale)
                            .getPages()
                            .filter(page => page.data.status !== 'draft')
                            .map(page => ({
                                url: url(page.url),
                                lastModified: new Date(page.data.date),
                                changeFrequency: 'weekly',
                                priority: 0.6,
                            })),
                    ]),
                    ...docsEntries,
                ]

                const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
    .map(entry => {
        const parts = [`    <loc>${entry.url}</loc>`]
        if (entry.lastModified) {
            parts.push(
                `    <lastmod>${new Date(entry.lastModified).toISOString().slice(0, 10)}</lastmod>`
            )
        }
        parts.push(`    <changefreq>${entry.changeFrequency}</changefreq>`)
        parts.push(`    <priority>${entry.priority}</priority>`)
        return `  <url>\n${parts.join('\n')}\n  </url>`
    })
    .join('\n')}
</urlset>`

                return new Response(body, {
                    headers: {
                        'Content-Type': 'application/xml; charset=utf-8',
                    },
                })
            },
        },
    },
})
