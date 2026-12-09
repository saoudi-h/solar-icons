import type { SiteCopy } from './types'

const copy: SiteCopy = {
    nav: {
        documentation: 'Dokumentacja',
        exploreIcons: 'Przeglądaj ikony',
        blog: 'Blog',
    },
    header: {
        navigationMenu: 'Menu nawigacji',
        primaryNavigation: 'Nawigacja główna',
        home: 'Strona główna Solar Icons',
        openNavigation: 'Otwórz nawigację',
        closeNavigation: 'Zamknij nawigację',
        toggleTheme: 'Przełącz motyw',
        search: 'Szukaj',
    },
    languageMenu: {
        label: 'Zmień język',
    },
    version: {
        body: 'Przeglądasz dokumentację v1. Solar Icons v2 jest już stabilne i wnosi zmienne CSS, wbudowane duotone oraz jeden pakiet na framework.',
        cta: 'Odkryj v2',
    },
    github: {
        label: stars => `Solar Icons na GitHub, gwiazdek: ${stars}`,
    },
    notFound: {
        body: 'Ta strona nie istnieje.',
        back: 'Wróć na stronę główną',
    },
    share: {
        share: 'Udostępnij',
        copied: 'Skopiowano link',
    },
    rate: {
        question: 'Czy ten przewodnik był pomocny?',
        good: 'Dobry',
        bad: 'Słaby',
        thanks: 'Dziękujemy za opinię!',
        viewOnGitHub: 'Zobacz na GitHub',
        again: 'Wyślij ponownie',
        placeholder: 'Zostaw swoją opinię…',
        submit: 'Wyślij',
    },
    footer: {
        bottomText: year =>
            `© ${year} Solar Icons. Kod na licencji MIT. Ikony: 480 Design (CC BY 4.0).`,
        labels: {
            Documentation: 'Dokumentacja',
            Community: 'Społeczność',
            Resources: 'Zasoby',
            'Other projects': 'Inne projekty',
            'Request an icon': 'Poproś o ikonę',
            Contribute: 'Współtwórz',
            Issues: 'Zgłoszenia',
            'Figma library': 'Biblioteka Figmy',
            'Figma plugin': 'Wtyczka Figmy',
            License: 'Licencja',
            Changelog: 'Informacje o wersjach',
        },
    },
    blog: {
        title: 'Blog',
        description: 'Artykuły o Solar Icons, projektowaniu interfejsów i tworzeniu oprogramowania.',
        filterArticles: 'Filtruj artykuły',
        all: 'Wszystkie',
        noArticles: 'Nie znaleziono artykułów.',
        viewAll: 'Zobacz wszystkie artykuły',
        backToBlog: 'Wróć do bloga',
        moreArticles: 'Więcej artykułów',
        readDocs: 'Czytaj dokumentację',
        keepReading: 'Czytaj dalej',
        readArticle: 'Czytaj artykuł',
        draft: 'Szkic widoczny w środowisku deweloperskim.',
        draftBadge: 'Szkic',
        latestArticles: 'Najnowsze artykuły',
        tags: {
            'Icon systems': 'Systemy ikon',
            'Design systems': 'Systemy projektowania',
            Licensing: 'Licencje',
        },
    },
}

export default copy
