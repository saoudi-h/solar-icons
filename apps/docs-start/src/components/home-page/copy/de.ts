import { catalogStats } from '~generated/utils'

import type { HomeCopy } from './types'

const copy: HomeCopy = {
    hero: {
        title: {
            part1: 'Solar Icons für',
            part2: 'Moderne Frameworks',
        },
        content: `${catalogStats.formattedIconCount} einzigartige Symbole in sechs Stilen, verpackt für moderne Web- und Mobile-Frameworks.`,
        exploreIcons: 'Symbole entdecken',
        getStarted: 'Erste Schritte',
    },
    features: {
        heading: {
            lead: 'Gebaut für',
            accent: 'Alle',
        },
        intro: 'Ein vollständiges Symbolset mit sechs visuellen Stilen, nativen Paketen pro Framework, typisierter Autovervollständigung und KI-bereiter Dokumentation.',
        cards: {
            explorer: {
                title: 'Entdecken und suchen',
                description:
                    'Über 1.200 Symbole nach Kategorie filtern, nach Stichworten suchen, Größe und Gewichte anpassen und Code-Snippets für React, Svelte, Vue usw. kopieren.',
                action: 'Suchen',
            },
            packages: {
                title: 'Native Framework-Pakete',
                description: 'Ein Paket pro Framework, nativ erstellt. Keine zusätzliche Ebene.',
                action: 'Pakete',
            },
            styles: {
                title: 'Sechs visuelle Stile',
                description: 'Jedes Symbol in sechs Stilen, von feinen Linien bis zu Vollformen.',
            },
            aiDocs: {
                title: 'KI-bereite Dokumentation',
                description:
                    'Enthält die Kontextdateien llms.txt und llms-full.txt für KI-Agenten. Jede Seite als Markdown kopieren und in Claude, ChatGPT oder Cursor laden.',
                action: 'Docs',
            },
            dx: {
                title: 'Typisierte Autovervollständigung',
                description:
                    'Autovervollständigungs-Vorschläge für Symbolgewichte in VS Code oder Cursor. Mit Inline-JSDoc und Code-Vorschauen mit Syntaxhervorhebung.',
            },
            figmaLibrary: {
                title: 'Figma-Bibliothek',
                description: 'Jedes Symbol, in allen sechs Stilen, als bearbeitbare Komponenten.',
                action: 'Bibliothek öffnen',
            },
            figmaPlugin: {
                title: 'Figma-Plugin',
                description: 'Im Katalog suchen und Symbole einfügen, ohne Figma zu verlassen.',
                action: 'Plugin holen',
            },
            framerPlugin: {
                title: 'Framer-Plugin',
                description: 'Im Katalog suchen und Symbole einfügen, ohne Framer zu verlassen.',
                action: 'Plugin holen',
            },
            webflowPlugin: {
                title: 'Webflow-App',
                comingSoon: 'Demnächst verfügbar',
                unavailable: 'Noch nicht verfügbar',
            },
        },
        explorerPreview: {
            lightAlt: 'Solar Icons Explorer im hellen Modus',
            darkAlt: 'Solar Icons Explorer im dunklen Modus',
        },
        stylesCarousel:
            'Jedes Symbol in seinen sechs Stilen, eins nach dem anderen. Mit den Pfeiltasten wechseln.',
        figmaLibraryPreview: 'Eine Figma-Datei voller Solar-Symbole',
        figmaLibraryFile: '/ Bibliothek',
        pluginPreview: 'Das Solar-Icons-Plugin: Beim Tippen eines Wortes erscheinen die Symbole',
        pluginSearch: 'Symbole suchen',
        docsPreview: {
            copyMarkdown: 'Markdown kopieren',
            open: 'Öffnen',
            openInGithub: 'In GitHub öffnen',
            viewAsMarkdown: 'Als Markdown anzeigen',
            openInScira: 'In Scira AI öffnen',
            openInChatgpt: 'In ChatGPT öffnen',
            openInClaude: 'In Claude öffnen',
            openInCursor: 'In Cursor öffnen',
        },
    },
    packages: {
        heading: {
            lead: 'Integrieren',
            accent: 'Solar Icons.',
        },
        intro: 'Ein Framework-Paket, ein eigenständiges Asset oder ein Workflow-Tool auswählen.',
        documentation: 'Dokumentation',
        github: 'GitHub-Repository',
        npm: 'NPM-Paket',
        versions: title => `Versionen des Pakets ${title}`,
        links: title => `${title}-Links`,
        registryTooltip: label => label,
        status: {
            released: 'veröffentlicht',
            'in-progress': 'in Arbeit',
            'coming-soon': 'demnächst verfügbar',
            'not-started': 'nicht gestartet',
            abandoned: 'aufgegeben',
            deprecated: 'veraltet',
            maintenance: 'Wartung',
            new: 'neu',
        },
    },
    community: {
        heading: {
            lead: 'Gebaut für Entwickler.',
            accent: 'Sorgfältig gepflegt.',
        },
        intro: 'Saubere Pakete, verbesserte Suche und entwicklerfreundliche Tools, die Solar Icons in Projekten einfacher nutzbar machen. Wenn es hilfreich ist: Ein Stern auf GitHub hilft dem Projekt zu wachsen.',
        stats: {
            downloads: 'Wöchentliche npm-Downloads',
            icons: 'Symbole gesamt',
            packages: 'Pakete gesamt',
        },
        missingIcon: 'Ein Symbol fehlt?',
        requestIt: 'Anfordern',
    },
    aiTools: {
        heading: {
            lead: 'Dem Agenten die',
            accent: 'richtigen Symbole geben.',
        },
        intro: 'Das Paket für das gewählte Framework installieren und MCP, Skill oder CLI nutzen, um exakte Namen und Importe zu finden.',
        action: 'KI-Tools entdecken',
        cards: {
            mcp: 'Direkter Katalogzugriff für Cursor, Claude und Coding-Agenten.',
            skill: 'Framework-bewusste Importregeln und genaue Symboltreffer.',
            cli: 'Sofortige Terminalsuche und Generierung von Code-Snippets.',
        },
    },
    heroRotation: {
        strokeWidth: 'Strichstärke',
        primary: 'Primär',
        duotone: 'Duotone',
        changeCategoryLabel: current => `Iconkategorie ändern, aktuell ${current}`,
        changeStyleLabel: current => `Iconstil ändern, aktuell ${current}`,
    },
}

export default copy
