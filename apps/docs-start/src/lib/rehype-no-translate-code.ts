import type { Element, Root } from 'hast'

const PROTECTED_TAGS = new Set(['pre', 'code'])

function walk(node: Root | Element, visit: (element: Element) => void): void {
    if ('tagName' in node) visit(node)

    const children = 'children' in node ? node.children : []
    for (const child of children) {
        if (child.type === 'element') walk(child, visit)
    }
}

/**
 * Code is never translated, and this makes the rule something a browser can
 * enforce instead of a promise: a translated command or identifier is simply
 * wrong, and translation is precisely what used to rewrite React's nodes.
 *
 * Registered globally so every collection and every MDX route gets it.
 */
export function rehypeNoTranslateCode() {
    return (tree: Root) => {
        walk(tree, element => {
            if (!PROTECTED_TAGS.has(element.tagName)) return
            element.properties = { ...element.properties, translate: 'no' }
        })
    }
}
