import Fuse from 'fuse.js'
import { beforeAll, describe, expect, it } from 'vitest'

import { loadGlossary } from '~/lib/glossaries'

import original from '../../../../../generated/descriptions'
import { getAllIcons, iconsInRankOrder, searchIcons } from './utils'

// The words of a language are a separate chunk in the browser, fetched on
// demand. The tests have to ask for them the way the page does.
beforeAll(async () => {
    await loadGlossary('fr')
})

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
        // "maison" fuzzy-matches the English tag "masonry"; "accueil" checks
        // that the French glossary itself is not indexed for English readers.
        expect(searchIcons({ keyword: 'accueil', locale: 'en' })).toEqual([])
    })

    it('finds the same icons with or without the accent or ligature', () => {
        const names = (term: string) =>
            searchIcons({ keyword: term, locale: 'fr' }).map(icon => icon.name)

        for (const [plain, accented] of [
            ['oeil', 'œil'],
            ['coeur', 'cœur'],
            ['cle', 'clé'],
            ['reseau', 'réseau'],
        ] as const) {
            expect(names(plain), plain).toEqual(names(accented))
            expect(names(plain).length, plain).toBeGreaterThan(0)
        }
    })

    it('ranks the icon a French word names, not the ones that merely mention it', () => {
        // The icon is called `home`; its tags name smart speakers, so the word
        // used to rank those first.
        expect(
            searchIcons({ keyword: 'maison', locale: 'fr' })
                .slice(0, 3)
                .map(icon => icon.name)
        ).toContain('home')

        expect(
            searchIcons({ keyword: 'coeur', locale: 'fr' })
                .slice(0, 5)
                .some(icon => icon.name.includes('heart'))
        ).toBe(true)

        expect(searchIcons({ keyword: 'dossier', locale: 'fr' })[0]?.name).toBe('folder')
    })

    it('accepts the words a French reader really types', () => {
        for (const [term, expected] of [
            ['poubelle', 'trash-bin'],
            ['accueil', 'home'],
        ] as const) {
            const names = searchIcons({ keyword: term, locale: 'fr' }).map(icon => icon.name)
            expect(names.length, term).toBeGreaterThan(0)
            expect(
                names.some(name => name.includes(expected)),
                term
            ).toBe(true)
        }
    })

    it('keeps drawing-search ranking and drops unknown ids', () => {
        const icons = getAllIcons()
        const first = icons[10]!
        const second = icons[0]!
        expect(
            iconsInRankOrder([second.name, 'no-such-icon', first.name]).map(icon => icon.name)
        ).toEqual([second.name, first.name])
        const extended = icons.find(icon => icon.origin === 'extended')!
        expect(iconsInRankOrder([second.name, extended.name], 'extended')).toEqual([extended])
    })

    it('keeps both ideas of a compound tag', () => {
        // "Image Delete" used to keep only "image", so its deletion was lost.
        expect(searchIcons({ keyword: 'supprimer', locale: 'fr' }).length).toBeGreaterThan(0)
        expect(
            searchIcons({ keyword: 'eclair', locale: 'fr' })
                .map(icon => icon.name)
                .some(name => name.includes('bolt'))
        ).toBe(true)
    })
})
