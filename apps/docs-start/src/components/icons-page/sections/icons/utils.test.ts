import Fuse from 'fuse.js'
import { describe, expect, it } from 'vitest'

import original from '../../../../../generated/descriptions'
import { getAllIcons, searchIcons } from './utils'

describe('compact explorer catalogue', () => {
    it('preserves every name, tag and extension field used by the explorer', () => {
        expect(getAllIcons()).toEqual(
            original.map(({ name, category, categoryTags, tags, origin, addedAt }) => ({
                name,
                category,
                categoryTags,
                tags,
                ...(origin === 'extended' ? { origin } : {}),
                ...(addedAt ? { addedAt } : {}),
            }))
        )
    })

    it('preserves search results and ranking, including exceptional category tags', () => {
        for (const origin of ['all', 'extended'] as const) {
            const source =
                origin === 'all' ? original : original.filter(icon => icon.origin === 'extended')
            const reference = new Fuse(source, {
                keys: ['name', 'tags', 'category', 'categoryTags'],
                threshold: 0.2,
                ignoreLocation: true,
            })
            for (const keyword of [
                'home',
                'arrow right',
                'fashion',
                'fitness',
                'text-bold',
                'security',
                'zzzzzzzz',
            ]) {
                const terms = keyword.split(' ')
                const query = terms.length > 1 ? { $and: terms } : terms[0]!
                expect(searchIcons({ keyword, origin }).map(icon => icon.name)).toEqual(
                    reference.search(query).map(result => result.item.name)
                )
            }
        }
        expect(searchIcons({ keyword: '   ' })).toEqual(getAllIcons())
    })

    it('finds a category in the language shown and keeps the English identifier', () => {
        const french = searchIcons({ keyword: 'dossiers', locale: 'fr' })

        // The explorer shows "Dossiers", so the word has to find something.
        expect(french.length).toBeGreaterThan(0)
        expect(
            french.every(icon => icon.category === 'folders' || icon.tags?.includes('folder'))
        ).toBe(true)

        // The slug is what the package exports, so it still answers in French.
        expect(searchIcons({ keyword: 'folders', locale: 'fr' }).length).toBeGreaterThan(0)

        // And English has no reason to answer to the French word.
        expect(searchIcons({ keyword: 'dossiers', locale: 'en' })).toEqual([])
    })

    it('finds an icon by a tag written in French', () => {
        const french = searchIcons({ keyword: 'maison', locale: 'fr' })

        expect(french.length).toBeGreaterThan(0)
        expect(french.some(icon => icon.tags?.includes('home'))).toBe(true)

        // Both vocabularies are searched together, never one instead of the other.
        expect(searchIcons({ keyword: 'home', locale: 'fr' }).length).toBeGreaterThan(0)
        expect(searchIcons({ keyword: 'maison', locale: 'en' })).toEqual([])
    })
})
