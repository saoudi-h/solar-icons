import type { FC } from 'react'

import { toPascalCase } from '~/lib/utils'

import { useSelectedIcon, useStyleURL, weightToStyleSlug } from '../context'
import { CodeBlockTemplate } from './CodeBlockTemplate'
import { PackageDocsLink } from './PackageDocsLink'

export const JsCode: FC = () => {
    const selectedIcon = useSelectedIcon()
    const [weight] = useStyleURL()

    if (!selectedIcon) return null
    const styleSlug = weightToStyleSlug(weight)
    const iconName = selectedIcon.name + `-${styleSlug}`
    const importName = toPascalCase(iconName) + 'Icon'

    return (
        <>
            <PackageDocsLink href="/docs/v2/packages/js" name="JS" />
            <CodeBlockTemplate lang="js" code={`import { ${importName} } from '@solar-icons/js'`} />
            <CodeBlockTemplate lang="html" code={`<i data-solar="${iconName}"></i>`} />
        </>
    )
}
