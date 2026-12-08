import { createFileRoute } from '@tanstack/react-router'

import { requireLocale } from '~/lib/locale-route'

import { BlogIndex, blogIndexHead, validateBlogSearch } from '../../blog/index'

/** Blog index of a non-default locale, `/fr/blog`. */
export const Route = createFileRoute('/_site/$lang/blog/')({
    validateSearch: validateBlogSearch,
    loader: ({ params, location }) => ({ locale: requireLocale(params.lang, location.pathname) }),
    head: ({ loaderData }) => (loaderData ? blogIndexHead(loaderData.locale) : {}),
    component: BlogIndex,
})
