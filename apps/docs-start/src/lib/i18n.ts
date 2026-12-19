import type { I18nConfig } from 'fumadocs-core/i18n'

export const languages = ['en', 'fr', 'es', 'pt-br', 'pt-pt', 'it', 'id', 'de', 'nl', 'pl', 'ja', 'zh', 'zh-tw', 'ar', 'ko', 'ru', 'hi', 'tr', 'vi', 'th', 'fa', 'ur'] as const

export type Locale = (typeof languages)[number]

export const i18n: I18nConfig<Locale> = {
    languages: [...languages],
    defaultLanguage: 'en',
    // English keeps the current URLs; every other locale gets a prefix.
    hideLocale: 'default-locale',
    // `content/docs/<locale>/…`, so a new locale adds a folder, not a suffix.
    parser: 'dir',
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
    es: 'Español',
    'pt-br': 'Português (Brasil)',
    'pt-pt': 'Português',
    it: 'Italiano',
    id: 'Bahasa Indonesia',
    de: 'Deutsch',
    nl: 'Nederlands',
    pl: 'Polski',
    ja: '日本語',
    zh: '简体中文',
    'zh-tw': '繁體中文',
    ar: 'العربية',
    ko: '한국어',
    ru: 'Русский',
    hi: 'हिन्दी',
    tr: 'Türkçe',
    vi: 'Tiếng Việt',
    th: 'ไทย',
    fa: 'فارسی',
    ur: 'اردو',
}

/**
 * BCP 47 tag of each locale, for `Intl` number, date and list formatting.
 *
 * Kept apart from the locale code: `fr` and `fr-FR` are not interchangeable when
 * formatting a date, and a regional variant (`pt-BR`, `pt-PT`) picks its own tag
 * while sharing the language.
 */
export const numberLocales: Record<Locale, string> = {
    en: 'en-US',
    fr: 'fr-FR',
    es: 'es-ES',
    'pt-br': 'pt-BR',
    'pt-pt': 'pt-PT',
    it: 'it-IT',
    id: 'id-ID',
    de: 'de-DE',
    nl: 'nl-NL',
    pl: 'pl-PL',
    ja: 'ja-JP',
    zh: 'zh-CN',
    'zh-tw': 'zh-TW',
    ar: 'ar-EG-u-nu-latn',
    ko: 'ko-KR',
    ru: 'ru-RU',
    hi: 'hi-IN-u-nu-latn',
    tr: 'tr-TR',
    vi: 'vi-VN',
    th: 'th-TH-u-nu-latn',
    fa: 'fa-IR-u-nu-latn',
    ur: 'ur-PK-u-nu-latn',
}

/** Locale of a pathname, falling back to the default language. */
export function localeFromPath(pathname: string): Locale {
    const [first] = pathname.split('/').filter(Boolean)
    return languages.find(language => language === first) ?? i18n.defaultLanguage
}

/** Writing direction of a locale: Arabic is the first right-to-left one. */
export function localeDirection(locale: Locale): 'ltr' | 'rtl' {
    return locale === 'ar' || locale === 'fa' || locale === 'ur' ? 'rtl' : 'ltr'
}

/** Changes the locale of a site URL while preserving its query and fragment. */
export function localizePath(url: string, locale: Locale): string {
    if (!url.startsWith('/') || url.startsWith('//')) return url
    const end = url.search(/[?#]/)
    const pathname = end === -1 ? url : url.slice(0, end)
    const suffix = end === -1 ? '' : url.slice(end)
    const [firstSegment] = pathname.split('/').filter(Boolean)
    const hasLocalePrefix = languages.some(language => language === firstSegment)
    const unprefixed = hasLocalePrefix
        ? pathname.slice(firstSegment!.length + 1) || '/'
        : pathname

    if (locale === i18n.defaultLanguage) return unprefixed + suffix
    return `/${locale}${unprefixed === '/' ? '' : unprefixed}${suffix}`
}

/**
 * The locale a visitor asked for by hand, kept for a year. It outranks the
 * browser language: someone who picked French once should not be sent back
 * to English because their browser restarted in English.
 */
export const LOCALE_COOKIE = 'si-lang'

export function rememberLocale(locale: Locale) {
    document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${365 * 24 * 60 * 60}; SameSite=Lax`
}

function matchLocale(tag: string): Locale | undefined {
    const normalized = tag.toLowerCase().replace('_', '-')
    const exact = languages.find(language => language === normalized)
    if (exact) return exact
    if (/^zh-(hant|hk|mo)(-|$)/.test(normalized)) return 'zh-tw'
    const primary = normalized.split('-')[0]
    if (primary === 'pt') return 'pt-br'
    return languages.find(language => language === primary)
}

/**
 * Locale for the unprefixed root: the remembered choice first, then the
 * browser languages in order, then English. Mirrored by the inline head
 * script in `__root.tsx`, which must run before the first paint; keep the
 * two in step.
 */
export function negotiateLocale(browserLanguages: readonly string[], remembered?: string | null): Locale {
    if (remembered && languages.includes(remembered as Locale)) return remembered as Locale
    for (const tag of browserLanguages) {
        const locale = matchLocale(tag)
        if (locale) return locale
    }
    return i18n.defaultLanguage
}

export function localeAlternates(path: string) {
    return [
        ...languages.map(locale => ({ hreflang: locale, path: localizePath(path, locale) })),
        { hreflang: 'x-default', path: localizePath(path, 'en') },
    ]
}
