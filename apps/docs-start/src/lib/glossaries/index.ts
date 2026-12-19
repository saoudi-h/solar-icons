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
 * One loader per locale, English included: the catalogue is authored in
 * English, so its entry resolves to no words rather than to a missing one.
 * A `Record` makes a locale without an entry a compile error instead of a
 * search that silently stays in English.
 */
const loaders: Record<Locale, () => Promise<Glossary>> = {
    en: () => Promise.resolve({}),
    fr: () => import('./fr').then(module => module.tagGlossaryFr),
    es: () => import('./es').then(module => module.tagGlossaryEs),
    'pt-br': () => import('./pt-br').then(module => module.tagGlossaryPtBr),
    'pt-pt': () => import('./pt-pt').then(module => module.tagGlossaryPtPt),
    it: () => import('./it').then(module => module.tagGlossaryIt),
    id: () => import('./id').then(module => module.tagGlossaryId),
    de: () => import('./de').then(module => module.tagGlossaryDe),
    nl: () => import('./nl').then(module => module.tagGlossaryNl),
    pl: () => import('./pl').then(module => module.tagGlossaryPl),
    ja: () => import('./ja').then(module => module.tagGlossaryJa),
    ko: () => import('./ko').then(module => module.tagGlossaryKo),
    ru: () => import('./ru').then(module => module.tagGlossaryRu),
    hi: () => import('./hi').then(module => module.tagGlossaryHi),
    tr: () => import('./tr').then(module => module.tagGlossaryTr),
    vi: () => import('./vi').then(module => module.tagGlossaryVi),
    th: () => import('./th').then(module => module.tagGlossaryTh),
    fa: () => import('./fa').then(module => module.tagGlossaryFa),
    ur: () => import('./ur').then(module => module.tagGlossaryUr),
    zh: () => import('./zh').then(module => module.tagGlossaryZh),
    'zh-tw': () => import('./zh-tw').then(module => module.tagGlossaryZhTw),
    ar: () => import('./ar').then(module => module.tagGlossaryAr),
}

/** Glossaries already fetched, by locale. */
const fetched = new Map<Locale, Glossary>()

/** Fetches in flight, so a second caller waits on the first instead of refetching. */
const pending = new Map<Locale, Promise<Glossary>>()

/** Whether the glossary of a locale is in memory, and therefore searchable. */
export function hasGlossary(locale: Locale): boolean {
    return fetched.has(locale)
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
export function loadGlossary(locale: Locale): Promise<Glossary> {
    const already = fetched.get(locale)
    if (already) return Promise.resolve(already)

    const inFlight = pending.get(locale)
    if (inFlight) return inFlight

    const promise = loaders[locale]().then(glossary => {
        fetched.set(locale, glossary)
        return glossary
    }).finally(() => {
        pending.delete(locale)
    })
    pending.set(locale, promise)
    return promise
}
