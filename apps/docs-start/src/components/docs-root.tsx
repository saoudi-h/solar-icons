import { Outlet } from '@tanstack/react-router'
import { DocsLayout } from 'fumadocs-ui/layouts/docs'

import { VersionBanner } from '~/components/version-banner'
import { type Locale } from '~/lib/i18n'
import { docsOptions } from '~/lib/layout-options'
import { useSiteCopy } from '~/lib/site-copy'
import { source } from '~/lib/source'

/**
 * Documentation layout for one language tree; English keeps `/docs`, every
 * other locale lives under `/<lang>/docs`.
 *
 * The layout is a route of its own, above the page routes, so a locale
 * switch only swaps the article in the outlet: the sidebar, the header and
 * the table of contents stay mounted instead of being rebuilt with each
 * page. The locale chunk is settled by the root `beforeLoad` and by
 * `loadDocPage`, so `useSiteCopy` reads a settled promise here.
 */
export function DocsRoot({ locale }: { locale: Locale }) {
    const copy = useSiteCopy(locale)
    const tree = source.getPageTree(locale)

    return (
        <>
            <VersionBanner />
            <DocsLayout tree={tree} {...docsOptions(locale, copy.nav)}>
                <Outlet />
            </DocsLayout>
        </>
    )
}
