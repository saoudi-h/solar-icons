import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const contentDir = path.join(appRoot, 'content/docs')

type Estree = {
    type: string
    [key: string]: unknown
}

/**
 * Rewrites the internal `/docs/…` links of a translated page.
 *
 * A translator writes the same link the English page has. When the target is
 * translated too, the link gains the locale prefix; when it is not, it keeps
 * pointing at English, which is the only version that exists. Doing it here
 * rather than by hand means a link can never point at a missing page, and
 * translating a page later needs no edit in the pages that link to it.
 *
 * Applies to every `href` attribute with a string value, which covers both
 * markdown links and MDX component props such as `<Card href="…">`.
 */
export function recmaLocalizeLinks() {
    return (tree: Estree, file: { path?: string }): void => {
        const sourcePath = file.path ?? ''
        const locale = /[/\\]content[/\\]docs[/\\]([^/\\]+)[/\\]/.exec(sourcePath)?.[1]
        if (!locale || locale === 'en') return

        visit(tree, node => {
            if (node.type !== 'JSXAttribute') return

            const name = node.name as { type?: string; name?: string } | undefined
            if (name?.name !== 'href') return

            const value = node.value as { type?: string; value?: unknown } | undefined
            if (value?.type !== 'Literal' || typeof value.value !== 'string') return

            const localized = localizeUrl(value.value, locale)
            if (localized !== value.value) value.value = localized
        })
    }
}

/** `/docs/v2/x` becomes `/fr/docs/v2/x` only when `/content/docs/fr/v2/x` exists. */
function localizeUrl(url: string, locale: string): string {
    if (!url.startsWith('/docs/')) return url

    const [pathname, ...rest] = url.split(/(?=[#?])/)
    if (!pathname) return url

    const slug = pathname.slice('/docs/'.length).replace(/\/$/, '')
    if (!slug) return url

    const target = path.join(contentDir, locale, slug)
    const exists = existsSync(`${target}.mdx`) || existsSync(path.join(target, 'index.mdx'))
    if (!exists) return url

    return `/${locale}${pathname}${rest.join('')}`
}

/** Depth-first walk over an estree subtree, without pulling in `estree-walker`. */
function visit(node: Estree, onNode: (node: Estree) => void): void {
    onNode(node)

    for (const value of Object.values(node)) {
        if (Array.isArray(value)) {
            for (const child of value) {
                if (isNode(child)) visit(child, onNode)
            }
            continue
        }
        if (isNode(value)) visit(value, onNode)
    }
}

function isNode(value: unknown): value is Estree {
    return typeof value === 'object' && value !== null && typeof (value as Estree).type === 'string'
}
