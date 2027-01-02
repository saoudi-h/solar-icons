import type { PackageStatus } from '../sections/packages'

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
            framerPlugin: { title: string; description: string; action: string }
            webflowPlugin: { title: string; comingSoon: string; unavailable: string }
        }
        explorerPreview: {
            lightAlt: string
            darkAlt: string
        }
        stylesCarousel: string
        figmaLibraryPreview: string
        /** Header of the Figma file preview, after the brand name. */
        figmaLibraryFile: string
        pluginPreview: string
        pluginSearch: string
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
        /** Tooltip of the registry link, from the label the package carries. */
        registryTooltip: (label: string) => string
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
        changeCategoryLabel: (current: string) => string
        changeStyleLabel: (current: string) => string
    }
}
