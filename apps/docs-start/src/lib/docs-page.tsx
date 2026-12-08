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

import { LanguageSelect } from '~/components/docs/language-select'
import { DocsRate } from '~/components/docs/rate'
import { TocActiveMarker } from '~/components/docs/toc-active-marker'
import { TranslationNotice } from '~/components/docs/translation-notice'
import { useMDXComponents } from '~/components/mdx'
import { VersionBanner } from '~/components/version-banner'
import { languageNames, languages, i18n, type Locale } from '~/lib/i18n'
import { lastModifiedOf } from '~/lib/last-modified'
import { docsOptions } from '~/lib/layout-options'
import { localizePageTree } from '~/lib/page-tree'
import { source } from '~/lib/source'
import { seo } from '~/utils/seo'

export type DocPage = NonNullable<ReturnType<typeof source.getPage>>

const translatedUrlCache = new Map<string, Set<string>>()

/**
 * URLs the locale really has a page for.
 *
 * `getPages(locale)` includes the English pages served as a fallback, so the
 * folder each file lives in is the only reliable filter.
 */
function translatedUrlsOf(locale: string): Set<string> {
    const cached = translatedUrlCache.get(locale)
    if (cached) return cached

    const urls = new Set(
        source
            .getPages(locale)
            .filter(page => page.path.split('/')[0] === locale)
            .map(page => page.url)
    )
    translatedUrlCache.set(locale, urls)

    return urls
}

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

    const alternates = existing.map(candidate => ({
        hreflang: candidate.path.split('/')[0] ?? 'en',
        path: candidate.url,
    }))
    const english = existing.find(candidate => candidate.path.split('/')[0] === 'en')
    if (english) alternates.push({ hreflang: 'x-default', path: english.url })

    return alternates
}

/** Slugs of the documentation root, the entry point a locale without this page offers. */
const DOCS_ROOT_SLUGS = ['v2']

export type LanguageTarget = {
    locale: Locale
    name: string
    url: string
    /** False when the locale has no page here and links to its documentation root instead. */
    translated: boolean
}

/**
 * Languages the selector offers on a page.
 *
 * A locale that has not translated the page links to its own documentation
 * root: the selector must never lead to a 404, and a reader who does not read
 * English is better served by a translated entry point than by nothing. A
 * locale with neither this page nor a root is left out, since it would have
 * nothing to show.
 */
export function languageTargetsOf(page: DocPage): LanguageTarget[] {
    return languages.flatMap((locale): LanguageTarget[] => {
        const name = languageNames[locale]
        const translated = getDocPage(page.slugs, locale)
        if (translated) return [{ locale, name, url: translated.url, translated: true }]

        const root = getDocPage(DOCS_ROOT_SLUGS, locale)
        return root ? [{ locale, name, url: root.url, translated: false }] : []
    })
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
        isV2Package && packageSlug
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
 * Body of a documentation page. The tree comes from the page's own locale, so a
 * translated page shows the translated sidebar and an untranslated one keeps the
 * English entries around it.
 */
export function DocsPageView({ page }: { page: DocPage }) {
    const { toc } = use(page.data.load())
    const lastModified = lastModifiedOf(page)
    const MDX = page.data.body
    const markdownUrl = `${page.url}.mdx`
    // The folder the file lives in is the locale; `page.locale` is rewritten by
    // the fallback and cannot be trusted on its own.
    const locale = page.path.split('/')[0] ?? 'en'
    const tree = localizePageTree(source.getPageTree(locale), locale, translatedUrlsOf(locale))

    return (
        <>
            <VersionBanner />
            <DocsLayout tree={tree} {...docsOptions}>
                <DocsPage tableOfContent={{ style: 'clerk' }} toc={toc} full={!!page.data.full}>
                    <TranslationNotice
                        locale={locale}
                        reviewed={page.data.reviewed === true}
                        englishUrl={getDocPage(page.slugs, i18n.defaultLanguage)?.url ?? page.url}
                    />
                    <DocsTitle>{page.data.title}</DocsTitle>
                    <DocsDescription>{page.data.description}</DocsDescription>
                    <div className="flex flex-row flex-wrap items-center gap-2 border-b pb-6">
                        <MarkdownCopyButton markdownUrl={markdownUrl} />
                        <ViewOptionsPopover
                            markdownUrl={markdownUrl}
                            githubUrl={`https://github.com/saoudi-h/solar-icons/blob/main/apps/docs-start/content/docs/${page.path}`}
                        />
                        <div className="ml-auto">
                            <LanguageSelect targets={languageTargetsOf(page)} locale={locale} />
                        </div>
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

/**
 * Page of a locale, or `undefined` when that locale has no translation of it.
 *
 * `fallbackLanguage` makes `getPage` return the English page for a locale that
 * has no translation, which would publish identical content under a second URL.
 * A page is only served when it really belongs to the requested locale; an
 * untranslated page stays reachable in English, and the sidebar links there.
 */
export function getDocPage(slugs: string[], locale: string): DocPage | undefined {
    const page = source.getPage(slugs, locale)
    if (!page) return undefined

    // `page.locale` is not trustworthy here: the fallback rewrites it to the
    // requested locale while the page itself still comes from `en/`. The path
    // keeps the folder the file really lives in.
    if (page.path.split('/')[0] !== locale) return undefined

    return page
}

/** Resolves a page for a locale, or throws the router's 404. */
export async function loadDocPage(slugs: string[], locale: string): Promise<DocPage> {
    const page = getDocPage(slugs, locale)
    if (!page) throw notFound()

    await page.data.preload()
    return page
}
