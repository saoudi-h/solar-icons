import type { SiteCopy } from './types'

const copy: SiteCopy = {
    nav: {
        documentation: 'Documentatie',
        exploreIcons: 'Iconen verkennen',
        blog: 'Blog',
    },
    header: {
        navigationMenu: 'Navigatiemenu',
        primaryNavigation: 'Primaire navigatie',
        home: 'Solar Icons startpagina',
        openNavigation: 'Navigatie openen',
        closeNavigation: 'Navigatie sluiten',
        toggleTheme: 'Thema wisselen',
        search: 'Zoeken',
    },
    languageMenu: {
        label: 'Taal wisselen',
    },
    version: {
        body: 'Je bekijkt de documentatie van v1. Solar Icons v2 is nu stabiel en brengt CSS-variabelen, ingebouwde duotone en één pakket per framework.',
        cta: 'Ontdek v2',
    },
    github: {
        label: stars => `Solar Icons op GitHub, ${stars} sterren`,
    },
    notFound: {
        body: 'Deze pagina bestaat niet.',
        back: 'Terug naar de startpagina',
    },
    share: {
        share: 'Delen',
        copied: 'Link gekopieerd',
    },
    rate: {
        question: 'Hielp deze gids je?',
        good: 'Goed',
        bad: 'Slecht',
        thanks: 'Bedankt voor je feedback!',
        viewOnGitHub: 'Bekijk op GitHub',
        again: 'Opnieuw verzenden',
        placeholder: 'Laat je feedback achter…',
        submit: 'Verzenden',
    },
    footer: {
        bottomText: year =>
            `© ${year} Solar Icons. Code onder MIT-licentie. Iconen door 480 Design (CC BY 4.0).`,
        labels: {
            Documentation: 'Documentatie',
            Community: 'Community',
            Resources: 'Bronnen',
            'Other projects': 'Andere projecten',
            'Request an icon': 'Icoon aanvragen',
            Contribute: 'Bijdragen',
            Issues: 'Issues',
            'Figma library': 'Figma-bibliotheek',
            'Figma plugin': 'Figma-plugin',
            License: 'Licentie',
            Changelog: 'Releasenotes',
        },
    },
    blog: {
        title: 'Blog',
        description: 'Artikelen over Solar Icons, interfaceontwerp en ontwikkeling.',
        filterArticles: 'Artikelen filteren',
        all: 'Alle',
        noArticles: 'Geen artikelen gevonden.',
        viewAll: 'Alle artikelen bekijken',
        backToBlog: 'Terug naar blog',
        moreArticles: 'Meer artikelen',
        readDocs: 'Lees de documentatie',
        keepReading: 'Verder lezen',
        readArticle: 'Artikel lezen',
        draft: 'Concept zichtbaar in ontwikkeling.',
        draftBadge: 'Concept',
        latestArticles: 'Nieuwste artikelen',
        tags: {
            'Icon systems': 'Icoonsystemen',
            'Design systems': 'Designsystemen',
            Licensing: 'Licenties',
        },
    },
}

export default copy
