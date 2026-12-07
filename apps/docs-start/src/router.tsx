import { createRouter, Link, type ErrorComponentProps } from '@tanstack/react-router'

import { installDomRecovery } from '~/lib/dom-recovery'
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

export function getRouter() {
    // Installed before hydration: the guards have to cover the first commit React
    // makes, not only the ones that follow.
    installDomRecovery()
    installErrorTracking()

    return createRouter({
        routeTree,
        defaultPreload: 'intent',
        scrollRestoration: true,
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
