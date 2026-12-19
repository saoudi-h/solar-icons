import { afterEach, expect, it, vi } from 'vitest'

afterEach(() => {
    vi.doUnmock('./zh-tw')
    vi.resetModules()
})

it('shares an in-flight load and retries after a failed import', async () => {
    vi.resetModules()
    vi.doMock('./zh-tw', () => { throw new Error('network error') })
    const { loadGlossary, hasGlossary } = await import('./index')

    const first = loadGlossary('zh-tw')
    expect(loadGlossary('zh-tw')).toBe(first)
    await expect(first).rejects.toThrow()
    expect(hasGlossary('zh-tw')).toBe(false)

    vi.doUnmock('./zh-tw')
    const glossary = await loadGlossary('zh-tw')
    expect(glossary['counter-clockwise']).toBe('逆時針')
    expect(hasGlossary('zh-tw')).toBe(true)
})
