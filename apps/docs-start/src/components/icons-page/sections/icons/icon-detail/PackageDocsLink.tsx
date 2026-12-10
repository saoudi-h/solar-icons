import { ArrowRightUpIcon } from '@solar-icons/react/linear/arrow-right-up'
import type { FC } from 'react'

import { Button } from '~/components/ui/button'
import { Link } from '~/components/ui/link'
import { localizePath } from '~/lib/i18n'
import { useSiteLocale } from '~/lib/use-site-locale'

import { useIconsCopy } from '../../../copy'

/**
 * Link from an icon's snippet to its package documentation.
 *
 * The package name and the URL are technical, so they come from the caller;
 * only the words around them are translated, and the URL gains the locale
 * prefix of the reader.
 */
export const PackageDocsLink: FC<{ href: string; name: string }> = ({ href, name }) => {
    const locale = useSiteLocale()
    const copy = useIconsCopy(locale)

    return (
        <Button
            variant="link"
            size="default"
            className="h-auto justify-start self-start p-0 text-xs"
            asChild>
            <Link href={localizePath(href, locale)}>
                {copy.detail.getStarted} <span className="font-heading">{name}</span>{' '}
                <ArrowRightUpIcon size={16} />
            </Link>
        </Button>
    )
}
