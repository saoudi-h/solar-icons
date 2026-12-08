import { createFileRoute } from '@tanstack/react-router'
import { catalogStats } from '~generated/utils'

import { preloadHomeCopy, useHomeCopy } from '~/components/home-page/copy'
import { AiToolsSection } from '~/components/home-page/sections/ai-tools'
import { CommunitySection } from '~/components/home-page/sections/community'
import { FeaturesSection } from '~/components/home-page/sections/features'
import { HeroSection } from '~/components/home-page/sections/hero'
import { PackagesSection } from '~/components/home-page/sections/packages'
import type { SuperButtonProps } from '~/components/ui/SuperButton'
import { config } from '~/config'
import { localeAlternates, localeFromPath, localizePath, type Locale } from '~/lib/i18n'
import { useSiteLocale } from '~/lib/use-site-locale'
import { seo } from '~/utils/seo'

export const Route = createFileRoute('/_site/')({
    /** Resolved before the render, so the text lands in the HTML. */
    loader: async ({ location }) => {
        await preloadHomeCopy(localeFromPath(location.pathname))
    },
    head: () =>
        seo({
            title: `Solar Icons: ${catalogStats.formattedIconCount} SVG Icons in ${catalogStats.styleCount} Styles for Code & Figma`,
            description: `${catalogStats.formattedIconCount} open-source SVG icons in ${catalogStats.styleCount} styles (Bold, Duotone, Broken, Linear, Outline) for React, Vue, Svelte, Flutter, Blade, Rails, Blazor, Figma, CLI, and MCP.`,
            path: '/',
            image: '/og/home/image.png',
            alternates: localeAlternates('/'),
        }),
    component: Home,
})

/** Relabels a hero button and sends it to its page in the reader's locale. */
function localizeButton(button: SuperButtonProps, label: string, locale: Locale): SuperButtonProps {
    if (!('href' in button) || !button.href) return { ...button, label }

    return { ...button, label, href: localizePath(button.href, locale) }
}

export function Home() {
    const locale = useSiteLocale()
    const copy = useHomeCopy(locale)
    const hero = config.heroSection

    return (
        <main
            className={`
              relative flex min-h-dvh w-full flex-1 flex-col justify-center gap-9 bg-background py-4
              text-center
              md:gap-12 md:px-10 md:py-[34px]
            `}>
            <HeroSection
                title={copy.hero.title}
                content={copy.hero.content}
                exploreIcons={localizeButton(hero.exploreIcons, copy.hero.exploreIcons, locale)}
                getStarted={localizeButton(hero.getStarted, copy.hero.getStarted, locale)}
            />
            <FeaturesSection />
            <PackagesSection {...config.packageSection} />
            <CommunitySection />
            <AiToolsSection />
        </main>
    )
}
