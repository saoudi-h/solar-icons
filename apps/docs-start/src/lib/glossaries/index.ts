import type { Locale } from '~/lib/i18n'

/** Words an icon answers to in one language: French for an English term. */
export type Glossary = Record<string, string | string[]>

/**
 * One module per language, imported on demand.
 *
 * A glossary is search data, not code: a reader must never download the words of
 * a language they do not read, and adding a language must not change what an
 * existing reader downloads. Each entry below becomes its own chunk.
 *
 * English has no entry: the catalogue is authored in English, so there is
 * nothing to add to it.
 */
const loaders: Partial<Record<Locale, () => Promise<Glossary>>> = {
    fr: () => import('./fr').then(module => module.tagGlossaryFr),
}

/** Glossaries already fetched, by locale. */
const fetched = new Map<Locale, Glossary>()

/** Fetches in flight, so a second caller waits on the first instead of refetching. */
const pending = new Map<Locale, Promise<Glossary>>()

/** Whether the glossary of a locale is in memory, and therefore searchable. */
export function hasGlossary(locale: Locale): boolean {
    return locale === 'en' || fetched.has(locale)
}

/**
 * The glossary of a locale once loaded, `undefined` before that.
 *
 * Search reads this synchronously. `undefined` means the translated terms are
 * not available yet, not that the language has none.
 */
export function glossaryFor(locale: Locale): Glossary | undefined {
    return fetched.get(locale)
}

/** Fetches the glossary of a locale, once. Resolves immediately for English. */
export function loadGlossary(locale: Locale): Promise<Glossary | undefined> {
    const already = fetched.get(locale)
    if (already) return Promise.resolve(already)

    const inFlight = pending.get(locale)
    if (inFlight) return inFlight

    const load = loaders[locale]
    if (!load) return Promise.resolve(undefined)

    const promise = load().then(glossary => {
        fetched.set(locale, glossary)
        pending.delete(locale)
        return glossary
    })
    pending.set(locale, promise)
    return promise
}
