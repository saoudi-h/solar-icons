import type { Translations } from 'fumadocs-ui/i18n'

import { fumadocsGerman } from './fumadocs-de'
import { fumadocsSpanish } from './fumadocs-es'
import { fumadocsDutch } from './fumadocs-nl'
import { fumadocsJapanese } from './fumadocs-ja'
import { fumadocsPolish } from './fumadocs-pl'
import { fumadocsChinese } from './fumadocs-zh'
import { fumadocsTraditionalChinese } from './fumadocs-zh-tw'
import { fumadocsArabic } from './fumadocs-ar'
import { fumadocsKorean } from './fumadocs-ko'
import { fumadocsRussian } from './fumadocs-ru'
import { fumadocsHindi } from './fumadocs-hi'
import { fumadocsTurkish } from './fumadocs-tr'
import { fumadocsVietnamese } from './fumadocs-vi'
import { fumadocsThai } from './fumadocs-th'
import { fumadocsPersian } from './fumadocs-fa'
import { fumadocsUrdu } from './fumadocs-ur'
import { fumadocsIndonesian } from './fumadocs-id'
import { fumadocsItalian } from './fumadocs-it'
import { fumadocsPortuguese } from './fumadocs-pt-br'
import { fumadocsEuropeanPortuguese } from './fumadocs-pt-pt'
import type { Locale } from './i18n'

export const fumadocsFrench: Partial<Translations> = {
    'Ask AI(AI chat button)': 'Demander à une IA',
    'Close Banner(banner)(aria-label)': 'Fermer le bandeau',
    'Close Search(search dialog)(aria-label)': 'Fermer la recherche',
    'Close Sidebar(aria-label)': 'Fermer la navigation',
    'Close Sidebar(sidebar)(aria-label)': 'Fermer la navigation',
    'Collapse Sidebar(sidebar)(aria-label)': 'Réduire la navigation',
    'Copied Anchor Link(heading anchor)(aria-label)': 'Lien copié',
    'Copied Markdown(page actions)': 'Markdown copié',
    'Copied Text(code block)(aria-label)': 'Code copié',
    'Copy Anchor Link(heading anchor)(aria-label)': 'Copier le lien vers cette section',
    'Copy Markdown(page actions)': 'Copier le Markdown',
    'Copy Text(code block)(aria-label)': 'Copier le code',
    'Dark(theme switcher)(aria-label)': 'Sombre',
    'Default(type table)': 'Valeur par défaut',
    'Edit on GitHub(edit page)': 'Modifier sur GitHub',
    'Hide Sidebar(sidebar)': 'Masquer la navigation',
    'Last updated on(page footer)': 'Dernière mise à jour le',
    'Layout Tab(layout tab trigger)': 'Section de la documentation',
    'Light(theme switcher)(aria-label)': 'Clair',
    'Next Page(pagination)': 'Page suivante',
    'No Headings(table of contents)': 'Aucune section',
    'No results found(search dialog)': 'Aucun résultat',
    'On this page(table of contents)': 'Sur cette page',
    'Open Search(search trigger)(aria-label)': 'Ouvrir la recherche',
    'Open Sidebar(aria-label)': 'Ouvrir la navigation',
    'Open Sidebar(sidebar)(aria-label)': 'Ouvrir la navigation',
    'Open in ChatGPT(page actions)': 'Ouvrir dans ChatGPT',
    'Open in Claude(page actions)': 'Ouvrir dans Claude',
    'Open in Cursor(page actions)': 'Ouvrir dans Cursor',
    'Open in GitHub(page actions)': 'Voir sur GitHub',
    'Open in Scira AI(page actions)': 'Ouvrir dans Scira AI',
    'Open(page actions)': 'Ouvrir',
    'Options(aria-label)': 'Options',
    'Parameters(type table)': 'Paramètres',
    'Previous Page(pagination)': 'Page précédente',
    'Prop(type table)': 'Propriété',
    'Read {url}, I want to ask questions about it.(page actions)':
        'Lis {url}. Je souhaite poser des questions sur cette page.',
    'Returns(type table)': 'Valeur de retour',
    'Search failed(search dialog)': 'La recherche a échoué',
    'Search failed, showing results for {query}(search dialog)':
        'La recherche a échoué. Résultats pour {query}',
    'Search(search dialog)': 'Rechercher',
    'Search(search trigger)': 'Rechercher',
    'Show Sidebar(sidebar)': 'Afficher la navigation',
    'System(theme switcher)(aria-label)': 'Système',
    'Table of Contents(inline table of contents)': 'Sommaire',
    'Theme(site menu)': 'Thème',
    'Toggle Theme(theme switcher)(aria-label)': 'Changer de thème',
    'Type(type table)': 'Type',
    'View as Markdown(page actions)': 'Afficher en Markdown',
}

/**
 * Translations of the Fumadocs chrome, per locale.
 *
 * A `Record`, so a language either brings its own or is reported as missing while
 * the site is built, rather than quietly showing the English chrome.
 */
export const fumadocsTranslations: Record<Locale, Partial<Translations> | undefined> = {
    en: undefined,
    fr: fumadocsFrench,
    es: fumadocsSpanish,
    'pt-br': fumadocsPortuguese,
    'pt-pt': fumadocsEuropeanPortuguese,
    it: fumadocsItalian,
    id: fumadocsIndonesian,
    de: fumadocsGerman,
    nl: fumadocsDutch,
    pl: fumadocsPolish,
    ja: fumadocsJapanese,
    zh: fumadocsChinese,
    'zh-tw': fumadocsTraditionalChinese,
    ar: fumadocsArabic,
    ko: fumadocsKorean,
    ru: fumadocsRussian,
    hi: fumadocsHindi,
    tr: fumadocsTurkish,
    vi: fumadocsVietnamese,
    th: fumadocsThai,
    fa: fumadocsPersian,
    ur: fumadocsUrdu,
}
