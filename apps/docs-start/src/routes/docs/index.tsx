import { createFileRoute, redirect } from '@tanstack/react-router'

/**
 * The bare `/docs` address has no page of its own: the documentation lands
 * on `/docs/v2`, which the static redirect also enforces at the edge. This
 * index route only sends client-side navigations to the same place.
 */
export const Route = createFileRoute('/docs/')({
    loader: async () => {
        throw redirect({ to: '/docs/$', params: { _splat: 'v2' }, statusCode: 301 })
    },
})
