import { createFileRoute, notFound, redirect } from '@tanstack/react-router'

import { DocsRoot } from '~/components/docs-root'
import { i18n, languages, localizePath, type Locale } from '~/lib/i18n'

/**
 * The documentation tree of every prefixed locale, `/fr/docs/…`.
 *
 * One layout route renders every language: the segment is validated against
 * `languages` before any page resolves, so an unknown language is a 404
 * rather than a page tree that does not exist, and English redirects to its
 * unprefixed URL instead of publishing a second address for the same page.
 */
export const Route = createFileRoute('/$lang/docs')({
    beforeLoad: ({ params, location }) => {
        const locale: Locale | undefined = languages.find(language => language === params.lang)
        if (!locale) throw notFound()

        if (locale === i18n.defaultLanguage) {
            throw redirect({
                href: localizePath(location.href, i18n.defaultLanguage),
                statusCode: 301,
            })
        }

        return { locale }
    },
    component: LocalizedDocsLayout,
})

function LocalizedDocsLayout() {
    const { locale } = Route.useRouteContext()
    return <DocsRoot locale={locale} />
}
