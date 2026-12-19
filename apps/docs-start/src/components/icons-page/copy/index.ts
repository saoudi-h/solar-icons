import { use } from 'react'

import type { Locale } from '~/lib/i18n'

import type { IconsCopy } from './types'

export { categoryLabel } from './categories'
export type { IconsCopy }

/**
 * One module per language, imported on demand.
 *
 * The text of the explorer is needed to paint it, so it cannot wait for the
 * first render — but it must also not grow with the number of languages the site
 * ships. Each entry below becomes its own chunk: a reader downloads the words of
 * their language, and adding a language leaves the others untouched.
 *
 * The type is a `Record`, so a new language cannot be added to `i18n.ts` without
 * its module existing here. The category labels stay out of these modules: the
 * search resolves them while it builds its index, synchronously.
 */
const loaders: Record<Locale, () => Promise<{ default: IconsCopy }>> = {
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

const pending = new Map<Locale, Promise<IconsCopy>>()

function copyOf(locale: Locale): Promise<IconsCopy> {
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
 * Fetches the text of the explorer for a locale, before anything renders.
 * A settled promise keeps `useIconsCopy` from suspending the server render.
 */
export function preloadIconsCopy(locale: Locale): Promise<IconsCopy> {
    return copyOf(locale)
}

/**
 * Text of the icon explorer, in the language of the reader.
 *
 * `use` suspends until the module is in memory: the server has it before it
 * writes the HTML, and the browser has it before it hydrates, so the page never
 * shows another language first.
 */
export function useIconsCopy(locale: Locale): IconsCopy {
    return use(copyOf(locale))
}
