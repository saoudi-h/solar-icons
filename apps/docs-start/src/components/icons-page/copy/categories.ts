import type { Locale } from '~/lib/i18n'

/**
 * Names of the catalogue categories, in French.
 *
 * The slugs are the identifiers the explorer filters on, so only the label is
 * translated: `/icons?category=money` keeps working in both locales. A slug
 * missing here falls back to the slug itself, dashed words turned into spaces,
 * which is what English shows.
 */
const CATEGORY_LABELS_FR: Record<string, string> = {
    arrows: 'Flèches',
    'arrows-action': "Flèches d'action",
    astronomy: 'Astronomie',
    building: 'Bâtiments',
    business: 'Entreprise',
    call: 'Appels',
    devices: 'Appareils',
    faces: 'Visages',
    files: 'Fichiers',
    folders: 'Dossiers',
    food: 'Alimentation',
    hands: 'Mains',
    home: 'Maison',
    it: 'Informatique',
    like: 'Réactions',
    list: 'Listes',
    map: 'Cartes',
    medicine: 'Médecine',
    messages: 'Messages',
    money: 'Argent',
    nature: 'Nature',
    notes: 'Notes',
    notifications: 'Notifications',
    parts: 'Éléments',
    school: 'École',
    search: 'Recherche',
    security: 'Sécurité',
    settings: 'Réglages',
    shopping: 'Achats',
    sports: 'Sport',
    'text-formatting': 'Mise en forme du texte',
    time: 'Temps',
    tools: 'Outils',
    ui: 'Interface',
    users: 'Utilisateurs',
    video: 'Vidéo',
    weather: 'Météo',
}

/**
 * Labels per locale. English is empty on purpose: it shows the slug as words,
 * which is the fallback below. A `Record` makes a locale without a table a
 * compile error instead of a silent fall back to English words.
 */
const CATEGORY_LABELS: Record<Locale, Record<string, string>> = {
    en: {},
    fr: CATEGORY_LABELS_FR,
}

/** Label of a catalogue category, in the reader's language. */
export function categoryLabel(category: string, locale: Locale): string {
    return CATEGORY_LABELS[locale][category] ?? words(category)
}

/** The slug as words: `arrows-action` reads `arrows action`. */
function words(category: string): string {
    return category.replace(/-/g, ' ')
}
