import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import path from 'node:path'

import { describe, expect, it } from 'vitest'

import { formatPackageVersion, getOverview } from '../src/catalog.js'

const packageRoot = path.resolve(import.meta.dirname, '..')
const repositoryRoot = path.resolve(packageRoot, '../..')

describe('published package overview', () => {
    it('embeds and reads every public registry package', () => {
        execFileSync(process.execPath, [path.join(packageRoot, 'scripts/generate-overview.mjs')], {
            cwd: packageRoot,
            stdio: 'pipe',
        })
        const registry = JSON.parse(
            readFileSync(path.join(repositoryRoot, 'registry.json'), 'utf8')
        ) as { packages: Array<{ package: string }> }
        const staticManifest = JSON.parse(
            readFileSync(path.join(repositoryRoot, 'packages/static/package.json'), 'utf8')
        ) as { version: string }
        const overview = getOverview()

        expect(overview.packages.map(pkg => pkg.name)).toEqual(
            registry.packages.map(pkg => pkg.package)
        )
        expect(overview.packages.find(pkg => pkg.name === '@solar-icons/static')?.version).toBe(
            staticManifest.version
        )
        expect(formatPackageVersion(staticManifest.version)).toBe(`v${staticManifest.version}`)
        expect(formatPackageVersion('unknown')).toBe('n/a')
    })
})
