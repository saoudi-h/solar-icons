import { createFileRoute } from '@tanstack/react-router'

import { requireLocale } from '~/lib/locale-route'

import { BlogPost, blogPostHead, loadBlogPost } from '../../blog/$'

/** Blog post of a non-default locale, `/fr/blog/<slug>`. */
export const Route = createFileRoute('/_site/$lang/blog/$')({
    loader: async ({ params, location }) => {
        const locale = requireLocale(params.lang, location.pathname)
        const post = await loadBlogPost(params._splat ?? '', locale)

        return { ...post, locale }
    },
    head: ({ loaderData }) => (loaderData ? blogPostHead(loaderData.slug, loaderData.locale) : {}),
    component: BlogPost,
})
