import type { SiteCopy } from './types'

const copy: SiteCopy = {
    nav: {
        documentation: 'Documentazione',
        exploreIcons: 'Esplora le icone',
        blog: 'Blog',
    },
    header: {
        navigationMenu: 'Menu di navigazione',
        primaryNavigation: 'Navigazione principale',
        home: 'Home di Solar Icons',
        openNavigation: 'Apri il menu',
        closeNavigation: 'Chiudi il menu',
        toggleTheme: 'Cambia tema',
        search: 'Cerca',
    },
    languageMenu: {
        label: 'Cambia lingua',
    },
    version: {
        body: 'Stai consultando la documentazione della v1. Solar Icons v2 è stabile e porta variabili CSS, duotone integrato e un pacchetto per framework.',
        cta: 'Scopri la v2',
    },
    github: {
        label: stars => `Solar Icons su GitHub, ${stars} stelle`,
    },
    notFound: {
        body: 'Questa pagina non esiste.',
        back: 'Torna alla home',
    },
    share: {
        share: 'Condividi',
        copied: 'Link copiato',
    },
    rate: {
        question: 'Questa guida ti è stata utile?',
        good: 'Sì',
        bad: 'No',
        thanks: 'Grazie per il tuo feedback!',
        viewOnGitHub: 'Vedi su GitHub',
        again: 'Invia un altro feedback',
        placeholder: 'Lascia il tuo feedback…',
        submit: 'Invia',
    },
    footer: {
        bottomText: year =>
            `© ${year} Solar Icons. Codice sotto licenza MIT. Icone di 480 Design (CC BY 4.0).`,
        labels: {
            Documentation: 'Documentazione',
            Community: 'Community',
            Resources: 'Risorse',
            'Other projects': 'Altri progetti',
            'Request an icon': 'Richiedi un’icona',
            Contribute: 'Contribuisci',
            Issues: 'Problemi',
            'Figma library': 'Libreria Figma',
            'Figma plugin': 'Plugin Figma',
            License: 'Licenza',
            Changelog: 'Note di versione',
        },
    },
    blog: {
        title: 'Blog',
        description: 'Articoli su Solar Icons, design di interfacce e sviluppo.',
        filterArticles: 'Filtra gli articoli',
        all: 'Tutti',
        noArticles: 'Nessun articolo trovato.',
        viewAll: 'Vedi tutti gli articoli',
        backToBlog: 'Torna al blog',
        moreArticles: 'Altri articoli',
        readDocs: 'Leggi la documentazione',
        keepReading: 'Continua a leggere',
        readArticle: 'Leggi l’articolo',
        draft: 'Bozza visibile in sviluppo.',
        draftBadge: 'Bozza',
        latestArticles: 'Ultimi articoli',
        tags: {
            'Icon systems': 'Sistemi di icone',
            'Design systems': 'Sistemi di design',
            Licensing: 'Licenze',
        },
    },
}

export default copy
