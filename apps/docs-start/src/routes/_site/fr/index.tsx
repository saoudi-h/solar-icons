import { createFileRoute } from '@tanstack/react-router'
import { catalogStats } from '~generated/utils'

import { localeAlternates } from '~/lib/i18n'
import { seo } from '~/utils/seo'

import { Home } from '../index'

export const Route = createFileRoute('/_site/fr/')({
    head: () =>
        seo({
            title: 'Solar Icons : des icônes SVG pour vos applications et Figma',
            description: `${catalogStats.iconCount.toLocaleString('fr-FR')} icônes SVG open source en ${catalogStats.styleCount} styles pour vos applications et vos maquettes Figma.`,
            path: '/fr',
            image: '/og/home/image.png',
            alternates: localeAlternates('/'),
        }),
    component: Home,
})
