import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const repositoryRoot = path.resolve(packageRoot, '../..')
const registry = JSON.parse(readFileSync(path.join(repositoryRoot, 'registry.json'), 'utf8'))

function readJson(file) {
    if (!existsSync(file)) return null
    try {
        return JSON.parse(readFileSync(file, 'utf8'))
    } catch {
        return null
    }
}

function readText(file) {
    return existsSync(file) ? readFileSync(file, 'utf8') : ''
}

function packageDetails(entry) {
    const directory = entry.path ?? ''
    const manifest = directory
        ? readJson(path.join(repositoryRoot, directory, 'package.json'))
        : null
    let version = manifest?.version ?? 'unknown'
    const description = manifest?.description ?? entry.summary ?? ''

    if (entry.package === 'flutter_solar_icons') {
        version =
            readText(path.join(repositoryRoot, 'packages/flutter/pubspec.yaml')).match(
                /^version:\s*(\S+)/m
            )?.[1] ?? version
    } else if (entry.package === 'solar_icons') {
        version =
            readText(path.join(repositoryRoot, 'packages/rails/lib/solar_icons/version.rb')).match(
                /VERSION\s*=\s*["']([^"']+)["']/
            )?.[1] ?? version
    } else if (entry.package === 'SolarIcons.Blazor') {
        version =
            readText(
                path.join(
                    repositoryRoot,
                    'packages/blazor/src/SolarIcons.Blazor/SolarIcons.Blazor.csproj'
                )
            ).match(/<Version>([^<]+)<\/Version>/)?.[1] ?? version
    }

    return {
        name: entry.package,
        version,
        description,
        directory,
    }
}

const packages = registry.packages.map(packageDetails)
const output = path.join(packageRoot, 'dist', 'overview.json')
mkdirSync(path.dirname(output), { recursive: true })
writeFileSync(output, `${JSON.stringify(packages, null, 2)}\n`)
console.log(`Embedded ${packages.length} public packages in ${path.relative(packageRoot, output)}.`)
