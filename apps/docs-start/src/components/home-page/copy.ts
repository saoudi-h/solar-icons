import { catalogStats } from '~generated/utils'

import type { Locale } from '~/lib/i18n'

import type { PackageStatus } from './sections/packages'

/**
 * Reader-facing text of the home page.
 *
 * Brand marks, framework names, package names and URLs are the same in every
 * locale, so they stay in `~/config`, `~/lib/packages` and the sections
 * themselves. Only the words a reader reads are here.
 */
export interface HomeCopy {
    hero: {
        title: {
            part1: string
            part2: string
        }
        content: string
        exploreIcons: string
        getStarted: string
    }
    features: {
        heading: {
            lead: string
            accent: string
        }
        intro: string
        cards: {
            explorer: { title: string; description: string; action: string }
            packages: { title: string; description: string; action: string }
            styles: { title: string; description: string }
            aiDocs: { title: string; description: string; action: string }
            dx: { title: string; description: string }
            figmaLibrary: { title: string; description: string; action: string }
            figmaPlugin: { title: string; description: string; action: string }
        }
        explorerPreview: {
            lightAlt: string
            darkAlt: string
        }
        stylesCarousel: string
        figmaLibraryPreview: string
        /** Header of the Figma file preview, after the brand name. */
        figmaLibraryFile: string
        figmaPluginPreview: string
        figmaPluginSearch: string
        docsPreview: {
            copyMarkdown: string
            open: string
            openInGithub: string
            viewAsMarkdown: string
            openInScira: string
            openInChatgpt: string
            openInClaude: string
            openInCursor: string
        }
    }
    packages: {
        heading: {
            lead: string
            accent: string
        }
        intro: string
        documentation: string
        github: string
        npm: string
        /** Accessible name of the version switcher of one package card. */
        versions: (title: string) => string
        /** Accessible name of the link group of one package card. */
        links: (title: string) => string
        status: Record<PackageStatus, string>
    }
    community: {
        heading: {
            lead: string
            accent: string
        }
        intro: string
        stats: {
            downloads: string
            icons: string
            packages: string
        }
        missingIcon: string
        requestIt: string
    }
    aiTools: {
        heading: {
            lead: string
            accent: string
        }
        intro: string
        action: string
        cards: {
            mcp: string
            skill: string
            cli: string
        }
    }
    heroRotation: {
        strokeWidth: string
        primary: string
        duotone: string
    }
}

const EN: HomeCopy = {
    hero: {
        title: {
            part1: 'Solar Icons for',
            part2: 'Modern Frameworks',
        },
        content: `${catalogStats.formattedIconCount} unique icons in six styles, packaged for modern web and mobile frameworks.`,
        exploreIcons: 'Explore Icons',
        getStarted: 'Get Started',
    },
    features: {
        heading: {
            lead: 'Built for',
            accent: 'All',
        },
        intro: 'A complete icon set with six visual styles, native frontend framework packages, autocomplete typings, and AI-ready documentation.',
        cards: {
            explorer: {
                title: 'Explore and Search',
                description:
                    'Filter 1,200+ icons by category, search by keywords, adjust size, weights, and copy code snippets for React, Svelte, Vue, etc.',
                action: 'Search',
            },
            packages: {
                title: 'Native Framework Packages',
                description: 'One package per framework, built natively. No wrapper layer.',
                action: 'Packages',
            },
            styles: {
                title: 'Six Visual Styles',
                description: 'Every icon comes in six styles, from light lines to solid shapes.',
            },
            aiDocs: {
                title: 'AI-Ready Documentation',
                description:
                    'Includes llms.txt and llms-full.txt context files for AI agents. Copy any page as Markdown to load documentation into Claude, ChatGPT, or Cursor.',
                action: 'Docs',
            },
            dx: {
                title: 'Type-Safe Autocomplete',
                description:
                    'Get autocomplete suggestions for icon weights and parameters in VS Code or Cursor. Features inline JSDoc typings and syntax-highlighted previews.',
            },
            figmaLibrary: {
                title: 'Figma Library',
                description: 'Every icon, in all six styles, as editable components.',
                action: 'Open library',
            },
            figmaPlugin: {
                title: 'Figma Plugin',
                description: 'Search the catalogue and insert icons without leaving Figma.',
                action: 'Get plugin',
            },
        },
        explorerPreview: {
            lightAlt: 'Solar Icons Explorer Light Mode',
            darkAlt: 'Solar Icons Explorer Dark Mode',
        },
        stylesCarousel:
            'Every icon in its six styles, one after the other. Use the arrow keys to move.',
        figmaLibraryPreview: 'A Figma file filled with Solar icons',
        figmaLibraryFile: '/ Library',
        figmaPluginPreview: 'The Solar Icons plugin: typing a word shows the matching icons',
        figmaPluginSearch: 'Search icons',
        docsPreview: {
            copyMarkdown: 'Copy Markdown',
            open: 'Open',
            openInGithub: 'Open in GitHub',
            viewAsMarkdown: 'View as Markdown',
            openInScira: 'Open in Scira AI',
            openInChatgpt: 'Open in ChatGPT',
            openInClaude: 'Open in Claude',
            openInCursor: 'Open in Cursor',
        },
    },
    packages: {
        heading: {
            lead: 'Integrate',
            accent: 'Solar Icons.',
        },
        intro: 'Choose a framework package, standalone asset, or workflow tool.',
        documentation: 'Documentation',
        github: 'GitHub Repository',
        npm: 'NPM Package',
        versions: title => `${title} package versions`,
        links: title => `${title} links`,
        status: {
            released: 'released',
            'in-progress': 'in-progress',
            'coming-soon': 'coming-soon',
            'not-started': 'not-started',
            abandoned: 'abandoned',
            deprecated: 'deprecated',
            maintenance: 'maintenance',
            new: 'new',
        },
    },
    community: {
        heading: {
            lead: 'Built for developers.',
            accent: 'Maintained with care.',
        },
        intro: 'Clean packages, improved search, and developer-friendly tools to make Solar Icons easier to use in your projects. If you find it useful, a GitHub star helps the project grow.',
        stats: {
            downloads: 'Weekly npm downloads',
            icons: 'Total Icons',
            packages: 'Total Packages',
        },
        missingIcon: 'Missing an icon?',
        requestIt: 'Request it',
    },
    aiTools: {
        heading: {
            lead: 'Give your agent',
            accent: 'the right icons.',
        },
        intro: 'Install the package for your framework, then use MCP, Skill, or CLI to find exact names and imports.',
        action: 'Explore AI tools',
        cards: {
            mcp: 'Direct catalog access for Cursor, Claude, and coding agents.',
            skill: 'Framework-aware import rules and accurate icon matching.',
            cli: 'Instant terminal search and framework snippet generation.',
        },
    },
    heroRotation: {
        strokeWidth: 'Stroke width',
        primary: 'Primary',
        duotone: 'Duotone',
    },
}

const FR: HomeCopy = {
    hero: {
        title: {
            part1: 'Solar Icons pour',
            part2: 'les frameworks modernes',
        },
        content: `${catalogStats.iconCount.toLocaleString('fr-FR')} icônes différentes en six styles, prêtes pour vos frameworks web et mobiles modernes.`,
        exploreIcons: 'Explorer les icônes',
        getStarted: 'Commencer',
    },
    features: {
        heading: {
            lead: 'Pensé pour',
            accent: 'tous',
        },
        intro: 'Un jeu d’icônes complet avec six styles visuels, des paquets natifs par framework, des typages avec autocomplétion et une documentation prête pour l’IA.',
        cards: {
            explorer: {
                title: 'Explorer et rechercher',
                description:
                    'Filtrez plus de 1 200 icônes par catégorie, cherchez par mot-clé, ajustez la taille et les styles, puis copiez les extraits de code pour React, Svelte, Vue, etc.',
                action: 'Rechercher',
            },
            packages: {
                title: 'Paquets natifs par framework',
                description:
                    'Un paquet par framework, écrit nativement. Aucune couche intermédiaire.',
                action: 'Paquets',
            },
            styles: {
                title: 'Six styles visuels',
                description: 'Chaque icône existe en six styles, du trait fin aux formes pleines.',
            },
            aiDocs: {
                title: 'Documentation prête pour l’IA',
                description:
                    'Inclut les fichiers de contexte llms.txt et llms-full.txt pour les agents IA. Copiez n’importe quelle page en Markdown pour la charger dans Claude, ChatGPT ou Cursor.',
                action: 'Docs',
            },
            dx: {
                title: 'Autocomplétion typée',
                description:
                    'Suggestions d’autocomplétion pour les styles et les paramètres des icônes dans VS Code ou Cursor. Typages JSDoc intégrés et aperçus colorés.',
            },
            figmaLibrary: {
                title: 'Bibliothèque Figma',
                description: 'Chaque icône, dans les six styles, en composants modifiables.',
                action: 'Ouvrir la bibliothèque',
            },
            figmaPlugin: {
                title: 'Plugin Figma',
                description: 'Cherchez dans le catalogue et insérez des icônes sans quitter Figma.',
                action: 'Obtenir le plugin',
            },
        },
        explorerPreview: {
            lightAlt: 'L’explorateur Solar Icons en thème clair',
            darkAlt: 'L’explorateur Solar Icons en thème sombre',
        },
        stylesCarousel:
            'Chaque icône dans ses six styles, l’une après l’autre. Utilisez les flèches pour avancer.',
        figmaLibraryPreview: 'Un fichier Figma rempli d’icônes Solar',
        figmaLibraryFile: '/ Bibliothèque',
        figmaPluginPreview:
            'Le plugin Solar Icons : taper un mot affiche les icônes correspondantes',
        figmaPluginSearch: 'Rechercher une icône',
        docsPreview: {
            copyMarkdown: 'Copier le Markdown',
            open: 'Ouvrir',
            openInGithub: 'Ouvrir dans GitHub',
            viewAsMarkdown: 'Voir en Markdown',
            openInScira: 'Ouvrir dans Scira AI',
            openInChatgpt: 'Ouvrir dans ChatGPT',
            openInClaude: 'Ouvrir dans Claude',
            openInCursor: 'Ouvrir dans Cursor',
        },
    },
    packages: {
        heading: {
            lead: 'Intégrer',
            accent: 'Solar Icons.',
        },
        intro: 'Choisissez un paquet pour votre framework, un jeu d’icônes prêt à l’emploi ou un outil de travail.',
        documentation: 'Documentation',
        github: 'Dépôt GitHub',
        npm: 'Paquet npm',
        versions: title => `Versions du paquet ${title}`,
        links: title => `Liens de ${title}`,
        status: {
            released: 'publié',
            'in-progress': 'en cours',
            'coming-soon': 'bientôt',
            'not-started': 'pas commencé',
            abandoned: 'abandonné',
            deprecated: 'déprécié',
            maintenance: 'maintenance',
            new: 'nouveau',
        },
    },
    community: {
        heading: {
            lead: 'Pensé pour les développeurs.',
            accent: 'Entretenu avec soin.',
        },
        intro: 'Des paquets propres, une meilleure recherche et des outils pensés pour les développeurs, afin de rendre Solar Icons plus simple à utiliser dans vos projets. Si le projet vous est utile, une étoile GitHub l’aide à grandir.',
        stats: {
            downloads: 'Téléchargements npm par semaine',
            icons: 'Icônes au total',
            packages: 'Paquets au total',
        },
        missingIcon: 'Une icône vous manque ?',
        requestIt: 'Demandez-la',
    },
    aiTools: {
        heading: {
            lead: 'Donnez à votre agent',
            accent: 'les bonnes icônes.',
        },
        intro: 'Installez le paquet de votre framework, puis utilisez MCP, le Skill ou la CLI pour trouver les noms et les imports exacts.',
        action: 'Explorer les outils IA',
        cards: {
            mcp: 'Accès direct au catalogue pour Cursor, Claude et les agents de code.',
            skill: 'Des règles d’import par framework et des correspondances d’icônes justes.',
            cli: 'Recherche instantanée dans le terminal et génération d’extraits par framework.',
        },
    },
    heroRotation: {
        strokeWidth: 'Épaisseur du trait',
        primary: 'Principale',
        duotone: 'Duotone',
    },
}

export const homeCopy: Record<Locale, HomeCopy> = {
    en: EN,
    fr: FR,
}
