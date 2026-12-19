import { describe, expect, it } from 'vitest'

import { negotiateLocale } from './i18n'

describe('negotiateLocale', () => {
    it('prefers the remembered choice over the browser languages', () => {
        expect(negotiateLocale(['en-US'], 'fr')).toBe('fr')
    })

    it('ignores a remembered value that is not a known locale', () => {
        expect(negotiateLocale(['de-DE'], 'xx')).toBe('de')
    })

    it('matches a full tag first, then the primary subtag', () => {
        expect(negotiateLocale(['pt-PT', 'en'])).toBe('pt-pt')
        expect(negotiateLocale(['fr-CA'])).toBe('fr')
        expect(negotiateLocale(['zh-Hans-CN'])).toBe('zh')
        expect(negotiateLocale(['zh-TW'])).toBe('zh-tw')
        expect(negotiateLocale(['zh-Hant-TW'])).toBe('zh-tw')
        expect(negotiateLocale(['zh-HK'])).toBe('zh-tw')
        expect(negotiateLocale(['zh-MO'])).toBe('zh-tw')
        expect(negotiateLocale(['zh-Hans-HK'])).toBe('zh')
    })

    it('sends a bare pt to pt-br', () => {
        expect(negotiateLocale(['pt'])).toBe('pt-br')
    })

    it('falls back to English when nothing matches', () => {
        expect(negotiateLocale(['xx-YY'])).toBe('en')
        expect(negotiateLocale([])).toBe('en')
    })
})
