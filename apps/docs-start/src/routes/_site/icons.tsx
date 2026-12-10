import { createFileRoute } from '@tanstack/react-router'
import { catalogStats, categories } from '~generated/utils'

import { preloadIconsCopy } from '~/components/icons-page/copy'
import { IconsContent } from '~/components/icons-page/IconsContent'
import { localeAlternates, localeFromPath } from '~/lib/i18n'
import { seo } from '~/utils/seo'

const styles = ['bold', 'bold-duotone', 'broken', 'linear', 'line-duotone', 'outline'] as const

type IconSearch = {
    [key: string]: unknown
    icon?: string
    view?: 'flat' | 'grouped'
    search?: string
    style?: (typeof styles)[number]
    category?: string
    origin?: 'all' | 'extended'
}

export function validateSearch(search: Record<string, unknown>): IconSearch {
    return {
        ...search,
        icon: typeof search.icon === 'string' ? search.icon : undefined,
        view: search.view === 'flat' || search.view === 'grouped' ? search.view : undefined,
        search: typeof search.search === 'string' ? search.search : undefined,
        style: styles.includes(search.style as (typeof styles)[number])
            ? (search.style as (typeof styles)[number])
            : undefined,
        category:
            typeof search.category === 'string' &&
            (categories as readonly string[]).includes(search.category)
                ? search.category
                : undefined,
        origin: search.origin === 'all' || search.origin === 'extended' ? search.origin : undefined,
    }
}

export const Route = createFileRoute('/_site/icons')({
    validateSearch,
    /** Resolved before the render, so the explorer text lands in the HTML. */
    loader: async ({ location }) => {
        await preloadIconsCopy(localeFromPath(location.pathname))
    },
    head: () =>
        seo({
            title: `Explore ${catalogStats.formattedIconCount} SVG Icons in ${catalogStats.styleCount} Styles`,
            description: `Browse, filter, and copy ${catalogStats.formattedIconCount} SVG icons across ${catalogStats.styleCount} styles for React, Vue, Svelte, Flutter, Blade, Rails, Blazor, and Figma.`,
            path: '/icons',
            image: '/og/icons/image.png',
            alternates: localeAlternates('/icons'),
        }),
    component: IconsPage,
})

function IconsPage() {
    return <IconsContent />
}
