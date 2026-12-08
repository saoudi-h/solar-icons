import { createFileRoute, notFound } from '@tanstack/react-router'

import { DocsPageView, docsHead, getDocPage, loadDocPage } from '~/lib/docs-page'
import { i18n } from '~/lib/i18n'

export const Route = createFileRoute('/docs/$')({
    loader: async ({ params }) => {
        const slugs = params._splat?.split('/').filter(Boolean) ?? []
        await loadDocPage(slugs, i18n.defaultLanguage)

        return { slugs }
    },
    head: ({ loaderData }) => {
        const page = loaderData ? getDocPage(loaderData.slugs, i18n.defaultLanguage) : undefined
        return page ? docsHead(page) : {}
    },
    component: DocsRoute,
})

function DocsRoute() {
    const { slugs } = Route.useLoaderData()
    const page = getDocPage(slugs, i18n.defaultLanguage)
    if (!page) throw notFound()

    return <DocsPageView page={page} />
}
