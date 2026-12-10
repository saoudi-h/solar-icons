/**
 * Writes the Cloudflare static-asset configuration files.
 *
 * `_headers` and `_redirects` are parsed by Cloudflare at deploy time
 * (https://developers.cloudflare.com/workers/static-assets/headers/ and
 * .../redirects/). They are generated so the test environment can be
 * `noindex` while the production build stays indexable.
 *
 * Set `SITE_NOINDEX=1` for the test environment.
 */
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

import { i18n, languages, localizePath } from '../src/lib/i18n'
import { appRoot } from './docs-paths'

const publicDir = path.join(appRoot, 'public')

// English is served without a prefix, so it has no localized feed or docs root.
const localizedLocales = languages.filter(locale => locale !== i18n.defaultLanguage)

const noIndex = process.env.SITE_NOINDEX === '1'
const siteUrl = (process.env.VITE_SITE_URL ?? 'https://solar-icons.dev').replace(/\/+$/, '')

await mkdir(publicDir, { recursive: true })

/**
 * The markdown pages, the search index and the XML feeds are prerendered
 * files. Match Markdown by extension so the HTML keeps its default type and
 * the number of rules stays independent of how many pages we publish.
 */
const headers = [
    '/*.mdx\n  Content-Type: text/markdown; charset=utf-8',
    ...localizedLocales.map(
        locale =>
            `${localizePath('/', locale)}/blog/rss.xml\n  Content-Type: application/rss+xml; charset=utf-8`
    ),
    // One search index per locale, split by `generate-search-index.ts`.
    '/search-index/*\n  Content-Type: application/json; charset=utf-8',
    '/sitemap.xml\n  Content-Type: application/xml; charset=utf-8',
    '/blog/rss.xml\n  Content-Type: application/rss+xml; charset=utf-8',
    '/llms.txt\n  Content-Type: text/plain; charset=utf-8',
    '/llms-full.txt\n  Content-Type: text/plain; charset=utf-8',
    // The file names of the hero icons carry a hash of their content.
    '/data/hero/*\n  Cache-Control: public, max-age=31536000, immutable',
    '/data/icon-svgs/*\n  Cache-Control: public, max-age=31536000, immutable',
    '/data/icon-previews/*\n  Cache-Control: public, max-age=31536000, immutable',
]

if (noIndex) {
    headers.push('/*\n  X-Robots-Tag: noindex, nofollow')
}

await writeFile(path.join(publicDir, '_headers'), `${headers.join('\n\n')}\n`)

/**
 * Permanently redirect `/docs` to the current v2 docs root; the test
 * environment adds a probe to check the redirect support of the platform.
 *
 * The default locale is served without a prefix, so `/en/docs/…` is not a
 * page. The router redirects it, but a prerendered site answers with a static
 * 404 before any route runs, so the rule has to live here as well.
 */
const defaultLocaleDocs = `/${i18n.defaultLanguage}/docs`

const redirects = [
    '/docs /docs/v2 308',
    ...localizedLocales.map(
        locale => `${localizePath('/docs', locale)} ${localizePath('/docs/v2', locale)} 308`
    ),
    `${defaultLocaleDocs} /docs 301`,
    `${defaultLocaleDocs}/* /docs/:splat 301`,
    `/${i18n.defaultLanguage} / 301`,
    `/${i18n.defaultLanguage}/* /:splat 301`,
]

if (noIndex) {
    redirects.push('/__m0-redirect-test / 308')
}

await writeFile(path.join(publicDir, '_redirects'), `${redirects.join('\n')}\n`)

if (noIndex) {
    await writeFile(
        path.join(publicDir, 'robots.txt'),
        ['User-agent: *', 'Disallow: /', ''].join('\n')
    )
    console.log('Generated noindex headers, robots.txt, and the M0 redirect probe.')
} else {
    await writeFile(
        path.join(publicDir, 'robots.txt'),
        ['User-agent: *', 'Allow: /', '', `Sitemap: ${siteUrl}/sitemap.xml`, ''].join('\n')
    )
    console.log('Generated headers, redirects, and the production robots.txt.')
}
