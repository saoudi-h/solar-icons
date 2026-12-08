import { createFileRoute } from '@tanstack/react-router'

import { localizePath } from '~/lib/i18n'
import { requireLocale } from '~/lib/locale-route'
import { siteSeo } from '~/lib/seo-copy'
import { seo } from '~/utils/seo'

import { NotFound } from '../../__root'

/** Not-found page of a non-default locale, `/fr/404`. */
export const Route = createFileRoute('/_site/$lang/404')({
    loader: ({ params, location }) => ({ locale: requireLocale(params.lang, location.pathname) }),
    head: ({ loaderData }) => {
        if (!loaderData) return {}

        const { notFound } = siteSeo[loaderData.locale]
        return seo({
            title: notFound.title,
            description: notFound.description,
            path: localizePath('/404', loaderData.locale),
            noIndex: true,
        })
    },
    component: NotFound,
})
