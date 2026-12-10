import type { SiteCopy } from './types'

const copy: SiteCopy = {
    nav: {
        documentation: 'Documentation',
        exploreIcons: 'Explorer les icônes',
        blog: 'Blog',
    },
    header: {
        navigationMenu: 'Menu de navigation',
        primaryNavigation: 'Navigation principale',
        home: 'Accueil de Solar Icons',
        openNavigation: 'Ouvrir le menu',
        closeNavigation: 'Fermer le menu',
        toggleTheme: 'Changer de thème',
        search: 'Rechercher',
    },
    languageMenu: {
        label: 'Changer de langue',
    },
    version: {
        body: 'Vous consultez la documentation de la v1. Solar Icons v2 est stable et apporte les variables CSS, la gestion native du bicolore et un package par framework.',
        cta: 'Découvrir la v2',
    },
    github: {
        label: stars => `Solar Icons sur GitHub, ${stars} étoiles`,
    },
    notFound: {
        body: 'Cette page est introuvable.',
        back: 'Retour à l’accueil',
    },
    share: {
        share: 'Partager',
        copied: 'Lien copié',
    },
    rate: {
        question: 'Ce guide vous a-t-il aidé ?',
        good: 'Oui',
        bad: 'Non',
        thanks: 'Merci pour votre retour !',
        viewOnGitHub: 'Voir sur GitHub',
        again: 'Envoyer un autre avis',
        placeholder: 'Laissez votre avis…',
        submit: 'Envoyer',
    },
    footer: {
        bottomText: year =>
            `© ${year} Solar Icons. Code sous licence MIT. Icônes de 480 Design (CC BY 4.0).`,
        labels: {
            Documentation: 'Documentation',
            Community: 'Communauté',
            Resources: 'Ressources',
            'Other projects': 'Autres projets',
            'Request an icon': 'Demander une icône',
            Contribute: 'Contribuer',
            Issues: 'Tickets',
            'Figma library': 'Bibliothèque Figma',
            'Figma plugin': 'Plugin Figma',
            License: 'Licence',
            Changelog: 'Notes de version',
        },
    },
    blog: {
        title: 'Blog',
        description: 'Des articles sur Solar Icons, le design d’interface et le développement.',
        filterArticles: 'Filtrer les articles',
        all: 'Tous',
        noArticles: 'Aucun article trouvé.',
        viewAll: 'Voir tous les articles',
        backToBlog: 'Retour au blog',
        moreArticles: 'Plus d’articles',
        readDocs: 'Lire la documentation',
        keepReading: 'À lire aussi',
        readArticle: 'Lire l’article',
        draft: 'Brouillon visible en développement.',
        draftBadge: 'Brouillon',
        latestArticles: 'Derniers articles',
        tags: {
            'Icon systems': 'Systèmes d’icônes',
            'Design systems': 'Systèmes de design',
            Licensing: 'Licences',
        },
    },
}

export default copy
