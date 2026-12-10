import { execFileSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { languages } from './i18n'

const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const contentRoot = path.join(appRoot, 'content/docs')

// ASCII unit separator: `execFileSync` rejects arguments containing a NUL byte.
const COMMIT_SEPARATOR = ''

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

let index: Map<string, Date> | undefined

/**
 * The last content change of every page, from one `git log` pass.
 *
 * The history is walked newest first: a rename aliases its old path to the
 * current one, so older commits on the old path date the current page, and
 * the first non-locale-move commit touching a page wins, exactly as one
 * `--follow` walk per page resolved it. One pass matters at 21 locales:
 * 1,218 pages at one `git log` each took minutes, one pass takes seconds. A
 * shallow clone yields no date at all instead of a wrong one.
 */
function buildIndex(): Map<string, Date> {
    const dates = new Map<string, Date>()
    const fallback = new Map<string, Date>()
    const alias = new Map<string, string>()
    const canonical = (repoPath: string) =>
        path.join(appRoot, repoPath.slice('apps/docs-start/'.length))

    let out: string
    try {
        out = execFileSync(
            'git',
            [
                'log',
                `--format=${COMMIT_SEPARATOR}%aI`,
                '--name-status',
                '--',
                contentRoot,
            ],
            {
                cwd: appRoot,
                encoding: 'utf8',
                stdio: ['ignore', 'pipe', 'ignore'],
                maxBuffer: 64 * 1024 * 1024,
            }
        )
    } catch {
        return dates
    }

    for (const block of out.split(COMMIT_SEPARATOR)) {
        const lines = block.split('\n').filter(Boolean)
        const authorDate = lines.shift()
        if (!authorDate) continue

        const parsed = new Date(authorDate)
        if (Number.isNaN(parsed.getTime())) continue

        for (const line of lines) {
            const [status, from, to] = line.split('\t')
            if (!status || !from) continue

            const isRename = status.startsWith('R') && !!to
            const target = isRename ? to : from
            const current = alias.get(target) ?? canonical(target)
            if (!fallback.has(current)) fallback.set(current, parsed)
            if (isRename) alias.set(from, current)
            if (dates.has(current)) continue
            if (isRename && isLocaleMove(from.replace('apps/docs-start/', ''), to!.replace('apps/docs-start/', ''))) {
                continue
            }
            if (status.startsWith('D')) continue
            dates.set(current, parsed)
        }
    }

    for (const [file, date] of fallback) {
        if (!dates.has(file)) dates.set(file, date)
    }
    return dates
}

/**
 * `lastModified` resolved from git, following renames. See `buildIndex` for
 * how the dates are picked; a page the history never touched has no date.
 */
export function lastModifiedFromGit(filePath: string): Date | undefined {
    index ??= buildIndex()
    return index.get(filePath)
}
