import type { Locale } from '~/lib/i18n'

/**
 * Reader-facing text of the icon explorer.
 *
 * Icon names, style names (`Bold`, `Linear`, …) and URLs are technical
 * identifiers: they stay as they are in every locale, so only the words around
 * them live here.
 */
export interface IconsCopy {
    /** Heading of the page, read by screen readers only. */
    heading: (icons: string, styles: number) => string
    categories: {
        label: string
        navigation: string
    }
    search: {
        label: string
        placeholder: string
        clear: string
        count: (count: number) => string
        /** Language the live result counter is written in. */
        countLocale: string
    }
    style: {
        group: string
    }
    view: {
        group: string
        flat: string
        grouped: string
        flatTip: string
        groupedTip: string
        showNames: string
        hideNames: string
    }
    appearance: {
        button: string
        buttonTip: string
        drawerTitle: string
        drawerButton: string
        size: string
        sizeTip: string
        stroke: string
        strokeTip: string
        primaryColor: string
        duotoneColor: string
        opacity: string
        opacityTip: string
        reset: string
        resetTip: string
        /** Accessible name of a hex field, given the colour it edits. */
        hexValue: (color: string) => string
        /** Accessible name of the button that copies a colour. */
        copyColor: (color: string) => string
    }
    origin: {
        extended: string
        extendedTip: string
        recentlyAdded: string
    }
    grid: {
        label: string
        emptyTitle: string
        emptyDescription: string
        emptyAction: string
    }
    detail: {
        region: string
        copyName: string
        copyNameButton: string
        nameCopied: string
        nameCopyFailed: string
        close: string
        useWith: string
        package: string
        tags: string
        /** Accessible name of the link that opens the icon's category. */
        categoryLink: (category: string) => string
        /** Accessible name of one style of the selected icon. */
        variant: (style: string) => string
        retry: string
        copyText: string
        getStarted: string
    }
    actions: {
        copySvg: string
        copyPng: string
        downloadSvg: string
        downloadPng: string
        share: string
        svgDownloaded: string
        svgDownloadFailed: string
        svgCopied: string
        svgCopyFailed: string
        pngDownloaded: string
        pngDownloadFailed: string
        pngCopied: string
        pngCopyFailed: string
        linkCopied: string
        linkCopyFailed: string
    }
}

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

const EN: IconsCopy = {
    heading: (icons, styles) => `Explore ${icons} Solar Icons Across ${styles} Styles`,
    categories: {
        label: 'Categories',
        navigation: 'Categories navigation',
    },
    search: {
        label: 'Search icons',
        placeholder: 'Search icons…',
        clear: 'Clear search',
        count: count => `${count} icons`,
        countLocale: 'en-US',
    },
    style: {
        group: 'Style',
    },
    view: {
        group: 'View mode',
        flat: 'Flat',
        grouped: 'Grouped',
        flatTip: 'One continuous grid',
        groupedTip: 'Grouped by category',
        showNames: 'Show icon names',
        hideNames: 'Hide icon names',
    },
    appearance: {
        button: 'Appearance',
        buttonTip: 'Size, stroke and colors',
        drawerTitle: 'Filters and appearance',
        drawerButton: 'Filters and appearance',
        size: 'Size',
        sizeTip: 'Icon size, also the density of the grid',
        stroke: 'Stroke',
        strokeTip: 'Stroke width (line styles)',
        primaryColor: 'Primary color',
        duotoneColor: 'Duotone color',
        opacity: 'Opacity',
        opacityTip: 'Opacity of the duotone shape',
        reset: 'Reset filters',
        resetTip: 'Reset search and appearance',
        hexValue: color => `${color} hex value`,
        copyColor: color => `Copy ${color.toLowerCase()}`,
    },
    origin: {
        extended: 'Extended',
        extendedTip: 'Only the icons added to the original set',
        recentlyAdded: 'Recently added',
    },
    grid: {
        label: 'Icons',
        emptyTitle: 'No icons found',
        emptyDescription:
            'Try another search or request an icon for your use case. No drawing is required.',
        emptyAction: 'Request an icon',
    },
    detail: {
        region: 'Icon details',
        copyName: 'Copy name',
        copyNameButton: 'Copy icon name',
        nameCopied: 'Name copied to clipboard',
        nameCopyFailed: 'Failed to copy the name',
        close: 'Close icon details',
        useWith: 'Use it with',
        package: 'Package',
        tags: 'Tags',
        categoryLink: category => `Show the ${category} category`,
        variant: style => `${style} variant`,
        retry: 'Retry',
        copyText: 'Copy Text',
        getStarted: 'Get started with',
    },
    actions: {
        copySvg: 'Copy SVG',
        copyPng: 'Copy PNG',
        downloadSvg: 'Get SVG',
        downloadPng: 'Get PNG',
        share: 'Share',
        svgDownloaded: 'SVG downloaded',
        svgDownloadFailed: 'Failed to download SVG',
        svgCopied: 'SVG copied to clipboard',
        svgCopyFailed: 'Failed to copy SVG',
        pngDownloaded: 'PNG downloaded',
        pngDownloadFailed: 'Failed to generate PNG',
        pngCopied: 'PNG copied to clipboard',
        pngCopyFailed: 'Failed to copy PNG',
        linkCopied: 'Link copied to clipboard',
        linkCopyFailed: 'Failed to copy link',
    },
}

const FR: IconsCopy = {
    heading: (icons, styles) => `Explorez ${icons} icônes Solar Icons dans ${styles} styles`,
    categories: {
        label: 'Catégories',
        navigation: 'Navigation par catégories',
    },
    search: {
        label: 'Rechercher une icône',
        placeholder: 'Rechercher une icône…',
        clear: 'Effacer la recherche',
        count: count => `${count} icônes`,
        countLocale: 'fr-FR',
    },
    style: {
        group: 'Style',
    },
    view: {
        group: 'Mode d’affichage',
        flat: 'À plat',
        grouped: 'Groupées',
        flatTip: 'Une grille continue',
        groupedTip: 'Groupées par catégorie',
        showNames: 'Afficher les noms des icônes',
        hideNames: 'Masquer les noms des icônes',
    },
    appearance: {
        button: 'Apparence',
        buttonTip: 'Taille, trait et couleurs',
        drawerTitle: 'Filtres et apparence',
        drawerButton: 'Filtres et apparence',
        size: 'Taille',
        sizeTip: 'Taille de l’icône, et densité de la grille',
        stroke: 'Trait',
        strokeTip: 'Épaisseur du trait (styles linéaires)',
        primaryColor: 'Couleur principale',
        duotoneColor: 'Couleur duotone',
        opacity: 'Opacité',
        opacityTip: 'Opacité de la forme duotone',
        reset: 'Réinitialiser les filtres',
        resetTip: 'Réinitialiser la recherche et l’apparence',
        hexValue: color => `Valeur hexadécimale de la ${color.toLowerCase()}`,
        copyColor: color => `Copier ${color.toLowerCase()}`,
    },
    origin: {
        extended: 'Étendues',
        extendedTip: 'Uniquement les icônes ajoutées au jeu d’origine',
        recentlyAdded: 'Ajoutée récemment',
    },
    grid: {
        label: 'Icônes',
        emptyTitle: 'Aucune icône trouvée',
        emptyDescription:
            'Essayez une autre recherche ou demandez une icône pour votre usage. Aucun dessin n’est nécessaire.',
        emptyAction: 'Demander une icône',
    },
    detail: {
        region: 'Détails de l’icône',
        copyName: 'Copier le nom',
        copyNameButton: 'Copier le nom de l’icône',
        nameCopied: 'Nom copié dans le presse-papiers',
        nameCopyFailed: 'Échec de la copie du nom',
        close: 'Fermer les détails de l’icône',
        useWith: 'Utiliser avec',
        package: 'Paquet',
        tags: 'Mots-clés',
        categoryLink: category => `Voir la catégorie ${category}`,
        variant: style => `Variante ${style}`,
        retry: 'Réessayer',
        copyText: 'Copier le texte',
        getStarted: 'Premiers pas avec',
    },
    actions: {
        copySvg: 'Copier le SVG',
        copyPng: 'Copier le PNG',
        downloadSvg: 'Obtenir le SVG',
        downloadPng: 'Obtenir le PNG',
        share: 'Partager',
        svgDownloaded: 'SVG téléchargé',
        svgDownloadFailed: 'Échec du téléchargement du SVG',
        svgCopied: 'SVG copié dans le presse-papiers',
        svgCopyFailed: 'Échec de la copie du SVG',
        pngDownloaded: 'PNG téléchargé',
        pngDownloadFailed: 'Échec de la génération du PNG',
        pngCopied: 'PNG copié dans le presse-papiers',
        pngCopyFailed: 'Échec de la copie du PNG',
        linkCopied: 'Lien copié dans le presse-papiers',
        linkCopyFailed: 'Échec de la copie du lien',
    },
}

export const iconsCopy: Record<Locale, IconsCopy> = {
    en: EN,
    fr: FR,
}

/** Label of a catalogue category, in the reader's language. */
export function categoryLabel(category: string, locale: Locale): string {
    if (locale === 'fr') return CATEGORY_LABELS_FR[category] ?? words(category)
    return words(category)
}

/** The slug as words: `arrows-action` reads `arrows action`. */
function words(category: string): string {
    return category.replace(/-/g, ' ')
}
