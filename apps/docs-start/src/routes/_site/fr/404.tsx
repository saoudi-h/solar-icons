import { createFileRoute } from '@tanstack/react-router'

import { seo } from '~/utils/seo'

import { NotFound } from '../../__root'

export const Route = createFileRoute('/_site/fr/404')({
    head: () =>
        seo({
            title: 'Page introuvable',
            description: 'Cette page est introuvable.',
            path: '/fr/404',
            noIndex: true,
        }),
    component: NotFound,
})
