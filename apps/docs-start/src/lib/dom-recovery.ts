/**
 * Page translation and DOM-rewriting extensions replace text nodes and
 * re-create elements while React still references the originals. The next
 * commit then inserts or removes against a parent that no longer owns the
 * node, the DOM raises `NotFoundError` mid-commit, and React drops the tree.
 *
 * The guards below repair the mismatch instead of throwing, and keep a
 * bounded record of every repair so the cause stays observable.
 */

import { reportError } from '~/utils/error-tracking'

export type DomRecoveryOperation = 'insertBefore' | 'removeChild' | 'replaceChild'

export interface DomRecoveryAnomaly {
    operation: DomRecoveryOperation
    /** The parent React expected the node to belong to. */
    parent: string
    /** The node React tried to insert or remove. */
    node: string
    /** The parent that actually owned the node, when it had one. */
    owner?: string
}

export interface DomRecoveryState {
    anomalies: DomRecoveryAnomaly[]
    installed: boolean
}

const MAX_ANOMALIES = 20
const MAX_REPORTS = 3
const SNIPPET_LENGTH = 80
const TEXT_NODE = 3
const ELEMENT_NODE = 1

type RecoveryScope = Window & typeof globalThis & { __solarDomRecovery?: DomRecoveryState }

function describeNode(node: Node | null): string {
    if (!node) return 'null'
    if (node.nodeType === TEXT_NODE) {
        const text = (node.textContent ?? '').trim().slice(0, SNIPPET_LENGTH)
        return text ? `#text(${JSON.stringify(text)})` : '#text'
    }
    if (node.nodeType !== ELEMENT_NODE) return node.nodeName

    const element = node as Element
    const className =
        typeof element.className === 'string' ? element.className.trim().split(/\s+/)[0] : undefined
    const tag = element.tagName.toLowerCase()
    return className ? `<${tag} class="${className}">` : `<${tag}>`
}

function describeAnomaly(
    operation: DomRecoveryOperation,
    parent: Node,
    node: Node
): DomRecoveryAnomaly {
    const owner = node.parentNode
    const anomaly = { operation, parent: describeNode(parent), node: describeNode(node) }
    return owner ? { ...anomaly, owner: describeNode(owner) } : anomaly
}

function getState(scope: RecoveryScope): DomRecoveryState {
    const existing = scope.__solarDomRecovery
    if (existing) return existing

    const created: DomRecoveryState = { anomalies: [], installed: false }
    scope.__solarDomRecovery = created
    return created
}

function record(scope: RecoveryScope, anomaly: DomRecoveryAnomaly): void {
    const state = getState(scope)
    state.anomalies.push(anomaly)
    if (state.anomalies.length > MAX_ANOMALIES) state.anomalies.shift()

    scope.dispatchEvent(new scope.CustomEvent('solar:dom-recovery', { detail: anomaly }))
    if (import.meta.env.DEV) console.warn('[dom-recovery] repaired', anomaly)

    // A translated page can repair dozens of nodes, so report the first few and
    // leave the full list on `window.__solarDomRecovery` for a support request.
    if (state.anomalies.length <= MAX_REPORTS) {
        reportError(
            new Error(
                `[dom-recovery] ${anomaly.operation}: ${anomaly.node} was not a child of ${anomaly.parent}`
            )
        )
    }
}

/**
 * Install the guards once per document. Call it before hydration so the first
 * commit is already covered.
 */
export function installDomRecovery(scope?: RecoveryScope): void {
    // The server imports this module too, and has no window to guard.
    if (!scope && typeof window === 'undefined') return

    const target = scope ?? (window as RecoveryScope)
    const state = getState(target)
    if (state.installed) return
    state.installed = true

    const prototype = target.Node.prototype
    const removeChild = prototype.removeChild
    const insertBefore = prototype.insertBefore
    const replaceChild = prototype.replaceChild

    prototype.removeChild = function removeChildSafely<T extends Node>(this: Node, child: T): T {
        if (child.parentNode !== this) {
            record(target, describeAnomaly('removeChild', this, child))
            const owner = child.parentNode
            if (owner) removeChild.call(owner, child)
            return child
        }
        return removeChild.call(this, child) as T
    }

    prototype.insertBefore = function insertBeforeSafely<T extends Node>(
        this: Node,
        node: T,
        reference: Node | null
    ): T {
        if (reference && reference.parentNode !== this) {
            record(target, describeAnomaly('insertBefore', this, reference))
            return this.appendChild(node)
        }
        return insertBefore.call(this, node, reference) as T
    }

    prototype.replaceChild = function replaceChildSafely<T extends Node>(
        this: Node,
        node: Node,
        child: T
    ): T {
        if (child.parentNode !== this) {
            record(target, describeAnomaly('replaceChild', this, child))
            const owner = child.parentNode
            if (owner) removeChild.call(owner, child)
            this.appendChild(node)
            return child
        }
        return replaceChild.call(this, node, child) as T
    }
}
