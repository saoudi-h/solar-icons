import { useRouterState } from '@tanstack/react-router'
import { Banner } from 'fumadocs-ui/components/banner'

import { Link } from '~/components/ui/link'
import { localizePath } from '~/lib/i18n'
import { useSiteCopy } from '~/lib/site-copy'
import { useSiteLocale } from '~/lib/use-site-locale'

export function VersionBanner() {
    const pathname = useRouterState({ select: state => state.location.pathname })
    const locale = useSiteLocale()
    const copy = useSiteCopy(locale)
    if (!localizePath(pathname, 'en').startsWith('/docs/v1')) return null

    return (
        <Banner id="v1-legacy" variant="rainbow">
            {copy.version.body}{' '}
            <Link href={localizePath('/docs/v2', locale)} className="underline">
                {copy.version.cta}
            </Link>
        </Banner>
    )
}
