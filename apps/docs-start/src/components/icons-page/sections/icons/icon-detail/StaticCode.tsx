import type { FC } from 'react'

import { toPascalCase } from '~/lib/utils'

import { useSelectedIcon, useStyleURL, weightToStyleSlug } from '../context'
import { CodeBlockTemplate } from './CodeBlockTemplate'
import { PackageDocsLink } from './PackageDocsLink'

export const StaticCode: FC = () => {
    const selectedIcon = useSelectedIcon()
    const [weight] = useStyleURL()

    if (!selectedIcon) return null
    const styleSlug = weightToStyleSlug(weight)
    const iconName = selectedIcon.name + `-${styleSlug}`
    const importName = toPascalCase(iconName) + 'Icon'

    return (
        <>
            <PackageDocsLink href="/docs/packages/static" name="Static" />
            <CodeBlockTemplate
                lang="js"
                code={`// ESM (Node.js)
import { ${importName} } from '@solar-icons/static'

// Raw SVG (Bundlers)
import ${toPascalCase(selectedIcon.name)}Svg from '@solar-icons/static/dist/icons/${styleSlug}/${selectedIcon.name}.svg?raw'`}
            />
            <CodeBlockTemplate
                lang="html"
                code={`<img src="@solar-icons/static/sprite.svg#${iconName}" />`}
            />
        </>
    )
}
