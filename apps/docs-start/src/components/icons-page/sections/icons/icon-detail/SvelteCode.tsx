import type { FC } from 'react'

import { toPascalCase } from '~/lib/utils'

import { useSelectedIcon, useStyleURL, weightToStyleSlug } from '../context'
import { CodeBlockTemplate } from './CodeBlockTemplate'
import { PackageDocsLink } from './PackageDocsLink'

export const SvelteCode: FC = () => {
    const selectedIcon = useSelectedIcon()
    const [weight] = useStyleURL()

    if (!selectedIcon) return null
    const importName = toPascalCase(selectedIcon.name) + 'Icon'
    const base = selectedIcon.name
    const styleSlug = weightToStyleSlug(weight)

    return (
        <div className="flex flex-col gap-2">
            <PackageDocsLink href="/docs/v2/packages/svelte" name="Svelte" />
            <CodeBlockTemplate
                lang="tsx"
                code={`import { ${importName} } from '@solar-icons/svelte/${styleSlug}/${base}'`}
            />
            <CodeBlockTemplate lang="svelte" code={`<${importName} size={24} />`} />
        </div>
    )
}
