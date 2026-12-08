import { Widget3Icon } from '@solar-icons/react/dynamic/widget-3'
import type { DocsLayoutProps } from 'fumadocs-ui/layouts/docs'
import type { HomeLayoutProps } from 'fumadocs-ui/layouts/home'
import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared'
import type { ComponentProps } from 'react'

import { Logo } from '~/components/ui-blocks/logo'
import { SiteHeader } from '~/components/ui-blocks/site-header'
import { LanguageMenu } from '~/components/ui-blocks/site-header/language-menu'

import { localizePath, type Locale } from './i18n'

export function baseOptions(): BaseLayoutProps {
    return {
        nav: {
            title: <Logo />,
        },
        links: [
            {
                text: 'Documentation',
                url: '/docs/v2',
                active: 'nested-url',
            },
            {
                text: 'Explore Icons',
                url: '/icons',
                active: 'nested-url',
            },
            {
                text: 'Figma',
                url: '/docs/v2/figma-library',
                active: 'url',
            },
            {
                text: 'Blog',
                url: '/blog',
                active: 'nested-url',
            },
        ],
        githubUrl: 'https://github.com/saoudi-h/solar-icons',
    }
}

export function docsOptions(locale: Locale): Omit<DocsLayoutProps, 'tree'> {
    return {
        ...baseOptions(),
        // Without this the docs layout renders no language control at all; the
        // site header used to be stacked above it to make up for that.
        i18n: true,
        nav: { title: <Logo />, url: localizePath('/', locale) },
        sidebar: {
            prefetch: false,
        },
        slots: {
            languageSelect: {
                root: DocsLanguageSelect,
                text: DocsLanguageSelectText,
            },
        },
        links: [
            {
                text: locale === 'fr' ? 'Explorer les icônes' : 'Explore Icons',
                url: localizePath('/icons', locale),
                active: 'url',
                icon: <Widget3Icon weight="BoldDuotone" />,
            },
        ],
    }
}

/**
 * Language menu of the documentation.
 *
 * The docs layout renders this slot in the footer of its sidebar on desktop and
 * in the drawer header on mobile, next to the search, the theme switch and the
 * GitHub link it already owns. The menu is the site one, so the control reads
 * the same everywhere.
 */
function DocsLanguageSelect({ className }: ComponentProps<'button'>) {
    return <LanguageMenu className={className} showLabel />
}

/** The menu names the active language itself, so the slot label stays empty. */
function DocsLanguageSelectText() {
    return null
}

export const homeOptions: HomeLayoutProps = {
    ...baseOptions(),
    slots: {
        header: SiteHeader,
    },
}
