'use client'
import { useEffect, useState } from 'react'

import { glossaryFor, hasGlossary, loadGlossary } from '~/lib/glossaries'
import type { Locale } from '~/lib/i18n'

/**
 * Whether the explorer can already search in the reader's language.
 *
 * The words of a language are a separate chunk, fetched once the page runs, so
 * the first render answers with the English terms. Consumers take this flag as a
 * dependency: flipping it re-runs the search, which then finds the translated
 * words without a reload.
 */
export function useGlossaryReady(locale: Locale): boolean {
    const [ready, setReady] = useState(() => hasGlossary(locale))

    useEffect(() => {
        if (glossaryFor(locale)) {
            setReady(true)
            return
        }

        let cancelled = false
        setReady(false)
        void loadGlossary(locale).then(
            () => {
                if (!cancelled) setReady(true)
            },
            () => {
                // Keep English search available; a later visit can retry.
            },
        )

        return () => {
            cancelled = true
        }
    }, [locale])

    return ready
}
