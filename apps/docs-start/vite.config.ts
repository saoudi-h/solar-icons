import path from 'node:path'
import { fileURLToPath } from 'node:url'

import tailwindcss from '@tailwindcss/vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import { fumadocsMdx } from 'fumadocs-mdx/vite'
import { defineConfig } from 'vite'

import { collectDocsPaths } from './scripts/docs-paths'
import { i18n, languages, localizePath } from './src/lib/i18n'

const appRoot = fileURLToPath(new URL('.', import.meta.url))
const srcDir = path.join(appRoot, 'src')

const docsPaths = collectDocsPaths()

// The bare docs addresses only redirect to `/docs/v2` (see the static
// config); the crawler must not prerender them as pages.
const bareDocsPaths = new Set([
    '/docs',
    '/docs/',
    ...languages
        .filter(locale => locale !== i18n.defaultLanguage)
        .flatMap(locale => [`/${locale}/docs`, `/${locale}/docs/`]),
])

// Every page is prerendered for each locale the site publishes, so adding a
// language adds files here, not lines: English is served without a prefix and is
// discovered by the crawler.
const localizedLocales = languages.filter(locale => locale !== i18n.defaultLanguage)

// Only the pages a locale really has: an untranslated page is a 404 by design.
const localizedPages = localizedLocales.flatMap(locale => {
    const root = localizePath('/', locale)

    return [
        {
            path: localizePath('/', locale),
            prerender: { enabled: true, outputPath: `${root}/index.html` },
        },
        { path: localizePath('/icons', locale), prerender: { enabled: true } },
        { path: localizePath('/blog', locale), prerender: { enabled: true } },
        {
            path: localizePath('/404', locale),
            prerender: { enabled: true, outputPath: `${root}/404.html` },
        },
        {
            path: localizePath('/blog-rss-xml', locale),
            prerender: { enabled: true, outputPath: `${root}/blog/rss.xml` },
        },
    ]
})

const localizedDocsPages = localizedLocales.flatMap(locale =>
    collectDocsPaths(path.join(appRoot, 'content', 'docs', locale)).flatMap(docsPath => [
        { path: localizePath(`/docs/${docsPath}`, locale), prerender: { enabled: true } },
        {
            path: `/llms-page/docs/${locale}/${docsPath}`,
            prerender: { enabled: true, outputPath: localizePath(`/docs/${docsPath}.mdx`, locale) },
        },
    ])
)

const staticPages = [
    ...localizedPages,
    { path: '/404', prerender: { enabled: true, outputPath: '/404.html' } },
    { path: '/docs/v2', prerender: { enabled: true } },
    { path: '/docs/v1', prerender: { enabled: true } },
    { path: '/llms-txt', prerender: { enabled: true, outputPath: '/llms.txt' } },
    { path: '/llms-full-txt', prerender: { enabled: true, outputPath: '/llms-full.txt' } },
    { path: '/sitemap-xml', prerender: { enabled: true, outputPath: '/sitemap.xml' } },
    { path: '/blog-rss-xml', prerender: { enabled: true, outputPath: '/blog/rss.xml' } },
    { path: '/api-search', prerender: { enabled: true, outputPath: '/api/search' } },
    ...docsPaths.map(docsPath => ({
        path: `/llms-page/docs/${docsPath}`,
        prerender: { enabled: true, outputPath: `/docs/${docsPath}.mdx` },
    })),
    ...localizedDocsPages,
]

export default defineConfig({
    // Browser tests exercise a fresh dev optimizer without touching the running app's cache.
    cacheDir: process.env.PLAYWRIGHT_DEV === '1' ? 'node_modules/.vite-playwright' : undefined,
    server: {
        port: 3001,
    },
    ssr: {
        // react-virtualized v10's ESM build imports `dom-helpers/scrollbarSize`
        // without an extension. Node rejects that directory import, which aborts
        // the /icons prerender and forces the page into client-only rendering.
        // Bundling it lets Vite resolve the import instead of leaving it to Node.
        noExternal: ['react-virtualized'],
    },
    build: {
        rolldownOptions: {
            output: {
                codeSplitting: {
                    groups: [
                        {
                            // Group the small shared shell modules while leaving docs,
                            // search and code rendering free to load independently.
                            name: 'fumadocs-runtime',
                            test: /node_modules[\\/](?:fumadocs-ui|@fumadocs[\\/]base-ui)[\\/]dist[\\/](?:provider|contexts|utils|layouts[\\/](?:home|shared))[\\/]|node_modules[\\/]fumadocs-core[\\/]dist[\\/](?:framework|utils)[\\/]/,
                            priority: 10,
                        },
                    ],
                },
            },
        },
    },
    resolve: {
        tsconfigPaths: true,
        // The Next app and this app depend on the same Fumadocs packages, but
        // pnpm installs them twice because their optional peers differ. Two
        // copies mean two React contexts: the shared components would not see
        // the provider of this app, and every link would fall back to a plain
        // anchor with a full page load.
        dedupe: ['fumadocs-core', 'fumadocs-ui', 'fumadocs-mdx', 'react', 'react-dom'],
        alias: [
            { find: /^~generated\//, replacement: path.join(appRoot, 'generated/') },
            // MDX content imports components through `~/` as well.
            { find: /^~\//, replacement: `${srcDir}/` },
        ],
    },
    plugins: [
        tailwindcss(),
        fumadocsMdx(),
        tanstackStart({
            prerender: {
                enabled: true,
                crawlLinks: true,
                autoSubfolderIndex: false,
                failOnError: true,
                // Anchors and query strings do not change the static output.
                filter: ({ path }) => !/[#?]|%23|%3F/i.test(path) && !bareDocsPaths.has(path),
                onSuccess: ({ page }) => {
                    console.log(`Prerendered ${page.path}`)
                },
            },
            pages: staticPages,
        }),
        viteReact(),
    ],
})
