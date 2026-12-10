'use client'
import { CATEGORIES } from '@solar-icons/core/runtime'
import { useAtom, useAtomValue } from 'jotai'
import { useMemo } from 'react'
import { categoryCards } from '~generated/categories'

import { useSiteLocale } from '~/lib/use-site-locale'
import { cn } from '~/lib/utils'

import { categoryLabel, useIconsCopy } from '../../copy'
import {
    activeCategoryAtom,
    categoryNavigationAtom,
    filteredIconsAtom,
    useViewModeURL,
} from './context'
import { useIconPreview } from './icon-registry'
import { ExtendedFilterToggle } from './OriginControls'

interface CategoryNavProps {
    className?: string
}

// Curated per category in the generated catalogue cards (the same selection
// as the icon-reference page), so the sidebar never drifts from the catalogue.
const representativeBySlug = new Map(categoryCards.map(card => [card.slug, card.representative]))

/**
 * The category representative, always Linear and isolated: the row text color
 * carries it, and the explorer style, size, color and stroke settings never
 * change it. The Linear bodies are embedded in the preview registry, so the
 * sidebar needs no requests.
 */
const CategoryIcon: React.FC<{ name: string | undefined }> = ({ name }) => {
    const { Icon } = useIconPreview(name, 'Linear')
    if (!Icon) return <span aria-hidden="true" className="size-4 shrink-0" />
    return <Icon weight="Linear" isolated aria-hidden="true" className="size-4 shrink-0" />
}

export const CategoryNav: React.FC<CategoryNavProps> = ({ className }) => {
    const locale = useSiteLocale()
    const copy = useIconsCopy(locale).categories
    const [viewMode, setViewMode] = useViewModeURL()
    const [activeCategory, setActiveCategory] = useAtom(activeCategoryAtom)
    const filteredIcons = useAtomValue(filteredIconsAtom)

    const counts = useMemo(() => {
        const map = new Map<string, number>()
        for (const icon of filteredIcons) {
            const key = String(icon.category)
            map.set(key, (map.get(key) ?? 0) + 1)
        }
        return map
    }, [filteredIcons])

    const [, requestCategoryNavigation] = useAtom(categoryNavigationAtom)

    const handleClick = (category: string) => {
        if (viewMode !== 'grouped') setViewMode('grouped')
        setActiveCategory(category)
        requestCategoryNavigation(count => count + 1)
    }

    const categories = CATEGORIES as string[]

    return (
        <nav className={cn('flex flex-col gap-px text-sm', className)} aria-label={copy.label}>
            <ExtendedFilterToggle />
            <span aria-hidden="true" className="mx-2.5 my-1.5 h-px bg-foreground/10" />
            {categories.map(category => {
                const count = counts.get(category) ?? 0
                if (count === 0) return null
                const isActive = activeCategory === category
                return (
                    <button
                        key={category}
                        type="button"
                        onClick={() => handleClick(category)}
                        className={cn(
                            `
                              flex h-8 shrink-0 items-center justify-between gap-2 rounded-md
                              px-2.5 text-start transition-colors
                              focus-visible:ring-2 focus-visible:ring-primary/70
                              focus-visible:outline-hidden
                            `,
                            isActive
                                ? 'bg-foreground/[0.08] font-medium text-foreground'
                                : `
                                  text-muted-foreground
                                  hover:bg-foreground/[0.06] hover:text-foreground
                                `
                        )}>
                        <span className="flex min-w-0 flex-1 items-center gap-2">
                            <CategoryIcon name={representativeBySlug.get(category)} />
                            <span className="truncate capitalize">
                                {categoryLabel(category, locale)}
                            </span>
                        </span>
                        <span
                            className={cn(
                                'shrink-0 font-mono text-xs tabular-nums',
                                isActive ? 'text-foreground' : `text-muted-foreground/60`
                            )}>
                            {count}
                        </span>
                    </button>
                )
            })}
        </nav>
    )
}
