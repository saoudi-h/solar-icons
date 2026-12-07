import type { I18nConfig } from 'fumadocs-core/i18n'

/**
 * Locale list of the documentation. English is the source of truth and the only
 * content today; a locale is added here once its pages exist, never before, so
 * an untranslated page can never be published under a foreign URL.
 */
export const languages = ['en'] as const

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

/** Locale of a pathname, falling back to the default language. */
export function localeFromPath(pathname: string): Locale {
    const [first] = pathname.split('/').filter(Boolean)
    return languages.find(language => language === first) ?? i18n.defaultLanguage
}
