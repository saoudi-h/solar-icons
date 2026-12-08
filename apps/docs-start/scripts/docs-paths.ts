import { existsSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

/** English is the source locale and has no URL prefix. */
const defaultLocale = 'en'

/**
 * Every MDX file of the docs collection, as URL paths. Fumadocs maps
 * `v2/index.mdx` to `/docs/v2` and `v2/packages/react.mdx` to
 * `/docs/v2/packages/react`.
 *
 * `dir` is a locale folder (`content/docs/en`), not `content/docs`: the locale
 * is a URL prefix, not part of the page path, so it must not leak into the
 * collected paths.
 */
export function collectDocsPaths(
    dir: string = path.join(appRoot, 'content', 'docs', defaultLocale),
    prefix = ''
): string[] {
    if (!existsSync(dir)) return []

    const paths: string[] = []

    for (const entry of readdirSync(dir, { withFileTypes: true })) {
        if (entry.isDirectory()) {
            paths.push(...collectDocsPaths(path.join(dir, entry.name), `${prefix}${entry.name}/`))
            continue
        }

        if (!entry.name.endsWith('.mdx')) continue

        const withoutExtension = entry.name.slice(0, -'.mdx'.length)
        const url = `${prefix}${withoutExtension}`.replace(/(^|\/)index$/, '$1').replace(/\/$/, '')
        paths.push(url)
    }

    return paths.sort()
}
