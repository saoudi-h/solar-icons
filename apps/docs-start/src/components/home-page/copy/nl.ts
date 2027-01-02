import { catalogStats } from '~generated/utils'

import type { HomeCopy } from './types'

const copy: HomeCopy = {
    hero: {
        title: {
            part1: 'Solar Icons voor',
            part2: 'Moderne Frameworks',
        },
        content: `${catalogStats.formattedIconCount} unieke iconen in zes stijlen, verpakt voor moderne web- en mobiele frameworks.`,
        exploreIcons: 'Iconen verkennen',
        getStarted: 'Aan de slag',
    },
    features: {
        heading: {
            lead: 'Gebouwd voor',
            accent: 'Iedereen',
        },
        intro: 'Eencomplete iconenset met zes visuele stijlen, native pakketten per framework, typen met autocomplete en documentatie klaar voor AI.',
        cards: {
            explorer: {
                title: 'Verkennen en zoeken',
                description:
                    'Filter meer dan 1.200 iconen op categorie, zoek op trefwoorden, pas grootte en gewichten aan en kopieer codefragmenten voor React, Svelte, Vue, enz.',
                action: 'Zoeken',
            },
            packages: {
                title: 'Native frameworkpakketten',
                description: 'Eén pakket per framework, native gebouwd. Geen extra lagen.',
                action: 'Pakketten',
            },
            styles: {
                title: 'Zes visuele stijlen',
                description: 'Elk icoon in zes stijlen, van fijne lijnen tot volle vormen.',
            },
            aiDocs: {
                title: 'Documentatie klaar voor AI',
                description:
                    'Bevat de contextbestanden llms.txt en llms-full.txt voor AI-agenten. Kopieer elke pagina als Markdown om te laden in Claude, ChatGPT of Cursor.',
                action: 'Docs',
            },
            dx: {
                title: 'Autocomplete met typen',
                description:
                    'Autocomplete-suggesties voor icoongewichten in VS Code of Cursor. Met inline JSDoc en codevoorbeelden met syntaxhighlighting.',
            },
            figmaLibrary: {
                title: 'Figma-bibliotheek',
                description: 'Elk icoon, in alle zes stijlen, als bewerkbare componenten.',
                action: 'Bibliotheek openen',
            },
            figmaPlugin: {
                title: 'Figma-plugin',
                description: 'Zoek in de catalogus en voeg iconen in zonder Figma te verlaten.',
                action: 'Plugin ophalen',
            },
            framerPlugin: {
                title: 'Framer-plugin',
                description: 'Zoek in de catalogus en voeg iconen in zonder Framer te verlaten.',
                action: 'Plugin ophalen',
            },
            webflowPlugin: {
                title: 'Webflow-app',
                comingSoon: 'Binnenkort beschikbaar',
                unavailable: 'Nog niet beschikbaar',
            },
        },
        explorerPreview: {
            lightAlt: 'Solar Icons Verkenner in lichte modus',
            darkAlt: 'Solar Icons Verkenner in donkere modus',
        },
        stylesCarousel:
            'Elk icoon in zes stijlen, achter elkaar. Gebruik de pijltjestoetsen om te bladeren.',
        figmaLibraryPreview: 'Een Figma-bestand vol Solar-iconen',
        figmaLibraryFile: '/ Bibliotheek',
        pluginPreview: 'De Solar Icons-plugin: typ een woord en de iconen verschijnen',
        pluginSearch: 'Iconen zoeken',
        docsPreview: {
            copyMarkdown: 'Markdown kopiëren',
            open: 'Openen',
            openInGithub: 'Openen in GitHub',
            viewAsMarkdown: 'Bekijken als Markdown',
            openInScira: 'Openen in Scira AI',
            openInChatgpt: 'Openen in ChatGPT',
            openInClaude: 'Openen in Claude',
            openInCursor: 'Openen in Cursor',
        },
    },
    packages: {
        heading: {
            lead: 'Integreer',
            accent: 'Solar Icons.',
        },
        intro: 'Kies een frameworkpakket, een zelfstandige asset of een workflowtool.',
        documentation: 'Documentatie',
        github: 'GitHub-repository',
        npm: 'NPM-pakket',
        versions: title => `Versies van pakket ${title}`,
        links: title => `${title}-koppelingen`,
        registryTooltip: label => label,
        status: {
            released: 'uitgebracht',
            'in-progress': 'in ontwikkeling',
            'coming-soon': 'binnenkort beschikbaar',
            'not-started': 'nog niet gestart',
            abandoned: 'verlaten',
            deprecated: 'verouderd',
            maintenance: 'onderhoud',
            new: 'nieuw',
        },
    },
    community: {
        heading: {
            lead: 'Gebouwd voor ontwikkelaars.',
            accent: 'Met zorg onderhouden.',
        },
        intro: 'Schone pakketten, betere zoekfunctie en ontwikkelaarsvriendelijke tools die Solar Icons makkelijker maken om in projecten te gebruiken. Als het nuttig is, helpt een ster op GitHub het project groeien.',
        stats: {
            downloads: 'Wekelijkse npm-downloads',
            icons: 'Iconen totaal',
            packages: 'Pakketten totaal',
        },
        missingIcon: 'Mis je een icoon?',
        requestIt: 'Vraag aan',
    },
    aiTools: {
        heading: {
            lead: 'Geef je agent',
            accent: 'de juiste iconen.',
        },
        intro: 'Installeer het pakket voor je framework en gebruik MCP, Skill of CLI om exacte namen en imports te vinden.',
        action: 'AI-tools verkennen',
        cards: {
            mcp: 'Directe catalogustoegang voor Cursor, Claude en coding-agenten.',
            skill: 'Framework-bewuste importregels en accurate icoonmatches.',
            cli: 'Direct zoeken in de terminal en codefragmenten genereren.',
        },
    },
    heroRotation: {
        strokeWidth: 'Lijndikte',
        primary: 'Primair',
        duotone: 'Duotone',
        changeCategoryLabel: current => `Icooncategorie wijzigen, momenteel ${current}`,
        changeStyleLabel: current => `Icoonstijl wijzigen, momenteel ${current}`,
    },
}

export default copy
