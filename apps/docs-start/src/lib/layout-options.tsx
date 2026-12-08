import { Widget3Icon } from '@solar-icons/react/dynamic/widget-3'
import type { DocsLayoutProps } from 'fumadocs-ui/layouts/docs'
import type { HomeLayoutProps } from 'fumadocs-ui/layouts/home'
import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared'

import { Logo } from '~/components/ui-blocks/logo'
import { SiteHeader } from '~/components/ui-blocks/site-header'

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
        nav: { title: <Logo />, url: localizePath('/', locale) },
        sidebar: {
            prefetch: false,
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

export const homeOptions: HomeLayoutProps = {
    ...baseOptions(),
    slots: {
        header: SiteHeader,
    },
}
