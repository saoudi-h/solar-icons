import type { FC } from 'react'

import { toPascalCase } from '~/lib/utils'

import { useSelectedIcon, useStyleURL } from '../context'
import { CodeBlockTemplate } from './CodeBlockTemplate'
import { PackageDocsLink } from './PackageDocsLink'

export const NuxtCode: FC = () => {
    const selectedIcon = useSelectedIcon()
    const [weight] = useStyleURL()

    if (!selectedIcon) return null
    const pascalBase = toPascalCase(selectedIcon.name) + 'Icon'
    const componentName = `Solar${pascalBase}${weight}`

    return (
        <div className="flex flex-col gap-2">
            <PackageDocsLink href="/docs/v2/packages/nuxt" name="Nuxt" />
            <CodeBlockTemplate lang="vue" code={`<${componentName} size="24" />`} />
        </div>
    )
}
