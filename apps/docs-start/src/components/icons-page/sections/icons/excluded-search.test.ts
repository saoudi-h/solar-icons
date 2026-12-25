import { describe, expect, it } from 'vitest'

import { matchExcludedSearch } from './excluded-search'

describe('matchExcludedSearch', () => {
    it('detects social media and brand queries', () => {
        expect(matchExcludedSearch('facebook')).toBe('brand')
        expect(matchExcludedSearch('Instagram')).toBe('brand')
        expect(matchExcludedSearch('discord logo')).toBe('brand')
        expect(matchExcludedSearch('steam icon')).toBe('brand')
        expect(matchExcludedSearch('ko-fi')).toBe('brand')
        expect(matchExcludedSearch('social media')).toBe('brand')
        expect(matchExcludedSearch('github')).toBe('brand')
    })

    it('detects country flag queries', () => {
        expect(matchExcludedSearch('france')).toBe('flag')
        expect(matchExcludedSearch('france flag')).toBe('flag')
        expect(matchExcludedSearch('drapeau maroc')).toBe('flag')
        expect(matchExcludedSearch('États-Unis')).toBe('flag')
        expect(matchExcludedSearch('country flag')).toBe('flag')
    })

    it('returns null for ordinary UI concepts and empty input', () => {
        expect(matchExcludedSearch('')).toBeNull()
        expect(matchExcludedSearch('   ')).toBeNull()
        expect(matchExcludedSearch('icon')).toBeNull()
        expect(matchExcludedSearch('svg icon')).toBeNull()
        expect(matchExcludedSearch('nonexistent widget')).toBeNull()
        expect(matchExcludedSearch('quantum toaster')).toBeNull()
    })
})
