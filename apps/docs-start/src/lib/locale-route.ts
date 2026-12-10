import { notFound, redirect } from '@tanstack/react-router'

import { i18n, languages, localizePath, type Locale } from './i18n'

/**
 * Locale of a `$lang` URL segment.
 *
 * The segment is checked against the known locales, so an unknown one is a 404
 * rather than a page rendered for a language that does not exist. The default
 * language is served without a prefix, so `/en/icons` is sent to `/icons`
 * instead of publishing a second address for the same page.
 */
export function requireLocale(lang: string, pathname: string): Locale {
    const locale = languages.find(language => language === lang)
    if (!locale) throw notFound()

    if (locale === i18n.defaultLanguage) {
        throw redirect({ href: localizePath(pathname, locale), statusCode: 301 })
    }

    return locale
}

/**
 * Target of the blog index, in the reader's language.
 *
 * A `<Link to>` takes a route pattern and its parameters, not a finished URL:
 * `/fr/blog` is no longer a route of its own, so the locale travels as a
 * parameter of the shared one.
 */
export function blogIndexRoute(locale: Locale) {
    return locale === i18n.defaultLanguage
        ? ({ to: '/blog' } as const)
        : ({ to: '/$lang/blog', params: { lang: locale } } as const)
}
