import { createRouter, Link, type ErrorComponentProps } from '@tanstack/react-router'

import { preloadHomeCopy } from '~/components/home-page/copy'
import { preloadIconsCopy } from '~/components/icons-page/copy'
import { installDomRecovery } from '~/lib/dom-recovery'
import { localizePath, localeFromPath } from '~/lib/i18n'
import { preloadSiteCopy } from '~/lib/site-copy'
import { installErrorTracking, reportError } from '~/utils/error-tracking'

import { routeTree } from './routeTree.gen'

function RouteErrorFallback({ reset }: ErrorComponentProps) {
    return (
        <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-4 px-6">
            <h1 className="text-3xl font-semibold">Something went wrong</h1>
            <p className="text-muted-foreground">
                This page failed to load. Reloading usually resolves stale assets after an update.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
                <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
                    Reload page
                </button>
                <button
                    type="button"
                    onClick={reset}
                    className="rounded-md border px-4 py-2 text-sm font-medium">
                    Try again
                </button>
                <Link to="/" className="rounded-md border px-4 py-2 text-sm font-medium">
                    Back to home
                </Link>
            </div>
        </main>
    )
}

/**
 * Settle the copy modules the first client render reads with `use()`.
 *
 * Hydration does not re-run the route loaders that preload the copy on the
 * server, so without this the first render suspends on the dynamic imports
 * and the router swaps the prerendered tree for its empty pending fallback
 * until they resolve — a visible blank page on every cold load. StartClient
 * keeps the prerendered page painted while `hydrate` runs, so awaiting the
 * imports here costs no flash, only a later interactivity start.
 */
async function preloadHydrationCopy() {
    if (typeof window === 'undefined') return

    const { pathname } = window.location
    const locale = localeFromPath(pathname)
    const unprefixed = localizePath(pathname, 'en').replace(/\/$/, '') || '/'
    const copies: Promise<unknown>[] = [preloadSiteCopy(locale)]
    if (unprefixed === '/') copies.push(preloadHomeCopy(locale))
    if (unprefixed === '/icons') copies.push(preloadIconsCopy(locale))

    await Promise.all(copies.map(copy => copy.catch(error => reportError(error))))
}

/**
 * Registered only so `defaultPendingMs` applies: the router keeps the
 * current screen while a load is pending, and presents this component when
 * the delay elapses. Ten seconds exceeds any cold first load (chunks and
 * copy are already settled by `hydrate` above), so in practice the current
 * screen simply stays until the new one is ready instead of flashing the
 * empty pending fallback.
 */
function RoutePendingFallback() {
    return null
}

export function getRouter() {
    // Installed before hydration: the guards have to cover the first commit React
    // makes, not only the ones that follow.
    installDomRecovery()
    installErrorTracking()

    return createRouter({
        hydrate: preloadHydrationCopy,
        defaultPendingComponent: RoutePendingFallback,
        defaultPendingMs: 10_000,
        routeTree,
        defaultPreload: 'intent',
        scrollRestoration: true,
        // A language switch is the same page under another prefix, so every
        // locale shares one scroll entry: restoration returns to the reading
        // position instead of the top of the translated page.
        getScrollRestorationKey: location => localizePath(location.href, 'en'),
        defaultOnCatch: error => {
            reportError(error)
        },
        defaultErrorComponent: RouteErrorFallback,
    })
}

declare module '@tanstack/react-router' {
    interface Register {
        router: ReturnType<typeof getRouter>
    }
}
