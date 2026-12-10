import type { FC } from 'react'

import { toPascalCase } from '~/lib/utils'

import { useSelectedIcon, useStyleURL } from '../context'
import { CodeBlockTemplate } from './CodeBlockTemplate'
import { PackageDocsLink } from './PackageDocsLink'

export const AngularCode: FC = () => {
    const selectedIcon = useSelectedIcon()
    const [weight] = useStyleURL()

    if (!selectedIcon) return null
    const pascalBase = toPascalCase(selectedIcon.name)
    const importName = `Solar${pascalBase}${weight}`
    const selector = `solar${pascalBase}${weight}`

    return (
        <div className="flex flex-col gap-2">
            <PackageDocsLink href="/docs/v2/packages/angular" name="Angular" />
            <CodeBlockTemplate
                lang="typescript"
                code={`import { ${importName} } from '@solar-icons/angular'`}
            />
            <CodeBlockTemplate lang="html" code={`<svg ${selector} [size]="24" />`} />
        </div>
    )
}
