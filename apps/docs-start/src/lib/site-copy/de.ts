import type { SiteCopy } from './types'

const copy: SiteCopy = {
    nav: {
        documentation: 'Dokumentation',
        exploreIcons: 'Symbole entdecken',
        blog: 'Blog',
    },
    header: {
        navigationMenu: 'Navigationsmenü',
        primaryNavigation: 'Hauptnavigation',
        home: 'Solar Icons Startseite',
        openNavigation: 'Navigation öffnen',
        closeNavigation: 'Navigation schließen',
        toggleTheme: 'Design wechseln',
        search: 'Suchen',
    },
    languageMenu: {
        label: 'Sprache wechseln',
    },
    version: {
        body: 'Hier wird die v1-Dokumentation angezeigt. Solar Icons v2 ist stabil und bringt CSS-Variablen, integriertes Duotone und ein Paket pro Framework.',
        cta: 'v2 entdecken',
    },
    github: {
        label: stars => `Solar Icons auf GitHub, ${stars} Sterne`,
    },
    notFound: {
        body: 'Diese Seite existiert nicht.',
        back: 'Zurück zur Startseite',
    },
    share: {
        share: 'Teilen',
        copied: 'Link kopiert',
    },
    rate: {
        question: 'Hat diese Anleitung geholfen?',
        good: 'Gut',
        bad: 'Schlecht',
        thanks: 'Vielen Dank für das Feedback!',
        viewOnGitHub: 'Auf GitHub ansehen',
        again: 'Erneut bewerten',
        placeholder: 'Feedback hinterlassen…',
        submit: 'Absenden',
    },
    footer: {
        bottomText: year =>
            `© ${year} Solar Icons. Code unter MIT-Lizenz. Symbole von 480 Design (CC BY 4.0).`,
        labels: {
            Documentation: 'Dokumentation',
            Community: 'Community',
            Resources: 'Ressourcen',
            'Other projects': 'Andere Projekte',
            'Request an icon': 'Symbol anfordern',
            Contribute: 'Beitragen',
            Issues: 'Issues',
            'Figma library': 'Figma-Bibliothek',
            'Figma plugin': 'Figma-Plugin',
            License: 'Lizenz',
            Changelog: 'Versionshinweise',
        },
    },
    blog: {
        title: 'Blog',
        description: 'Artikel zu Solar Icons, Interface-Design und Entwicklung.',
        filterArticles: 'Artikel filtern',
        all: 'Alle',
        noArticles: 'Keine Artikel gefunden.',
        viewAll: 'Alle Artikel anzeigen',
        backToBlog: 'Zurück zum Blog',
        moreArticles: 'Weitere Artikel',
        readDocs: 'Dokumentation lesen',
        keepReading: 'Weiterlesen',
        readArticle: 'Artikel lesen',
        draft: 'Entwurf in der Entwicklung sichtbar.',
        draftBadge: 'Entwurf',
        latestArticles: 'Neueste Artikel',
        tags: {
            'Icon systems': 'Symbol-Systeme',
            'Design systems': 'Design-Systeme',
            Licensing: 'Lizenzierung',
        },
    },
}

export default copy
