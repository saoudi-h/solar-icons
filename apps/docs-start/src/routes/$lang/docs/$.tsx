import { createFileRoute, notFound, redirect } from '@tanstack/react-router'

import { DocsPageView, docsHead, getDocPage, loadDocPage } from '~/lib/docs-page'
import { i18n, languages, type Locale } from '~/lib/i18n'

export const Route = createFileRoute('/$lang/docs/$')({
    /**
     * Localized documentation, `/fr/docs/…`.
     *
     * The segment is validated against the known locales, so an unknown language
     * is a 404 rather than a page tree resolved for a locale that does not
     * exist. English is served without a prefix, so `/en/docs/…` redirects there
     * instead of publishing a second URL for the same content.
     */
    loader: async ({ params }) => {
        const slugs = params._splat?.split('/').filter(Boolean) ?? []
        const locale: Locale | undefined = languages.find(language => language === params.lang)
        if (!locale) throw notFound()

        if (locale === i18n.defaultLanguage) {
            throw redirect({ to: '/docs/$', params: { _splat: slugs.join('/') }, statusCode: 301 })
        }

        await loadDocPage(slugs, locale)

        return { slugs, locale }
    },
    head: ({ loaderData }) => {
        if (!loaderData) return {}

        const page = getDocPage(loaderData.slugs, loaderData.locale)
        return page ? docsHead(page) : {}
    },
    component: DocsRoute,
})

function DocsRoute() {
    const { slugs, locale } = Route.useLoaderData()
    const page = getDocPage(slugs, locale)
    if (!page) throw notFound()

    return <DocsPageView page={page} />
}
