import { useRouterState } from '@tanstack/react-router'
import { Banner } from 'fumadocs-ui/components/banner'

import { Link } from '~/components/ui/link'
import { localizePath } from '~/lib/i18n'
import { useSiteLocale } from '~/lib/use-site-locale'

export function VersionBanner() {
    const pathname = useRouterState({ select: state => state.location.pathname })
    const locale = useSiteLocale()
    if (!localizePath(pathname, 'en').startsWith('/docs/v1')) return null

    return (
        <Banner id="v1-legacy" variant="rainbow">
            {locale === 'fr'
                ? 'Vous consultez la documentation de la v1. Solar Icons v2 est stable et apporte les variables CSS, la gestion native du bicolore et un package par framework.'
                : 'You are viewing the v1 documentation. Solar Icons v2 is now stable and brings CSS variables, built-in duotone, and one package per framework.'}{' '}
            <Link href={localizePath('/docs/v2', locale)} className="underline">
                {locale === 'fr' ? 'Découvrir la v2' : 'Explore v2'}
            </Link>
        </Banner>
    )
}
