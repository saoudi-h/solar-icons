#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'

import {
    buildDeprecatedAliasMap,
    forEachIcon,
    forEachIconGroupedBy,
    parseSvgs,
    toPascalCase,
    WEIGHT_MAP,
    WEIGHTS,
    type DeprecatedIconAlias,
    type ParsedIcon,
    type ParsedIconGroup,
} from '@solar-icons/core'
import descriptions from '@solar-icons/core/metadata-descriptions.json' with { type: 'json' }
import pc from 'picocolors'

import { angularComponentFile, type FileDefinition } from './parser-hook'

const ICONS_PATH = path.resolve(import.meta.dirname, '../src/icons')
const DYNAMIC_PATH = path.resolve(import.meta.dirname, '../src/dynamic')
const INDEX_PATH = path.resolve(import.meta.dirname, '../src/public-api.ts')

function generateIndexes(
    icons: ReadonlyArray<ParsedIcon>,
    groups: ReadonlyArray<ParsedIconGroup>,
    deprecatedAliases: ReadonlyMap<string, DeprecatedIconAlias[]>
): FileDefinition[] {
    const files: FileDefinition[] = []

    // icons/index.ts — barrel for all static icon components
    const seenIcons = new Set<string>()
    const iconLines: string[] = []

    for (const icon of icons) {
        const globalName = toPascalCase(`${icon.name}-${icon.style}`)
        if (seenIcons.has(globalName)) continue
        seenIcons.add(globalName)
        const sk = WEIGHT_MAP[icon.style]
        iconLines.push(`export { Solar${globalName} } from './${icon.name}-${sk}.js';`)
        for (const alias of deprecatedAliases.get(icon.name) ?? []) {
            const aliasGlobalName = toPascalCase(`${alias.name}-${icon.style}`)
            iconLines.push(
                `/** @deprecated ${alias.reason}. Use Solar${globalName} instead. */\nexport { Solar${globalName} as Solar${aliasGlobalName} } from './${icon.name}-${sk}.js';`
            )
        }
    }

    iconLines.sort()

    files.push({
        path: path.join(ICONS_PATH, 'index.ts'),
        content: iconLines.join('\n') + '\n',
    })

    // dynamic/index.ts — barrel for all dynamic wrapper components
    const dynamicLines: string[] = []

    for (const group of groups) {
        dynamicLines.push(`export { Solar${group.pascalName} } from './${group.name}.js';`)
        for (const alias of deprecatedAliases.get(group.name) ?? []) {
            const aliasName = toPascalCase(alias.name)
            dynamicLines.push(
                `/** @deprecated ${alias.reason}. Use Solar${group.pascalName} instead. */\nexport { Solar${group.pascalName} as Solar${aliasName} } from './${group.name}.js';`
            )
        }
    }

    dynamicLines.sort()

    files.push({
        path: path.join(DYNAMIC_PATH, 'index.ts'),
        content: dynamicLines.join('\n') + '\n',
    })

    // all-icons.types.ts — union of all icon names with Solar prefix
    const allStaticNames = icons.flatMap(i => [
        `'Solar${toPascalCase(`${i.name}-${i.style}`)}'`,
        ...(deprecatedAliases.get(i.name) ?? []).map(
            alias => `'Solar${toPascalCase(`${alias.name}-${i.style}`)}'`
        ),
    ])
    const allDynamicNames = groups.flatMap(g => [
        `'Solar${g.pascalName}'`,
        ...(deprecatedAliases.get(g.name) ?? []).map(alias => `'Solar${toPascalCase(alias.name)}'`),
    ])
    const allNames = [...allStaticNames, ...allDynamicNames].map(name => `    | ${name}`).join('\n')

    const typeContent = `/* GENERATED FILE */
/**
 * Union of all available icon names for the dynamic SolarIcon component.
 * Provides IDE autocompletion without importing the actual components.
 */
export type SolarIconName =
${allNames};
`

    files.push({
        path: path.join(path.dirname(INDEX_PATH), 'lib', 'all-icons.types.ts'),
        content: typeContent,
    })

    const mainEntryContent = `/* GENERATED FILE */
export * from './lib/index.js';
export * from './icons/index.js';
export * from './dynamic/index.js';
`

    files.push({
        path: INDEX_PATH,
        content: mainEntryContent,
    })

    return files
}

function generateDeprecatedAliasFiles(
    icons: ReadonlyArray<ParsedIcon>,
    groups: ReadonlyArray<ParsedIconGroup>,
    deprecatedAliases: ReadonlyMap<string, DeprecatedIconAlias[]>
): FileDefinition[] {
    const files: FileDefinition[] = []
    for (const icon of icons) {
        const globalName = toPascalCase(`${icon.name}-${icon.style}`)
        const styleKebab = WEIGHT_MAP[icon.style]
        for (const alias of deprecatedAliases.get(icon.name) ?? []) {
            const aliasGlobalName = toPascalCase(`${alias.name}-${icon.style}`)
            files.push({
                path: path.join(ICONS_PATH, `${alias.name}-${styleKebab}.ts`),
                content: `/* GENERATED FILE */
/** @deprecated ${alias.reason}. Use Solar${globalName} instead. */
export { Solar${globalName} as Solar${aliasGlobalName} } from './${icon.name}-${styleKebab}.js';
`,
            })
        }
    }
    for (const group of groups) {
        for (const alias of deprecatedAliases.get(group.name) ?? []) {
            const aliasName = toPascalCase(alias.name)
            files.push({
                path: path.join(DYNAMIC_PATH, `${alias.name}.ts`),
                content: `/* GENERATED FILE */
/** @deprecated ${alias.reason}. Use Solar${group.pascalName} instead. */
export { Solar${group.pascalName} as Solar${aliasName} } from './${group.name}.js';
`,
            })
        }
    }
    return files
}

function clean() {
    for (const p of [ICONS_PATH, DYNAMIC_PATH, INDEX_PATH]) {
        if (fs.existsSync(p)) {
            fs.rmSync(p, { recursive: true, force: true })
            console.log(pc.blue(`Removed ${p}`))
        }
    }
}

function generateDynamicFile(
    group: ParsedIconGroup,
    deprecatedAliases: readonly DeprecatedIconAlias[]
): FileDefinition {
    const groups = group.styles
    const name = group.name
    const pascalName = group.pascalName
    const weightUnion = "'Bold' | 'BoldDuotone' | 'Broken' | 'Linear' | 'LineDuotone' | 'Outline'"

    const imports = WEIGHTS.filter(w => groups[w])
        .map(w => {
            const icon = groups[w]!
            const sk = WEIGHT_MAP[w]
            const globalName = toPascalCase(`${icon.name}-${icon.style}`)
            return `import { Solar${globalName} } from '../icons/${icon.name}-${sk}.js'`
        })
        .join('\n')

    const sortedWeights = WEIGHTS.filter(w => groups[w])
    // Move Linear to the front so it's the default (matching other frameworks)
    const linearIdx = sortedWeights.indexOf('Linear')
    if (linearIdx > 0) {
        sortedWeights.splice(linearIdx, 1)
        sortedWeights.unshift('Linear')
    }
    const conditions = sortedWeights
        .map((w, i) => {
            const globalName = toPascalCase(`${name}-${w}`)
            const prefix = i === 0 ? '@if (!weight() || weight() ===' : '@else if (weight() ==='
            return `        ${prefix} ${JSON.stringify(w)}) {
            <svg solar${globalName} [size]="size()" [color]="color()" [strokeWidth]="strokeWidth()"
                [secondaryColor]="secondaryColor()" [secondaryOpacity]="secondaryOpacity()" [alt]="alt()"
                [titleAttr]="titleAttr()" [ariaLabel]="ariaLabel()" />
        }`
        })
        .join('\n')

    const previews = WEIGHTS.filter(w => groups[w])
        .map(w => {
            const icon = groups[w]!
            return ` * ![img](data:image/svg+xml;base64,${icon.preview}) ${w}`
        })
        .join('\n *\n')

    const componentName = `Solar${pascalName}`
    const selectors = [
        `svg[solar${pascalName}]`,
        ...deprecatedAliases.map(alias => `svg[solar${toPascalCase(alias.name)}]`),
    ].join(', ')

    const content = `/* GENERATED FILE */
import {
    ChangeDetectionStrategy,
    Component,
    input,
    ViewEncapsulation,
} from '@angular/core'
import { IconBase } from '../lib/icon-base.js'
${imports}

/**
${previews}
 */
@Component({
    selector: '${selectors}',
    template: \`
${conditions}
    \`,
    standalone: true,
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [${WEIGHTS.filter(w => groups[w])
        .map(w => `Solar${toPascalCase(`${name}-${w}`)}`)
        .join(', ')}],
})
export class ${componentName} extends IconBase {
    readonly weight = input<${weightUnion}>()
}
`

    return {
        path: path.join(DYNAMIC_PATH, `${name}.ts`),
        content,
    }
}

function writeFiles(files: FileDefinition[]) {
    for (const file of files) {
        fs.mkdirSync(path.dirname(file.path), { recursive: true })
        fs.writeFileSync(file.path, file.content, { flag: 'w' })
    }
    console.log(pc.green(`Successfully generated ${files.length} files.`))
}

const main = async () => {
    try {
        clean()
        const result = await parseSvgs({
            svgsDir: path.resolve(import.meta.dirname, '../../core/svgs'),
        })
        console.log(
            pc.blue(`Parsed ${result.icons.length} icons in ${result.groups.length} groups`)
        )

        const deprecatedAliases = buildDeprecatedAliasMap(descriptions)
        const allComponentFiles = await forEachIcon(ctx =>
            angularComponentFile(ctx, deprecatedAliases.get(ctx.icon.name) ?? [])
        )
        const seenPaths = new Set<string>()
        const componentFiles = allComponentFiles.filter(f => {
            if (seenPaths.has(f.path)) return false
            seenPaths.add(f.path)
            return true
        })
        const dynamicFiles = await forEachIconGroupedBy(ctx =>
            generateDynamicFile(ctx.icon, deprecatedAliases.get(ctx.icon.name) ?? [])
        )
        const indexFiles = generateIndexes(result.icons, result.groups, deprecatedAliases)
        const aliasFiles = generateDeprecatedAliasFiles(
            result.icons,
            result.groups,
            deprecatedAliases
        )
        writeFiles([...componentFiles, ...dynamicFiles, ...aliasFiles, ...indexFiles])
    } catch (err) {
        console.error(pc.red('Build failed'))
        console.error(err)
        process.exit(1)
    }
}

await main()
