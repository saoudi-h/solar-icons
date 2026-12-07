/**
 * Last content change of every documentation page, resolved from git at build
 * time and written to `src/generated/last-modified.json`.
 *
 * The collection cannot carry it: the macro API only types `lastModified` for a
 * literal `true`, and its git lookup does not follow the move into
 * `content/docs/en/`, while a route cannot resolve it on the fly because the
 * page also renders in the browser, where git does not exist.
 */
import { mkdir, readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { lastModifiedFromGit } from '../src/lib/last-modified-git'

const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const contentDir = path.join(appRoot, 'content/docs')
const outputFile = path.join(appRoot, 'src/generated/last-modified.json')

async function listPages(dir: string, prefix = ''): Promise<string[]> {
    const entries = await readdir(dir, { withFileTypes: true })
    const pages: string[] = []

    for (const entry of entries) {
        const relative = prefix ? `${prefix}/${entry.name}` : entry.name
        if (entry.isDirectory()) {
            pages.push(...(await listPages(path.join(dir, entry.name), relative)))
            continue
        }
        if (entry.name.endsWith('.mdx')) pages.push(relative)
    }

    return pages.sort()
}

const pages = await listPages(contentDir)
const dates: Record<string, string> = {}

for (const page of pages) {
    const date = lastModifiedFromGit(path.join(contentDir, page))
    if (date) dates[page] = date.toISOString()
}

await mkdir(path.dirname(outputFile), { recursive: true })
await writeFile(outputFile, `${JSON.stringify(dates, null, 4)}\n`)

console.log(`last-modified: ${Object.keys(dates).length}/${pages.length} pages`)
