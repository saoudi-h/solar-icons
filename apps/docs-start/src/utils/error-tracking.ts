import type * as SentryBrowser from '@sentry/browser'

/**
 * Client-side stale-chunk recovery and optional error reporting.
 *
 * Reloads once (guarded by sessionStorage) if Vite emits `vite:preloadError`
 * after a deployment replaces hashed lazy chunks. Sentry (`@sentry/browser`)
 * is loaded dynamically after first paint only when `VITE_SENTRY_DSN` is set
 * at build time.
 */
interface ErrorTrackingEnv {
    VITE_SENTRY_DSN?: string
    VITE_APP_RELEASE?: string
}

interface UmamiClient {
    captureException?: (error: unknown) => void
}

declare global {
    interface Window {
        umami?: UmamiClient
    }
}

const viteEnv = (import.meta as { env?: ErrorTrackingEnv }).env
const sentryDsn = viteEnv?.VITE_SENTRY_DSN ?? ''
const appRelease = viteEnv?.VITE_APP_RELEASE ?? ''

const CHUNK_RELOAD_KEY = 'solar-icons:chunk-reload-at'
const CHUNK_RELOAD_WINDOW_MS = 30_000
const MAX_QUEUED_ERRORS = 20

let installed = false
let sentryLoading = false
let sentryClient: typeof SentryBrowser | null = null
const queuedErrors: unknown[] = []

function loadSentry(): void {
    if (!sentryDsn || sentryLoading || sentryClient || typeof window === 'undefined') return
    sentryLoading = true

    void import('@sentry/browser')
        .then(Sentry => {
            Sentry.init({
                dsn: sentryDsn,
                release: appRelease || undefined,
                tracesSampleRate: 0,
                sendClientReports: false,
            })
            sentryClient = Sentry
            for (const err of queuedErrors.splice(0)) {
                Sentry.captureException(err)
            }
        })
        .catch(() => {
            sentryLoading = false
        })
}

export function reportError(error: unknown): void {
    if (typeof window === 'undefined') return

    try {
        window.umami?.captureException?.(error)
    } catch {
        // Never let analytics reporting mask the original error.
    }

    if (!sentryDsn) return

    if (sentryClient) {
        sentryClient.captureException(error)
        return
    }

    if (queuedErrors.length < MAX_QUEUED_ERRORS) {
        queuedErrors.push(error)
    }
    loadSentry()
}

function shouldReloadForStaleChunk(): boolean {
    try {
        const last = Number(window.sessionStorage.getItem(CHUNK_RELOAD_KEY) ?? '0')
        if (Number.isFinite(last) && Date.now() - last < CHUNK_RELOAD_WINDOW_MS) {
            return false
        }
        window.sessionStorage.setItem(CHUNK_RELOAD_KEY, String(Date.now()))
        return true
    } catch {
        return false
    }
}

export function installErrorTracking(): void {
    if (installed || typeof window === 'undefined') return
    installed = true

    window.addEventListener('vite:preloadError', event => {
        reportError(event.payload)
        if (shouldReloadForStaleChunk()) {
            event.preventDefault()
            window.location.reload()
        }
    })

    if (!sentryDsn) return

    const schedule = () => {
        if ('requestIdleCallback' in window) {
            window.requestIdleCallback(() => loadSentry(), { timeout: 3000 })
        } else {
            globalThis.setTimeout(() => loadSentry(), 1500)
        }
    }

    if (document.readyState === 'complete') {
        schedule()
    } else {
        window.addEventListener('load', schedule, { once: true })
    }
}
