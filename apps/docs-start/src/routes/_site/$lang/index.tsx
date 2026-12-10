import { createFileRoute } from '@tanstack/react-router'

import { preloadHomeCopy } from '~/components/home-page/copy'
import { localeAlternates, localizePath } from '~/lib/i18n'
import { requireLocale } from '~/lib/locale-route'
import { siteSeo } from '~/lib/seo-copy'
import { seo } from '~/utils/seo'

import { Home } from '../index'

/**
 * Home page of a non-default locale, `/fr`.
 *
 * One file for every language: the segment is validated against `languages`, so
 * publishing a language adds content and copy modules, never a route.
 */
export const Route = createFileRoute('/_site/$lang/')({
    loader: async ({ params, location }) => {
        const locale = requireLocale(params.lang, location.pathname)
        await preloadHomeCopy(locale)

        return { locale }
    },
    head: ({ loaderData }) => {
        if (!loaderData) return {}

        const { home } = siteSeo[loaderData.locale]
        return seo({
            title: home.title,
            description: home.description,
            path: localizePath('/', loaderData.locale),
            image: '/og/home/image.png',
            alternates: localeAlternates('/'),
        })
    },
    component: Home,
})
