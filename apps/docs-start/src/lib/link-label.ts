import type { Locale } from './i18n'

/**
 * Label of a configured link in the reader's language.
 *
 * `config` writes the link once, in English under `label`, and carries the
 * translations as fields named after the locale. A language without one falls
 * back to English, which is also what the default language shows — no language
 * needs a branch in the component that renders the link.
 */
export function linkLabel<T extends object>(link: T, locale: Locale): string {
    const fields = link as Record<string, unknown>
    const translated = fields[locale]
    if (typeof translated === 'string') return translated

    return typeof fields.label === 'string' ? fields.label : ''
}
