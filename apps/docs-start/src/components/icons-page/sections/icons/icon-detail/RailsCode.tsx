import type { FC } from 'react'

import { useSelectedIcon, useStyleURL, weightToStyleSlug } from '../context'
import { CodeBlockTemplate } from './CodeBlockTemplate'
import { PackageDocsLink } from './PackageDocsLink'

export const RailsCode: FC = () => {
    const selectedIcon = useSelectedIcon()
    const [weight] = useStyleURL()

    if (!selectedIcon) return null
    const styleSlug = weightToStyleSlug(weight)

    return (
        <div className="flex flex-col gap-2">
            <PackageDocsLink href="/docs/v2/packages/rails" name="Rails" />
            <CodeBlockTemplate
                lang="erb"
                code={`<%= solar_icon("${selectedIcon.name}", weight: "${styleSlug}") %>`}
            />
            <CodeBlockTemplate
                lang="erb"
                code={`<%= solar_icon("${selectedIcon.name}", weight: "${styleSlug}", size: 32, class: "text-primary") %>`}
            />
        </div>
    )
}
