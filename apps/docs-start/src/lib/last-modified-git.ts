import { execFileSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { languages } from './i18n'

const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const cache = new Map<string, Date | undefined>()

// ASCII unit separator: `execFileSync` rejects arguments containing a NUL byte.
const COMMIT_SEPARATOR = '\u001f'

/**
 * True when `to` is `from` with one known locale segment inserted.
 *
 * Moving `docs/x.mdx` to `docs/en/x.mdx` holds no content change, so that commit
 * must not count as a modification. Every other rename (a page moved to another
 * package, a page renamed in place) does count, because Fumadocs computed the
 * published dates that way and moving the pages must keep them untouched.
 */
function isLocaleMove(from: string, to: string): boolean {
    const fromParts = from.split('/')
    const toParts = to.split('/')
    if (toParts.length !== fromParts.length + 1) return false

    const index = toParts.findIndex((part, position) => part !== fromParts[position])
    if (index === -1) return false

    const locale = toParts[index]
    if (!locale || !(languages as readonly string[]).includes(locale)) return false

    return toParts.slice(index + 1).join('/') === fromParts.slice(index).join('/')
}

/**
 * `lastModified` resolved from git, following renames.
 *
 * Fumadocs dates a page with the newest commit that touched its path, so moving
 * the pages into `content/docs/en/` would reset all 57 dates to the move.
 * `--follow` keeps the history, and the locale move itself is skipped. A shallow
 * clone yields no date at all instead of a wrong one.
 */
export function lastModifiedFromGit(filePath: string): Date | undefined {
    if (cache.has(filePath)) return cache.get(filePath)

    let date: Date | undefined
    let oldest: Date | undefined
    try {
        const out = execFileSync(
            'git',
            ['log', '--follow', `--format=${COMMIT_SEPARATOR}%aI`, '--name-status', '--', filePath],
            {
                cwd: appRoot,
                encoding: 'utf8',
                stdio: ['ignore', 'pipe', 'ignore'],
                maxBuffer: 8 * 1024 * 1024,
            }
        )

        for (const block of out.split(COMMIT_SEPARATOR)) {
            const lines = block.split('\n').filter(Boolean)
            const authorDate = lines.shift()
            if (!authorDate) continue

            const parsed = new Date(authorDate)
            if (Number.isNaN(parsed.getTime())) continue
            oldest ??= parsed

            const localeMove = lines.some(line => {
                const [status, from, to] = line.split('\t')
                return status?.startsWith('R') === true && !!from && !!to && isLocaleMove(from, to)
            })
            if (localeMove) continue

            date = parsed
            break
        }
    } catch {
        date = undefined
    }

    date ??= oldest
    cache.set(filePath, date)
    return date
}
