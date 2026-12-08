import { createFileRoute } from '@tanstack/react-router'
import { catalogStats } from '~generated/utils'

import { IconsContent } from '~/components/icons-page/IconsContent'
import { localeAlternates } from '~/lib/i18n'
import { seo } from '~/utils/seo'

import { validateSearch } from '../icons'

export const Route = createFileRoute('/_site/fr/icons')({
    validateSearch,
    head: () =>
        seo({
            title: 'Explorer les icônes SVG',
            description: `Parcourez, filtrez et copiez ${catalogStats.iconCount.toLocaleString('fr-FR')} icônes SVG en ${catalogStats.styleCount} styles pour vos applications et vos maquettes Figma.`,
            path: '/fr/icons',
            image: '/og/icons/image.png',
            alternates: localeAlternates('/icons'),
        }),
    component: IconsContent,
})
