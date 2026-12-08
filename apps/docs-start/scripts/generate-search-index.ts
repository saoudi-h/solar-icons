/**
 * Splits the prerendered search index into one file per locale.
 *
 * `vite build` writes `/api/search` as a single database holding every
 * language. The browser would download all of it and filter afterwards, so the
 * cost of the docs search would grow with the number of languages the site
 * publishes. Writing one file per locale lets the client fetch only the file of
 * the language the reader is on.
 *
 * Runs after `vite build`; see `scripts/generate-search-index.ts` in `build`.
 */
import { readFile, rm, mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { gzipSync } from 'node:zlib'

import { appRoot } from './docs-paths'

const clientDir = path.join(appRoot, 'dist', 'client')
const exportedIndex = path.join(clientDir, 'api', 'search')
const outputDir = path.join(clientDir, 'search-index')

/** What Fumadocs exports for a multilingual loader: one database per locale. */
interface ExportedIndexes {
    type: 'i18n'
    data: Record<string, unknown>
}

function isExportedIndexes(value: unknown): value is ExportedIndexes {
    if (typeof value !== 'object' || value === null) return false
    const candidate = value as Partial<ExportedIndexes>
    return candidate.type === 'i18n' && typeof candidate.data === 'object'
}

const raw = await readFile(exportedIndex, 'utf8')
const parsed: unknown = JSON.parse(raw)

if (!isExportedIndexes(parsed)) {
    throw new Error(
        'The search index is not split per locale: `/api/search` must be exported with a `localeMap`, otherwise every reader downloads every language.'
    )
}

const locales = Object.keys(parsed.data).sort()

if (locales.length === 0) {
    throw new Error('The search index holds no locale.')
}

await mkdir(outputDir, { recursive: true })

const rows = await Promise.all(
    locales.map(async locale => {
        const contents = JSON.stringify(parsed.data[locale])
        await writeFile(path.join(outputDir, `${locale}.json`), contents)
        return {
            locale,
            raw: Buffer.byteLength(contents),
            gzip: gzipSync(contents).length,
        }
    })
)

// Nothing references the aggregated file once it is split, and it is the
// largest asset of the site: dropping it keeps the deployment honest.
await rm(exportedIndex, { force: true })

const kilo = (bytes: number) => `${Math.round(bytes / 1024)} kB`

console.log(
    `Split the search index into ${rows.length} locale file(s): ${rows
        .map(row => `${row.locale} ${kilo(row.gzip)} gzip`)
        .join(', ')} (was ${kilo(gzipSync(raw).length)} gzip for all).`
)
