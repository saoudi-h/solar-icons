import { use } from 'react'

import type { Locale } from '~/lib/i18n'

import type { SiteCopy } from './types'

export type { SiteCopy }

/**
 * One module per language, imported on demand.
 *
 * The chrome surrounds every page, so its text must not grow with the number of
 * languages the site publishes: each entry below becomes its own chunk, and a
 * reader downloads the language they read.
 *
 * The type is a `Record`, so a new language cannot be added to `i18n.ts` without
 * its module existing here.
 */
const loaders: Record<Locale, () => Promise<{ default: SiteCopy }>> = {
    en: () => import('./en'),
    fr: () => import('./fr'),
    es: () => import('./es'),
    'pt-br': () => import('./pt-br'),
    'pt-pt': () => import('./pt-pt'),
    it: () => import('./it'),
    id: () => import('./id'),
    de: () => import('./de'),
    nl: () => import('./nl'),
    pl: () => import('./pl'),
    ja: () => import('./ja'),
    ko: () => import('./ko'),
    ru: () => import('./ru'),
    hi: () => import('./hi'),
    tr: () => import('./tr'),
    vi: () => import('./vi'),
    th: () => import('./th'),
    fa: () => import('./fa'),
    ur: () => import('./ur'),
    zh: () => import('./zh'),
    'zh-tw': () => import('./zh-tw'),
    ar: () => import('./ar'),
}

const pending = new Map<Locale, Promise<SiteCopy>>()

function copyOf(locale: Locale): Promise<SiteCopy> {
    const cached = pending.get(locale)
    if (cached) return cached

    const promise = loaders[locale]().then(module => module.default)
    // A failed chunk fetch must not poison this locale for the session: the
    // next caller retries the import instead of reusing the rejection.
    promise.catch(() => {
        if (pending.get(locale) === promise) pending.delete(locale)
    })
    pending.set(locale, promise)
    return promise
}

/**
 * Fetches the text of the chrome for a locale, without rendering anything.
 *
 * A route calls this before it renders, so `useSiteCopy` reads a promise that is
 * already settled: React then renders the text instead of suspending, which
 * keeps it in the HTML rather than in a placeholder that only a script reveals.
 */
export function preloadSiteCopy(locale: Locale): Promise<SiteCopy> {
    return copyOf(locale)
}

/**
 * Text of the site chrome, in the language of the reader.
 *
 * `use` suspends until the module is in memory: the server has it before it
 * writes the HTML, and the browser has it before it hydrates.
 */
export function useSiteCopy(locale: Locale): SiteCopy {
    return use(copyOf(locale))
}
