import type { Category } from '@solar-icons/core'
import Fuse from 'fuse.js'
import type { IconData } from '~generated/descriptions'

import catalog from '~/generated/icon-catalog.json'
import { glossaryFor, type Glossary } from '~/lib/glossaries'
import type { Locale } from '~/lib/i18n'

import { categoryLabel } from '../../copy'

// Reuse category tag arrays without repeating them in the downloaded catalogue.
const icons: IconData[] = catalog.icons.map(icon => ({
    ...icon,
    category: icon.category as IconData['category'],
    origin: icon.origin as IconData['origin'],
    categoryTags:
        icon.categoryTags ??
        catalog.categoryTags[icon.category as keyof typeof catalog.categoryTags],
}))

/** Fields every locale searches: the identifier words stay reachable everywhere. */
const baseKeys = ['name', 'tags', 'category', 'categoryTags'] as const

/**
 * An icon plus the terms it is reachable by in the reader's language.
 *
 * The English fields stay: a developer looks for `folder` whatever the site
 * shows, because that is the name in the package. The localized words are
 * added, so someone who reads "Dossiers" can type "dossiers" and find it.
 *
 * The translated terms are kept apart and as a list, not glued into one string.
 * Fuse lowers the score of long fields, so a single paragraph of every tag of an
 * icon pushed the obvious result (`home` for "maison") behind icons that merely
 * mention the word.
 */
type SearchDocument = IconData & {
    localizedCategory: string[]
    localizedName: string[]
    localizedTags: string[]
}

/**
 * Search form of a word: no accent, no ligature, lower case.
 *
 * French is typed on keyboards that do not always offer `œ` or the accents, so
 * a reader writes `coeur`, `oeil`, `cle`. Indexing and replacing the query the
 * same way makes both spellings meet.
 */
function searchForm(value: string): string {
    return value
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/œ/gi, 'oe')
        .replace(/æ/gi, 'ae')
        .toLowerCase()
}

/**
 * Words of the catalogue, translated, for the language of the reader.
 *
 * A compound tag carries several ideas: "Image Delete" is an image *and* a
 * deletion. The glossary keeps one phrase for it, so the words it does not carry
 * are looked up one by one rather than lost.
 */
function frenchWords(glossary: Glossary, term: string): string[] {
    const value = glossary[term]
    if (value) return (Array.isArray(value) ? value : [value]).map(searchForm)
    if (!term.includes(' ')) return []

    return term.split(/\s+/).flatMap(word => frenchWords(glossary, word))
}

/**
 * Words an icon answers to in a language other than English.
 *
 * `glossary` is `undefined` while the words of the language are still being
 * fetched, and for English: the caller then searches the English terms alone.
 */
function localizedTerms(icon: IconData, locale: Locale, glossary?: Glossary) {
    if (!glossary) {
        return { localizedCategory: [], localizedName: [], localizedTags: [] }
    }

    // The name is an identifier and stays as it is, but its words still have to
    // be reachable in French: the icon called `home` is the one a reader looking
    // for "maison" means, even when its tags name a brand of smart speaker.
    const localizedName = new Set(icon.name.split('-').flatMap(word => frenchWords(glossary, word)))
    const localizedTags = new Set(
        [...(icon.tags ?? []), ...(icon.categoryTags ?? [])].flatMap(term =>
            frenchWords(glossary, term)
        )
    )

    return {
        localizedCategory: [searchForm(categoryLabel(icon.category, locale))],
        localizedName: [...localizedName],
        localizedTags: [...localizedTags],
    }
}

const fuseOptions = (localized: boolean) => ({
    keys: localized
        ? [
              ...baseKeys,
              { name: 'localizedCategory', weight: 1 },
              { name: 'localizedName', weight: 3 },
              { name: 'localizedTags', weight: 1 },
          ]
        : [...baseKeys],
    threshold: 0.2,
    ignoreLocation: true,
})

// Search indexes are independent of the query. Build each at most once.
const indexes = new Map<string, Fuse<SearchDocument>>()

export type CategoryOption = {
    value: Category
    label: Category
}
export const getAllIcons = (): IconData[] => {
    return icons as IconData[]
}

/**
 * Catalogue icons in the order of `ids` (drawing-search ranking), keeping the
 * origin filter the text search applies. Unknown ids drop out.
 */
export const iconsInRankOrder = (
    ids: readonly string[],
    origin: OriginFilter = 'all'
): IconData[] => {
    const byName = new Map(getAllIcons().map(icon => [icon.name, icon]))
    const ranked = ids.flatMap(id => {
        const icon = byName.get(id)
        return icon ? [icon] : []
    })
    return origin === 'extended' ? ranked.filter(icon => icon.origin === 'extended') : ranked
}

export type OriginFilter = 'all' | 'extended'

export const searchIcons = ({
    keyword,
    categories,
    origin = 'all',
    locale = 'en',
}: {
    keyword?: string
    categories?: CategoryOption[] | undefined
    origin?: OriginFilter
    locale?: Locale
}): IconData[] => {
    const categoryFilteredIcons = categories?.length
        ? getAllIcons().filter(icon => categories.some(c => c.value === icon.category))
        : getAllIcons()
    const preFilteredIcons =
        origin === 'extended'
            ? categoryFilteredIcons.filter(icon => icon.origin === 'extended')
            : categoryFilteredIcons

    if (keyword?.trim()) {
        // Until the words of the language are fetched, the explorer answers with
        // the English index rather than with nothing at all. The caller searches
        // again once the glossary has arrived, which rebuilds the localized one.
        const glossary = locale === 'en' ? undefined : glossaryFor(locale)
        const localized = glossary !== undefined
        const indexKey = `${origin}:${localized ? locale : 'en'}`
        let fuseSearch = categories?.length ? undefined : indexes.get(indexKey)
        if (!fuseSearch) {
            const documents: SearchDocument[] = preFilteredIcons.map(icon => ({
                ...icon,
                ...localizedTerms(icon, locale, glossary),
            }))
            fuseSearch = new Fuse(documents, fuseOptions(localized))
            if (!categories?.length) indexes.set(indexKey, fuseSearch)
        }

        const terms = keyword.trim().split(/\s+/).filter(Boolean).map(searchForm)
        const query: string | { $and: string[] } =
            terms.length > 1 ? { $and: terms } : (terms[0] as string)

        return fuseSearch.search(query).map(r => r.item)
    }

    return preFilteredIcons
}
