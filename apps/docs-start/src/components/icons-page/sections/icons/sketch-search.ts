import type {
    BinaryInput,
    MatchOptions,
    MatchQuery,
    SketchIndex,
    SketchMatch,
} from 'sketch-svg-match'

import sketchIndexFile from '~/generated/sketch-index-file.json'

/**
 * Lazy bridge to sketch-svg-match (pinned exact in package.json).
 *
 * The engine and the binary index are downloaded only when the visitor opens
 * the drawing surface, never as part of the initial /icons payload. Keeping
 * every call behind this module absorbs upstream API changes in one place.
 */
export type SketchStroke = readonly (readonly [number, number])[]

/** The engine surface this module uses; the full module loads lazily at runtime. */
interface SketchEngine {
    match: (
        index: SketchIndex | readonly SketchIndex[],
        query: MatchQuery,
        options?: MatchOptions
    ) => SketchMatch[]
    deserializeIndex: (input: BinaryInput) => SketchIndex
    isSketchIndexBuffer: (input: BinaryInput) => boolean
}

let indexPromise: Promise<SketchIndex> | null = null
let enginePromise: Promise<SketchEngine> | null = null

function loadEngine(): Promise<SketchEngine> {
    enginePromise ??= import('sketch-svg-match').catch(error => {
        enginePromise = null
        throw error
    })
    return enginePromise
}

/** Load (once) the Linear index generated at build time by generate-icon-catalog.ts. */
export function loadSketchIndex(): Promise<SketchIndex> {
    indexPromise ??= (async () => {
        const [{ deserializeIndex, isSketchIndexBuffer }, buffer] = await Promise.all([
            loadEngine(),
            fetch(`/data/${sketchIndexFile.file}`).then(async response => {
                if (!response.ok)
                    throw new Error(`Sketch index request failed (${response.status})`)
                return response.arrayBuffer()
            }),
        ])
        if (!isSketchIndexBuffer(buffer)) throw new Error('Invalid sketch index')
        return deserializeIndex(buffer)
    })().catch(error => {
        indexPromise = null
        throw error
    })
    return indexPromise
}

/**
 * Rank catalogue icons against freehand strokes in a 0..100 square.
 * Pure glue over the engine matcher, so tests can pass a fixture index.
 */
export function rankByStrokes(
    match: SketchEngine['match'],
    index: SketchIndex,
    strokes: readonly SketchStroke[],
    limit = 24
): SketchMatch[] {
    const usable = strokes.filter(stroke => stroke.length > 1)
    if (!usable.length) return []
    return match(index, usable, { limit })
}

/** Load the engine and index on first use, then rank the strokes. */
export async function searchByStrokes(
    strokes: readonly SketchStroke[],
    limit = 24
): Promise<SketchMatch[]> {
    const usable = strokes.filter(stroke => stroke.length > 1)
    if (!usable.length) return []
    const [engine, index] = await Promise.all([loadEngine(), loadSketchIndex()])
    return rankByStrokes(engine.match, index, usable, limit)
}
