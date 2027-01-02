import { catalogStats } from '~generated/utils'

import type { HomeCopy } from './types'

const copy: HomeCopy = {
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
            framerPlugin: {
                title: 'Framer Plugin',
                description: 'Search the catalogue and insert icons without leaving Framer.',
                action: 'Get plugin',
            },
            webflowPlugin: {
                title: 'Webflow App',
                comingSoon: 'Coming soon',
                unavailable: 'Not available yet',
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
        pluginPreview: 'The Solar Icons plugin: typing a word shows the matching icons',
        pluginSearch: 'Search icons',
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
        registryTooltip: label => label,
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
        changeCategoryLabel: current => `Change icon category, currently ${current}`,
        changeStyleLabel: current => `Change icon style, currently ${current}`,
    },
}

export default copy
