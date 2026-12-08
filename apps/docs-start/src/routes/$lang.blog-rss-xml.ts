import { createFileRoute } from '@tanstack/react-router'

import { languages, type Locale } from '~/lib/i18n'

import { blogFeed } from './blog-rss-xml'

/**
 * RSS feed of a non-default locale, prerendered to `/<locale>/blog/rss.xml`.
 *
 * The handler reads the segment from the URL instead of the route: it answers
 * with raw XML, so it must not go through the router's redirect and not-found
 * machinery.
 */
export const Route = createFileRoute('/$lang/blog-rss-xml')({
    server: {
        handlers: {
            GET: ({ request }) => {
                const [, segment] = new URL(request.url).pathname.split('/')
                const locale = languages.find(language => language === segment)

                if (!locale) return new Response('Not found', { status: 404 })

                return blogFeed(locale as Locale)
            },
        },
    },
})
