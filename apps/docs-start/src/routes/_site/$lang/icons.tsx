import { createFileRoute } from '@tanstack/react-router'

import { preloadIconsCopy } from '~/components/icons-page/copy'
import { IconsContent } from '~/components/icons-page/IconsContent'
import { localeAlternates, localizePath } from '~/lib/i18n'
import { requireLocale } from '~/lib/locale-route'
import { siteSeo } from '~/lib/seo-copy'
import { seo } from '~/utils/seo'

import { validateSearch } from '../icons'

/** Icon explorer of a non-default locale, `/fr/icons`. */
export const Route = createFileRoute('/_site/$lang/icons')({
    validateSearch,
    loader: async ({ params, location }) => {
        const locale = requireLocale(params.lang, location.pathname)
        await preloadIconsCopy(locale)

        return { locale }
    },
    head: ({ loaderData }) => {
        if (!loaderData) return {}

        const { icons } = siteSeo[loaderData.locale]
        return seo({
            title: icons.title,
            description: icons.description,
            path: localizePath('/icons', loaderData.locale),
            image: '/og/icons/image.png',
            alternates: localeAlternates('/icons'),
        })
    },
    component: IconsContent,
})
