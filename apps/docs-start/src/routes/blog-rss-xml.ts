import { createFileRoute } from '@tanstack/react-router'

import { localizePath, type Locale } from '~/lib/i18n'
import { blogSourceFor } from '~/lib/source'
import { siteUrl } from '~/utils/site'

function escapeXml(str: string) {
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;')
}

export function blogFeed(locale: Locale) {
    const pages = [...blogSourceFor(locale).getPages()]
        .filter(page => page.data.status !== 'draft')
        .sort((a, b) => {
            const da =
                a.data.date instanceof Date
                    ? a.data.date.getTime()
                    : new Date(a.data.date as string).getTime()
            const db =
                b.data.date instanceof Date
                    ? b.data.date.getTime()
                    : new Date(b.data.date as string).getTime()
            return db - da
        })

    const site = siteUrl.replace(/\/$/, '')

    const items = pages
        .map(page => {
            const date =
                page.data.date instanceof Date ? page.data.date : new Date(page.data.date as string)
            const url = `${site}${page.url}`
            return `    <item>
      <title>${escapeXml(page.data.title)}</title>
      <link>${escapeXml(url)}</link>
      <guid>${escapeXml(url)}</guid>
      <description>${escapeXml(page.data.description ?? '')}</description>
      <pubDate>${date.toUTCString()}</pubDate>
      <author>${escapeXml(page.data.author as string)}</author>
    </item>`
        })
        .join('\n')

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${locale === 'fr' ? 'Blog de Solar Icons' : 'Solar Icons Blog'}</title>
    <link>${escapeXml(site + localizePath('/blog', locale))}</link>
    <description>${locale === 'fr' ? 'Articles, guides et nouveautés de Solar Icons.' : 'Stories, guides and product notes from Solar Icons.'}</description>
    <language>${locale}</language>
${items}
  </channel>
</rss>`

    return new Response(xml, {
        headers: {
            'Content-Type': 'application/rss+xml; charset=utf-8',
        },
    })
}

export const Route = createFileRoute('/blog-rss-xml')({
    server: { handlers: { GET: () => blogFeed('en') } },
})
