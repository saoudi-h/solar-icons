import { catalogStats } from '~generated/utils'

import type { HomeCopy } from './types'

const copy: HomeCopy = {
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
            framerPlugin: {
                title: 'Plugin Framer',
                description:
                    'Cherchez dans le catalogue et insérez des icônes sans quitter Framer.',
                action: 'Obtenir le plugin',
            },
            webflowPlugin: {
                title: 'Application Webflow',
                comingSoon: 'Bientôt disponible',
                unavailable: 'Pas encore disponible',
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
        pluginPreview: 'Le plugin Solar Icons : taper un mot affiche les icônes correspondantes',
        pluginSearch: 'Rechercher une icône',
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
        registryTooltip: label => `Voir sur ${label.replace(/ Package$/, '')}`,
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
        changeCategoryLabel: current => `Changer la catégorie d'icône, actuellement ${current}`,
        changeStyleLabel: current => `Changer le style d'icône, actuellement ${current}`,
    },
}

export default copy
