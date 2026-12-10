import { createFileRoute } from '@tanstack/react-router'
import { createFromSource } from 'fumadocs-core/search/server'

import { source } from '~/lib/source'

/**
 * Prerendered to `/api/search`, then split into one file per locale by
 * `scripts/generate-search-index.ts`.
 *
 * Without `localeMap`, Fumadocs exports a single database holding every
 * language, tagged by locale, and the browser downloads all of it before
 * filtering. Giving it an empty map makes it build one database per language
 * instead, so a reader only ever downloads the file of the language they read,
 * whatever the number of languages the site ships.
 */
export const Route = createFileRoute('/api-search')({
    server: {
        handlers: {
            GET: async () => {
                return createFromSource(source, { localeMap: {} }).staticGET()
            },
        },
    },
})
