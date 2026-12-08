import { type Weight } from '@solar-icons/core/runtime'
import type { FC } from 'react'

import { toPascalCase } from '~/lib/utils'

import { useSelectedIcon, useStyleURL } from '../context'
import { CodeBlockTemplate } from './CodeBlockTemplate'
import { PackageDocsLink } from './PackageDocsLink'

const WEIGHT_TO_DART_DIR: Record<Weight, string> = {
    Bold: 'bold',
    BoldDuotone: 'bold_duotone',
    Broken: 'broken',
    Linear: 'linear',
    LineDuotone: 'line_duotone',
    Outline: 'outline',
}

const WEIGHT_TO_DART_SUFFIX: Record<Weight, string> = {
    Bold: 'Bold',
    BoldDuotone: 'BoldDuotone',
    Broken: 'Broken',
    Linear: 'Linear',
    LineDuotone: 'LineDuotone',
    Outline: 'Outline',
}

export const FlutterCode: FC = () => {
    const selectedIcon = useSelectedIcon()
    const [weight] = useStyleURL()

    if (!selectedIcon) return null
    const widget = `${toPascalCase(selectedIcon.name)}${WEIGHT_TO_DART_SUFFIX[weight]}Icon`
    const file = selectedIcon.name.replaceAll('-', '_')

    return (
        <div className="flex flex-col gap-2">
            <PackageDocsLink href="/docs/v2/packages/flutter" name="Flutter" />
            <CodeBlockTemplate
                lang="dart"
                code={`import 'package:flutter_solar_icons/${WEIGHT_TO_DART_DIR[weight]}/${file}.dart';\n\n${widget}()`}
            />
        </div>
    )
}
