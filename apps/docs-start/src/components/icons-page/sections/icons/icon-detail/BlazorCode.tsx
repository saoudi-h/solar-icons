import type { FC } from 'react'

import { toPascalCase } from '~/lib/utils'

import { useSelectedIcon, useStyleURL } from '../context'
import { CodeBlockTemplate } from './CodeBlockTemplate'
import { PackageDocsLink } from './PackageDocsLink'

export const BlazorCode: FC = () => {
    const selectedIcon = useSelectedIcon()
    const [weight] = useStyleURL()
    if (!selectedIcon) return null
    const name = toPascalCase(selectedIcon.name)

    return (
        <div className="flex flex-col gap-2">
            <PackageDocsLink href="/docs/v2/packages/blazor" name="Blazor" />
            <CodeBlockTemplate
                lang="razor"
                code={`@using SolarIcons.Blazor\n\n<${name}${weight}Icon Size="24" />`}
            />
            <CodeBlockTemplate
                lang="razor"
                code={`<${name}Icon Weight="IconWeight.${weight}" Size="24" />`}
            />
        </div>
    )
}
