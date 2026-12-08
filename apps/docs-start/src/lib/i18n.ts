import type { I18nConfig } from 'fumadocs-core/i18n'

/**
 * Locale list of the documentation. English is the source of truth, so a locale
 * is added here once its pages exist, never before: an untranslated page can
 * never be published under a foreign URL.
 *
 * French is the pilot. Its pages carry `translatedFrom`, the English commit they
 * were made from, and `reviewed`, which stays `false` until a native speaker
 * reads the page.
 */
export const languages = ['en', 'fr'] as const

export type Locale = (typeof languages)[number]

export const i18n: I18nConfig<Locale> = {
    languages: [...languages],
    defaultLanguage: 'en',
    // English keeps the current URLs; every other locale gets a prefix.
    hideLocale: 'default-locale',
    // `content/docs/<locale>/…`, so a new locale adds a folder, not a suffix.
    parser: 'dir',
    fallbackLanguage: 'en',
}

/**
 * Name of each locale, written in that locale.
 *
 * A reader looking for their own language recognises it only in its own script:
 * `Français` rather than `French`, and later `日本語` rather than `Japanese`.
 */
export const languageNames: Record<Locale, string> = {
    en: 'English',
    fr: 'Français',
}

/** Locale of a pathname, falling back to the default language. */
export function localeFromPath(pathname: string): Locale {
    const [first] = pathname.split('/').filter(Boolean)
    return languages.find(language => language === first) ?? i18n.defaultLanguage
}
