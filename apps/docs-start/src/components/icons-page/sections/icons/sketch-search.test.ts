import { createIndex, match } from 'sketch-svg-match'
import { describe, expect, it } from 'vitest'

import { rankByStrokes } from './sketch-search'

const fixture = {
    add: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="black" stroke-width="1.5" stroke-linecap="round"/></svg>',
    minus: '<svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14" stroke="black" stroke-width="1.5" stroke-linecap="round"/></svg>',
    circle: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="black" stroke-width="1.5"/></svg>',
    'arrow-right':
        '<svg viewBox="0 0 24 24" fill="none"><path d="M4 12h15m-6-6 6 6-6 6" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
}

describe('rankByStrokes', () => {
    const index = createIndex(fixture)

    it('ranks a drawn plus first', () => {
        const results = rankByStrokes(
            match,
            index,
            [
                [
                    [50, 15],
                    [50, 85],
                ],
                [
                    [15, 50],
                    [85, 50],
                ],
            ],
            2
        )
        expect(results[0]?.id).toBe('add')
        expect(results).toHaveLength(2)
    })

    it('returns nothing for empty or single-point strokes', () => {
        expect(rankByStrokes(match, index, [])).toEqual([])
        expect(rankByStrokes(match, index, [[[50, 50]]])).toEqual([])
    })
})
