import { notFound } from '@tanstack/react-router'
import { DocsLayout } from 'fumadocs-ui/layouts/docs'
import {
    DocsPage,
    MarkdownCopyButton,
    PageLastUpdate,
    ViewOptionsPopover,
} from 'fumadocs-ui/layouts/docs/page'
import { DocsBody, DocsDescription, DocsTitle } from 'fumadocs-ui/page'
import { use } from 'react'

import { DocsRate } from '~/components/docs/rate'
import { TocActiveMarker } from '~/components/docs/toc-active-marker'
import { useMDXComponents } from '~/components/mdx'
import { SiteHeader } from '~/components/ui-blocks/site-header'
import { VersionBanner } from '~/components/version-banner'
import { languages, localeFromPath } from '~/lib/i18n'
import { lastModifiedOf } from '~/lib/last-modified'
import { docsOptions } from '~/lib/layout-options'
import { source } from '~/lib/source'
import { seo } from '~/utils/seo'

export type DocPage = NonNullable<ReturnType<typeof source.getPage>>

const PACKAGE_TITLES: Record<string, string> = {
    react: 'React SVG Icons (@solar-icons/react)',
    'react-native': 'React Native SVG Icons (@solar-icons/react-native)',
    vue: 'Vue 3 SVG Icons (@solar-icons/vue)',
    nuxt: 'Nuxt SVG Icons (@solar-icons/nuxt)',
    svelte: 'Svelte 5 SVG Icons (@solar-icons/svelte)',
    solid: 'SolidJS 2 & 1 SVG Icons (@solar-icons/solid-v2 & @solar-icons/solid)',
    angular: 'Angular SVG Icons (@solar-icons/angular)',
    js: 'Vanilla JavaScript SVG Icons (@solar-icons/js)',
    static: 'Static SVG Assets & Sprites (@solar-icons/static)',
    cli: 'Solar Icons CLI (@solar-icons/cli)',
    mcp: 'Solar Icons MCP Server (@solar-icons/mcp)',
    codemod: 'Solar Icons v1 to v2 Codemod (@solar-icons/codemod)',
    flutter: 'Flutter Solar Icons (flutter_solar_icons)',
    rails: 'Ruby on Rails Solar Icons (solar_icons)',
    blade: 'Laravel Blade Solar Icons (solar-icons/blade)',
    blazor: 'Blazor Solar Icons (SolarIcons.Blazor)',
}

/**
 * `hreflang` set of a page: every language that really has it, plus
 * `x-default` on English.
 *
 * Declared in `<head>` only; the sitemap stays a plain list, so the two can
 * never disagree.
 */
function alternatesOf(page: DocPage): Array<{ hreflang: string; path: string }> | undefined {
    const existing = languages
        .map(locale => getDocPage(page.slugs, locale))
        .filter((candidate): candidate is DocPage => candidate !== undefined)

    // A single language is not a set: no alternate link until a translation exists.
    if (existing.length < 2) return undefined

    const alternates: Array<{ hreflang: string; path: string }> = existing.map(candidate => ({
        hreflang: localeFromPath(candidate.url),
        path: candidate.url,
    }))
    const english = existing.find(candidate => candidate.path.split('/')[0] === 'en')
    if (english) alternates.push({ hreflang: 'x-default', path: english.url })

    return alternates
}

/**
 * Head of a documentation page, shared by the English route and the localized
 * one. `page.url` already carries the locale prefix, so nothing here has to know
 * which locale it renders.
 */
export function docsHead(page: DocPage) {
    const isV1 = page.slugs[0] === 'v1'
    const packageSlug = page.slugs[2]
    const isV2Package =
        page.slugs[0] === 'v2' && page.slugs[1] === 'packages' && Boolean(packageSlug)
    const isV2Index = page.slugs.length === 1 && page.slugs[0] === 'v2'

    const seoTitle =
        localeFromPath(page.url) === 'en' && isV2Package && packageSlug
            ? (PACKAGE_TITLES[packageSlug] ?? `${page.data.title} Package`)
            : isV2Index
              ? 'Documentation (v2)'
              : page.data.title

    return seo({
        title: seoTitle,
        description: page.data.description ?? '',
        path: page.url,
        image: `/og/${page.slugs.join('/')}/image.png`,
        noIndex: isV1,
        alternates: alternatesOf(page),
    })
}

/**
 * Body and navigation for the locale carried by the page URL.
 */
export function DocsPageView({ page }: { page: DocPage }) {
    const { toc } = use(page.data.load())
    const lastModified = lastModifiedOf(page)
    const MDX = page.data.body
    const markdownUrl = `${page.url}.mdx`
    const locale = localeFromPath(page.url)
    const tree = source.getPageTree(locale)

    return (
        <>
            <SiteHeader className="relative!" />
            <VersionBanner />
            <DocsLayout tree={tree} {...docsOptions(locale)}>
                <DocsPage tableOfContent={{ style: 'clerk' }} toc={toc} full={!!page.data.full}>
                    <DocsTitle>{page.data.title}</DocsTitle>
                    <DocsDescription>{page.data.description}</DocsDescription>
                    <div className="flex flex-row flex-wrap items-center gap-2 border-b pb-6">
                        <MarkdownCopyButton markdownUrl={markdownUrl} />
                        <ViewOptionsPopover
                            markdownUrl={markdownUrl}
                            githubUrl={`https://github.com/saoudi-h/solar-icons/blob/main/apps/docs-start/content/docs/${page.path}`}
                        />
                    </div>
                    <DocsBody>
                        <TocActiveMarker />
                        <MDX components={useMDXComponents()} />
                    </DocsBody>
                    <DocsRate />
                    {lastModified ? <PageLastUpdate date={lastModified} /> : null}
                </DocsPage>
            </DocsLayout>
        </>
    )
}

export function getDocPage(slugs: string[], locale: string): DocPage | undefined {
    return source.getPage(slugs, locale)
}

/** Resolves a page for a locale, or throws the router's 404. */
export async function loadDocPage(slugs: string[], locale: string): Promise<DocPage> {
    const page = getDocPage(slugs, locale)
    if (!page) throw notFound()

    await page.data.preload()
    return page
}
