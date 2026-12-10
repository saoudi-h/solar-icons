/**
 * Pages a script writes at every build, for both locales at once.
 *
 * Their French version is never behind: it is produced from the same source as
 * the English one, on the spot. Asking them for `translatedFrom` would report a
 * staleness that cannot happen.
 */
const GENERATED_PAGES = new Set(['v2/community/changelog.mdx'])

/**
 * Translation freshness for the documentation.
 *
 * A translated page carries `translatedFrom` (the English commit it was made
 * from) and `reviewed` in its frontmatter, so this is a git comparison rather
 * than a guess: `git diff <sha>..HEAD -- <english page>` shows exactly what has
 * to be read again, and an unreviewed page is visibly machine translated.
 *
 * Run with `--strict` where a stale or missing translation must fail the run.
 */
import { execFileSync } from 'node:child_process'
import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const contentDir = path.join(appRoot, 'content/docs')
const defaultLocale = 'en'
const strict = process.argv.includes('--strict')

const repoRoot = execFileSync('git', ['rev-parse', '--show-toplevel'], {
    cwd: appRoot,
    encoding: 'utf8',
}).trim()

async function listPages(locale: string): Promise<string[]> {
    const pages: string[] = []

    async function walk(dir: string): Promise<void> {
        const entries = await readdir(dir, { withFileTypes: true })
        for (const entry of entries) {
            const full = path.join(dir, entry.name)
            if (entry.isDirectory()) {
                await walk(full)
                continue
            }
            if (entry.name.endsWith('.mdx')) {
                pages.push(path.relative(path.join(contentDir, locale), full))
            }
        }
    }

    try {
        await walk(path.join(contentDir, locale))
    } catch {
        return []
    }

    return pages.sort()
}

function lastCommitOf(relative: string, locale: string): string {
    const target = path.relative(repoRoot, path.join(contentDir, locale, relative))
    try {
        return execFileSync('git', ['log', '-1', '--format=%H', '--', target], {
            cwd: repoRoot,
            encoding: 'utf8',
        }).trim()
    } catch {
        return ''
    }
}

async function readFrontmatter(relative: string, locale: string): Promise<Record<string, string>> {
    const source = await readFile(path.join(contentDir, locale, relative), 'utf8')
    if (!source.startsWith('---')) return {}

    const end = source.indexOf('\n---', 3)
    if (end === -1) return {}

    const fields: Record<string, string> = {}
    for (const line of source.slice(3, end).split('\n')) {
        const match = /^([A-Za-z][\w-]*):\s*(.*)$/.exec(line)
        if (match?.[1]) fields[match[1]] = (match[2] ?? '').trim().replace(/^['"]|['"]$/g, '')
    }
    return fields
}

async function main(): Promise<void> {
    const locales = (await readdir(contentDir, { withFileTypes: true }))
        .filter(entry => entry.isDirectory())
        .map(entry => entry.name)
        .sort()

    const translatedLocales = locales.filter(locale => locale !== defaultLocale)
    const englishPages = await listPages(defaultLocale)

    console.log(`English pages: ${englishPages.length}`)

    if (translatedLocales.length === 0) {
        console.log('No translated locale yet; nothing to compare.')
        return
    }

    let problems = 0

    for (const locale of translatedLocales) {
        const pages = new Set(await listPages(locale))
        const missing: string[] = []
        const stale: string[] = []
        const unreviewed: string[] = []

        for (const relative of englishPages) {
            if (!pages.has(relative)) {
                missing.push(relative)
                continue
            }

            if (GENERATED_PAGES.has(relative)) continue

            const fields = await readFrontmatter(relative, locale)
            const from = fields.translatedFrom ?? ''
            const current = lastCommitOf(relative, defaultLocale)

            if (!from) {
                stale.push(`${relative} (no translatedFrom)`)
            } else if (current && !current.startsWith(from)) {
                stale.push(
                    `${relative} (from ${from.slice(0, 8)}, english at ${current.slice(0, 8)})`
                )
            }

            if (fields.reviewed !== 'true') unreviewed.push(relative)
        }

        problems += stale.length
        if (strict) problems += missing.length

        console.log(`\n[${locale}] translated ${pages.size}/${englishPages.length}`)
        if (stale.length > 0) {
            console.log(`  stale (${stale.length}):`)
            for (const entry of stale) console.log(`    ${entry}`)
        }
        if (missing.length > 0) {
            console.log(`  missing (${missing.length}):`)
            for (const entry of missing.slice(0, 10)) console.log(`    ${entry}`)
            if (missing.length > 10) console.log(`    … ${missing.length - 10} more`)
        }
        if (unreviewed.length > 0) {
            console.log(`  not reviewed by a speaker yet: ${unreviewed.length}`)
        }
        if (stale.length === 0 && missing.length === 0) console.log('  up to date.')
    }

    if (strict && problems > 0) {
        console.error(`\n${problems} translation problem(s).`)
        process.exitCode = 1
    }
}

await main()
