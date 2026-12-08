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
}

const pending = new Map<Locale, Promise<SiteCopy>>()

function copyOf(locale: Locale): Promise<SiteCopy> {
    const cached = pending.get(locale)
    if (cached) return cached

    const promise = loaders[locale]().then(module => module.default)
    pending.set(locale, promise)
    return promise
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
