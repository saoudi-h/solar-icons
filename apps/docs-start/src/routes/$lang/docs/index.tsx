import { createFileRoute, redirect } from '@tanstack/react-router'

import { localizePath } from '~/lib/i18n'

/**
 * The bare `/<lang>/docs` address has no page of its own: the localized
 * documentation lands on `/<lang>/docs/v2`, which the static redirect also
 * enforces at the edge. The layout route has already validated the locale
 * and redirected English to its unprefixed tree.
 */
export const Route = createFileRoute('/$lang/docs/')({
    loader: async ({ context }) => {
        throw redirect({
            href: localizePath('/docs/v2', context.locale),
            statusCode: 301,
        })
    },
})
