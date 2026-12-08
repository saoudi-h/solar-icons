import { createFileRoute, Outlet, useRouterState } from '@tanstack/react-router'
import { HomeLayout } from 'fumadocs-ui/layouts/home'

import { Footer } from '~/components/ui-blocks/footer'
import { config } from '~/config'
import { localizePath } from '~/lib/i18n'
import { homeOptions } from '~/lib/layout-options'
import { SiteStatsProvider } from '~/lib/site-stats-context'
import { useSiteLocale } from '~/lib/use-site-locale'

export const Route = createFileRoute('/_site')({
    component: SiteLayout,
})

function SiteLayout() {
    const pathname = useRouterState({ select: state => state.location.pathname })
    const locale = useSiteLocale()
    const isIconsPage = localizePath(pathname, 'en') === '/icons'
    const footer =
        locale === 'fr'
            ? {
                  ...config.footer,
                  bottomText: `© ${new Date().getFullYear()} Solar Icons. Code sous licence MIT. Icônes de 480 Design (CC BY 4.0).`,
                  sections: config.footer.sections.map(section => ({
                      ...section,
                      title: footerLabels[section.title] ?? section.title,
                      links: section.links.map(link => ({
                          ...link,
                          url: localizePath(link.url, 'fr'),
                          label: footerLabels[link.label] ?? link.label,
                      })),
                  })),
              }
            : config.footer

    return (
        <SiteStatsProvider>
            <HomeLayout {...homeOptions}>
                <Outlet />
                {isIconsPage ? null : <Footer {...footer} />}
            </HomeLayout>
        </SiteStatsProvider>
    )
}

const footerLabels: Record<string, string> = {
    Community: 'Communauté',
    Resources: 'Ressources',
    'Other projects': 'Autres projets',
    'Request an icon': 'Demander une icône',
    Contribute: 'Contribuer',
    Issues: 'Tickets',
    'Figma library': 'Bibliothèque Figma',
    'Figma plugin': 'Plugin Figma',
    License: 'Licence',
    Changelog: 'Notes de version',
}
