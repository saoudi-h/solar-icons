import { createFileRoute, Outlet, useRouterState } from '@tanstack/react-router'
import { HomeLayout } from 'fumadocs-ui/layouts/home'

import { Footer } from '~/components/ui-blocks/footer'
import { config } from '~/config'
import { i18n, localeFromPath, localizePath } from '~/lib/i18n'
import { homeOptions } from '~/lib/layout-options'
import { preloadSiteCopy, useSiteCopy } from '~/lib/site-copy'
import { SiteStatsProvider } from '~/lib/site-stats-context'
import { useSiteLocale } from '~/lib/use-site-locale'

export const Route = createFileRoute('/_site')({
    /**
     * The header and the footer are painted with the chrome text, so it is
     * fetched before the render: a settled promise keeps React from suspending
     * and from hiding the page in a placeholder that only a script reveals.
     */
    beforeLoad: async ({ location }) => {
        await preloadSiteCopy(localeFromPath(location.pathname))
    },
    component: SiteLayout,
})

function SiteLayout() {
    const pathname = useRouterState({ select: state => state.location.pathname })
    const locale = useSiteLocale()
    const copy = useSiteCopy(locale)
    const isIconsPage = localizePath(pathname, 'en') === '/icons'
    // English is the language `config` is written in; every other language
    // relabels it from its own copy module.
    const footer =
        locale === i18n.defaultLanguage
            ? config.footer
            : {
                  ...config.footer,
                  bottomText:
                      copy.footer.bottomText?.(new Date().getFullYear()) ??
                      config.footer.bottomText,
                  sections: config.footer.sections.map(section => ({
                      ...section,
                      title: copy.footer.labels[section.title] ?? section.title,
                      links: section.links.map(link => ({
                          ...link,
                          url: localizePath(link.url, locale),
                          label: copy.footer.labels[link.label] ?? link.label,
                      })),
                  })),
              }

    return (
        <SiteStatsProvider>
            <HomeLayout {...homeOptions}>
                <Outlet />
                {isIconsPage ? null : <Footer {...footer} />}
            </HomeLayout>
        </SiteStatsProvider>
    )
}
