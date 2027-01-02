import { catalogStats } from '~generated/utils'

import type { HomeCopy } from './types'

const copy: HomeCopy = {
    hero: {
        title: {
            part1: 'Solar Icons per',
            part2: 'Framework Moderni',
        },
        content: `${catalogStats.formattedIconCount} icone uniche in sei stili, impacchettate per framework web e mobile moderni.`,
        exploreIcons: 'Esplora le icone',
        getStarted: 'Primi passi',
    },
    features: {
        heading: {
            lead: 'Fatto per',
            accent: 'Tutti',
        },
        intro: 'Un set completo di icone con sei stili visivi, pacchetti nativi per framework, tipi con autocompletamento e documentazione pronta per l’IA.',
        cards: {
            explorer: {
                title: 'Esplora e cerca',
                description:
                    'Filtra più di 1.200 icone per categoria, cerca per parole chiave, regola dimensioni e pesi e copia gli snippet di codice per React, Svelte, Vue, ecc.',
                action: 'Cerca',
            },
            packages: {
                title: 'Pacchetti per framework',
                description:
                    'Un pacchetto per framework, creato in modo nativo. Nessun livello intermedio.',
                action: 'Pacchetti',
            },
            styles: {
                title: 'Sei stili visivi',
                description: 'Ogni icona in sei stili, dalle linee sottili alle forme piene.',
            },
            aiDocs: {
                title: 'Documentazione pronta per l’IA',
                description:
                    'Include i file di contesto llms.txt e llms-full.txt per gli agenti IA. Copia qualsiasi pagina come Markdown per caricarla in Claude, ChatGPT o Cursor.',
                action: 'Docs',
            },
            dx: {
                title: 'Autocompletamento tipizzato',
                description:
                    'Suggerimenti di autocompletamento per i pesi delle icone in VS Code o Cursor. Con JSDoc inline e anteprime di codice con sintassi evidenziata.',
            },
            figmaLibrary: {
                title: 'Libreria Figma',
                description: 'Ogni icona, in tutti e sei gli stili, come componenti modificabili.',
                action: 'Apri la libreria',
            },
            figmaPlugin: {
                title: 'Plugin Figma',
                description: 'Cerca nel catalogo e inserisci icone senza lasciare Figma.',
                action: 'Ottieni il plugin',
            },
            framerPlugin: {
                title: 'Plugin Framer',
                description: 'Cerca nel catalogo e inserisci icone senza lasciare Framer.',
                action: 'Ottieni il plugin',
            },
            webflowPlugin: {
                title: 'App Webflow',
                comingSoon: 'Prossimamente',
                unavailable: 'Non ancora disponibile',
            },
        },
        explorerPreview: {
            lightAlt: 'Esplora icone Solar Icons in modalità chiara',
            darkAlt: 'Esplora icone Solar Icons in modalità scura',
        },
        stylesCarousel:
            'Ogni icona nei suoi sei stili, uno dopo l’altro. Usa i tasti freccia per scorrere.',
        figmaLibraryPreview: 'Un file Figma pieno di icone Solar',
        figmaLibraryFile: '/ Libreria',
        pluginPreview: 'Il plugin Solar Icons: digitando una parola compaiono le icone',
        pluginSearch: 'Cerca icone',
        docsPreview: {
            copyMarkdown: 'Copia Markdown',
            open: 'Apri',
            openInGithub: 'Apri in GitHub',
            viewAsMarkdown: 'Vedi come Markdown',
            openInScira: 'Apri in Scira AI',
            openInChatgpt: 'Apri in ChatGPT',
            openInClaude: 'Apri in Claude',
            openInCursor: 'Apri in Cursor',
        },
    },
    packages: {
        heading: {
            lead: 'Integra',
            accent: 'Solar Icons.',
        },
        intro: 'Scegli un pacchetto per framework, un asset autonomo o uno strumento di flusso di lavoro.',
        documentation: 'Documentazione',
        github: 'Repository GitHub',
        npm: 'Pacchetto NPM',
        versions: title => `Versioni del pacchetto ${title}`,
        links: title => `Link di ${title}`,
        registryTooltip: label => label,
        status: {
            released: 'pubblicato',
            'in-progress': 'in corso',
            'coming-soon': 'in arrivo',
            'not-started': 'non iniziato',
            abandoned: 'abbandonato',
            deprecated: 'deprecato',
            maintenance: 'manutenzione',
            new: 'nuovo',
        },
    },
    community: {
        heading: {
            lead: 'Fatto per gli sviluppatori.',
            accent: 'Curato con attenzione.',
        },
        intro: 'Pacchetti puliti, ricerca migliorata e strumenti pensati per gli sviluppatori che rendono Solar Icons più semplice da usare nei tuoi progetti. Se ti è utile, una stella su GitHub aiuta il progetto a crescere.',
        stats: {
            downloads: 'Download npm settimanali',
            icons: 'Icone totali',
            packages: 'Pacchetti totali',
        },
        missingIcon: 'Manca un’icona?',
        requestIt: 'Richiedila',
    },
    aiTools: {
        heading: {
            lead: 'Dai al tuo agente',
            accent: 'le icone giuste.',
        },
        intro: 'Installa il pacchetto per il tuo framework e usa MCP, Skill o CLI per trovare nomi e import esatti.',
        action: 'Esplora gli strumenti IA',
        cards: {
            mcp: 'Accesso diretto al catalogo per Cursor, Claude e agenti di codifica.',
            skill: 'Regole di import consapevoli del framework e corrispondenze precise delle icone.',
            cli: 'Ricerca istantanea da terminale e generazione di snippet di codice.',
        },
    },
    heroRotation: {
        strokeWidth: 'Spessore del tratto',
        primary: 'Primario',
        duotone: 'Duotone',
        changeCategoryLabel: current => `Cambia la categoria dell'icona, attualmente ${current}`,
        changeStyleLabel: current => `Cambia lo stile dell'icona, attualmente ${current}`,
    },
}

export default copy
