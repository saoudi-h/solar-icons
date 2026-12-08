import type { Category } from '@solar-icons/core'
import Fuse from 'fuse.js'
import type { IconData } from '~generated/descriptions'

import catalog from '~/generated/icon-catalog.json'
import { tagGlossaryFr } from '~/lib/catalog-glossary'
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
 */
type SearchDocument = IconData & { localized: string }

/** Words an icon answers to in a language other than English. */
function localizedTerms(icon: IconData, locale: Locale): string {
    const terms = [categoryLabel(icon.category, locale)]

    const glossary = locale === 'fr' ? tagGlossaryFr : undefined
    if (!glossary) return terms.join(' ')

    for (const tag of icon.tags ?? []) terms.push(glossary[tag] ?? '')
    for (const tag of icon.categoryTags ?? []) terms.push(glossary[tag] ?? '')

    return terms.filter(Boolean).join(' ')
}

const fuseOptions = (localized: boolean) => ({
    keys: localized ? [...baseKeys, 'localized'] : [...baseKeys],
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
        const localized = locale !== 'en'
        const indexKey = `${origin}:${locale}`
        let fuseSearch = categories?.length ? undefined : indexes.get(indexKey)
        if (!fuseSearch) {
            const documents: SearchDocument[] = preFilteredIcons.map(icon => ({
                ...icon,
                localized: localized ? localizedTerms(icon, locale) : '',
            }))
            fuseSearch = new Fuse(documents, fuseOptions(localized))
            if (!categories?.length) indexes.set(indexKey, fuseSearch)
        }

        const terms = keyword.toLowerCase().trim().split(/\s+/).filter(Boolean)
        const query: string | { $and: string[] } =
            terms.length > 1 ? { $and: terms } : (terms[0] as string)

        return fuseSearch.search(query).map(r => r.item)
    }

    return preFilteredIcons
}
