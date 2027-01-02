import { catalogStats } from '~generated/utils'

import type { HomeCopy } from './types'

const copy: HomeCopy = {
    hero: {
        title: {
            part1: 'Solar Icons dla',
            part2: 'Nowoczesnych Frameworków',
        },
        content: `${catalogStats.formattedIconCount} unikalnych ikon w sześciu stylach, spakowanych dla nowoczesnych frameworków webowych i mobilnych.`,
        exploreIcons: 'Przeglądaj ikony',
        getStarted: 'Pierwsze kroki',
    },
    features: {
        heading: {
            lead: 'Zbudowane dla',
            accent: 'Wszystkich',
        },
        intro: 'Kompletny zestaw ikon z sześcioma stylami wizualnymi, natywnymi pakietami per framework, typowanym autouzupełnianiem i dokumentacją gotową dla AI.',
        cards: {
            explorer: {
                title: 'Przeglądaj i szukaj',
                description:
                    'Filtruj ponad 1 200 ikon według kategorii, szukaj po słowach kluczowych, dostosowuj rozmiar i grubości oraz kopiuj fragmenty kodu dla React, Svelte, Vue itd.',
                action: 'Szukaj',
            },
            packages: {
                title: 'Natywne pakiety frameworków',
                description:
                    'Jeden pakiet na framework, zbudowany natywnie. Bez dodatkowych warstw.',
                action: 'Pakiety',
            },
            styles: {
                title: 'Sześć styli wizualnych',
                description: 'Każda ikona w sześciu stylach, od cienkich linii po pełne kształty.',
            },
            aiDocs: {
                title: 'Dokumentacja gotowa dla AI',
                description:
                    'Zawiera pliki kontekstu llms.txt i llms-full.txt dla agentów AI. Kopiuj dowolną stronę jako Markdown, aby załadować ją do Claude, ChatGPT lub Cursor.',
                action: 'Docs',
            },
            dx: {
                title: 'Typowane autouzupełnianie',
                description:
                    'Podpowiedzi autouzupełniania dla grubości ikon w VS Code lub Cursor. Z inline JSDoc i podglądami kodu z wyróżnianiem składni.',
            },
            figmaLibrary: {
                title: 'Biblioteka Figmy',
                description:
                    'Każda ikona, we wszystkich sześciu stylach, jako edytowalne komponenty.',
                action: 'Otwórz bibliotekę',
            },
            figmaPlugin: {
                title: 'Wtyczka Figmy',
                description: 'Przeszukuj katalog i wstawiaj ikony bez opuszczania Figmy.',
                action: 'Pobierz wtyczkę',
            },
            framerPlugin: {
                title: 'Wtyczka Framer',
                description: 'Przeszukuj katalog i wstawiaj ikony bez opuszczania Framer.',
                action: 'Pobierz wtyczkę',
            },
            webflowPlugin: {
                title: 'Aplikacja Webflow',
                comingSoon: 'Wkrótce',
                unavailable: 'Jeszcze niedostępne',
            },
        },
        explorerPreview: {
            lightAlt: 'Eksplorator Solar Icons w trybie jasnym',
            darkAlt: 'Eksplorator Solar Icons w trybie ciemnym',
        },
        stylesCarousel:
            'Każda ikona w swoich sześciu stylach, jeden po drugim. Poruszaj się strzałkami klawiatury.',
        figmaLibraryPreview: 'Plik Figmy pełen ikon Solar',
        figmaLibraryFile: '/ Biblioteka',
        pluginPreview: 'Wtyczka Solar Icons: wpisanie słowa pokazuje ikony',
        pluginSearch: 'Szukaj ikon',
        docsPreview: {
            copyMarkdown: 'Kopiuj Markdown',
            open: 'Otwórz',
            openInGithub: 'Otwórz w GitHub',
            viewAsMarkdown: 'Pokaż jako Markdown',
            openInScira: 'Otwórz w Scira AI',
            openInChatgpt: 'Otwórz w ChatGPT',
            openInClaude: 'Otwórz w Claude',
            openInCursor: 'Otwórz w Cursor',
        },
    },
    packages: {
        heading: {
            lead: 'Zintegruj',
            accent: 'Solar Icons.',
        },
        intro: 'Wybierz pakiet frameworka, samodzielny zasób lub narzędzie workflow.',
        documentation: 'Dokumentacja',
        github: 'Repozytorium GitHub',
        npm: 'Pakiet NPM',
        versions: title => `Wersje pakietu ${title}`,
        links: title => `Linki ${title}`,
        registryTooltip: label => label,
        status: {
            released: 'wydany',
            'in-progress': 'w toku',
            'coming-soon': 'już wkrótce',
            'not-started': 'nie rozpoczęto',
            abandoned: 'porzucony',
            deprecated: 'przestarzały',
            maintenance: 'utrzymanie',
            new: 'nowy',
        },
    },
    community: {
        heading: {
            lead: 'Zbudowane dla developerów.',
            accent: 'Pielęgnowane z troską.',
        },
        intro: 'Czyste pakiety, lepsze wyszukiwanie i narzędzia przyjazne developerom, które ułatwiają korzystanie z Solar Icons w projektach. Jeśli się przydaje, gwiazdka na GitHub pomaga projektowi rosnąć.',
        stats: {
            downloads: 'Tygodniowe pobrania npm',
            icons: 'Łącznie ikon',
            packages: 'Łącznie pakietów',
        },
        missingIcon: 'Brakuje ikony?',
        requestIt: 'Poproś',
    },
    aiTools: {
        heading: {
            lead: 'Daj swojemu agentowi',
            accent: 'właściwe ikony.',
        },
        intro: 'Zainstaluj pakiet dla wybranego frameworka i używaj MCP, Skill lub CLI, aby znajdować dokładne nazwy i importy.',
        action: 'Odkryj narzędzia AI',
        cards: {
            mcp: 'Bezpośredni dostęp do katalogu dla Cursor, Claude i agentów kodujących.',
            skill: 'Reguły importów świadome frameworka i dokładne dopasowania ikon.',
            cli: 'Natychmiastowe wyszukiwanie w terminalu i generowanie fragmentów kodu.',
        },
    },
    heroRotation: {
        strokeWidth: 'Grubość kreski',
        primary: 'Podstawowy',
        duotone: 'Duotone',
        changeCategoryLabel: current => `Zmień kategorię ikony, obecnie ${current}`,
        changeStyleLabel: current => `Zmień styl ikony, obecnie ${current}`,
    },
}

export default copy
