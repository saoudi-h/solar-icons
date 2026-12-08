import type { Folder, Item, Node, Root } from 'fumadocs-core/page-tree'

/**
 * Sidebar of a locale.
 *
 * Fumadocs builds the tree of a locale with the English pages as a fallback, so
 * every entry would link to `/fr/docs/…` even when no French page exists, and
 * that URL is a 404 by design. A translated page keeps its localized URL; an
 * untranslated one points at the English page and says `[EN]`, so a reader knows
 * why the language changes on click.
 *
 * The suffix only applies to page titles, which are strings here. Folder names
 * come from `meta.json` and stay untouched until they are translated too.
 */
export function localizePageTree(tree: Root, locale: string, translatedUrls: Set<string>): Root {
    const prefix = `/${locale}`

    return {
        ...tree,
        children: tree.children.map(node => localizeNode(node, prefix, translatedUrls)),
        fallback: tree.fallback
            ? {
                  ...tree.fallback,
                  children: tree.fallback.children.map(node =>
                      localizeNode(node, prefix, translatedUrls)
                  ),
              }
            : undefined,
    }
}

function localizeNode(node: Node, prefix: string, translatedUrls: Set<string>): Node {
    if (node.type === 'page') return localizeItem(node, prefix, translatedUrls)

    if (node.type === 'folder') {
        const folder: Folder = {
            ...node,
            index: node.index ? localizeItem(node.index, prefix, translatedUrls) : undefined,
            children: node.children.map(child => localizeNode(child, prefix, translatedUrls)),
        }
        return folder
    }

    return node
}

function localizeItem(item: Item, prefix: string, translatedUrls: Set<string>): Item {
    if (translatedUrls.has(item.url)) return item

    return {
        ...item,
        url: item.url.startsWith(prefix) ? item.url.slice(prefix.length) || '/' : item.url,
        name: typeof item.name === 'string' ? `${item.name} [EN]` : item.name,
    }
}
