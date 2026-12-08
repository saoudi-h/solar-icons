import type { FC } from 'react'

import { useSelectedIcon, useStyleURL, weightToStyleSlug } from '../context'
import { CodeBlockTemplate } from './CodeBlockTemplate'
import { PackageDocsLink } from './PackageDocsLink'

export const BladeCode: FC = () => {
    const selectedIcon = useSelectedIcon()
    const [weight] = useStyleURL()

    if (!selectedIcon) return null
    const styleSlug = weightToStyleSlug(weight)

    return (
        <>
            <PackageDocsLink href="/docs/v2/packages/blade" name="Blade" />
            <CodeBlockTemplate lang="html" code={`<x-solar-${styleSlug}-${selectedIcon.name} />`} />
            <CodeBlockTemplate
                lang="html"
                code={`<x-solar-icon name="${selectedIcon.name}" weight="${styleSlug}" />`}
            />
        </>
    )
}
