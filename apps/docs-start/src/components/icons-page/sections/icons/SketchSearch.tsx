'use client'
import { CloseIcon } from '@solar-icons/react/linear/close'
import { EraserIcon } from '@solar-icons/react/linear/eraser'
import { PenIcon } from '@solar-icons/react/linear/pen'
import { RestartIcon } from '@solar-icons/react/linear/restart'
import { UndoLeftIcon } from '@solar-icons/react/linear/undo-left'
import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import { useEffect, useRef, useState, type RefObject } from 'react'

import { Tooltip, TooltipContent, TooltipTrigger } from '~/components/ui/tooltip'
import { useMediaQuery } from '~/hooks/use-media-query'
import { useSiteLocale } from '~/lib/use-site-locale'
import { cn } from '~/lib/utils'

import { useIconsCopy } from '../../copy'
import {
    sketchIdsAtom,
    sketchPanelOpenAtom,
    sketchStrokesAtom,
    useSearchKeyword,
    useSelectedIconName,
    useViewModeURL,
} from './context'
import { loadSketchIndex, searchByStrokes, type SketchStroke } from './sketch-search'
import { CONTROL_FOCUS, CONTROL_SURFACE } from './surface'

type Point = readonly [number, number]

const RESULT_LIMIT = 24
// Points closer than this (in the 0..100 drawing square) add no shape.
const MIN_POINT_GAP = 1.2

interface SketchSearchProps {
    disabled?: boolean
    /** Trigger classes; the search field passes its own compact sizing. */
    triggerClassName?: string
    iconClassName?: string
}

/**
 * Icon-only button with the shared hover tooltip, like the filter bar buttons.
 * The accessible name is the same label the tooltip shows after a hover pause.
 */
const IconButtonWithTooltip: React.FC<{
    label: string
    disabled?: boolean
    ariaExpanded?: boolean
    onClick?: () => void
    className?: string
    children: React.ReactNode
}> = ({ label, disabled, ariaExpanded, onClick, className, children }) => (
    <Tooltip>
        <TooltipTrigger asChild>
            <button
                type="button"
                aria-label={label}
                aria-expanded={ariaExpanded}
                disabled={disabled}
                data-vaul-no-drag
                onClick={onClick}
                className={className}>
                {children}
            </button>
        </TooltipTrigger>
        <TooltipContent>
            <p>{label}</p>
        </TooltipContent>
    </Tooltip>
)

/**
 * Draw-to-search trigger, inside the search field.
 *
 * It toggles the drawing surface and stays tinted while drawing search is
 * active, so the field shows its second mode. Opening the surface is also the
 * moment the engine and the Linear sketch index download, so `/icons` pays
 * nothing for the feature until then.
 */
export const SketchSearch: React.FC<SketchSearchProps> = ({
    disabled,
    triggerClassName,
    iconClassName,
}) => {
    const copy = useIconsCopy(useSiteLocale()).sketch
    const open = useAtomValue(sketchPanelOpenAtom)
    const setOpen = useSetAtom(sketchPanelOpenAtom)
    const active = useAtomValue(sketchIdsAtom) !== null
    return (
        <IconButtonWithTooltip
            label={copy.button}
            disabled={disabled}
            ariaExpanded={open}
            onClick={() => setOpen(!open)}
            className={cn(
                `
                  flex size-10 shrink-0 items-center justify-center rounded-lg
                  text-muted-foreground transition-colors hover:text-foreground
                `,
                CONTROL_SURFACE,
                CONTROL_FOCUS,
                (open || active) && 'bg-primary/15 text-primary hover:text-primary',
                triggerClassName
            )}>
            <PenIcon className={iconClassName ?? 'size-4'} isolated aria-hidden="true" />
        </IconButtonWithTooltip>
    )
}

const CHIP = cn(
    `
      flex size-6 items-center justify-center rounded-md bg-popover/85 text-muted-foreground
      shadow-sm transition-colors hover:text-foreground disabled:pointer-events-none
      disabled:opacity-40
    `,
    CONTROL_FOCUS
)

/**
 * Drawing state and pointer handling for one mounted surface.
 *
 * Strokes and results live in atoms shared by the desktop sidebar zone and
 * the mobile strip, so either mount can take over mid-sketch. Each mount owns
 * its surface ref and search timer. Matches go to `sketchIdsAtom` for the
 * explorer grid itself — virtualization, styling and selection included.
 * Starting to draw replaces the text query; typing or resetting leaves
 * drawing mode.
 */
function useSketchSurface() {
    const iconsCopy = useIconsCopy(useSiteLocale())
    const copy = iconsCopy.sketch
    const open = useAtomValue(sketchPanelOpenAtom)
    const setOpen = useSetAtom(sketchPanelOpenAtom)
    const [sketchIds, setSketchIds] = useAtom(sketchIdsAtom)
    const [strokes, setStrokes] = useAtom(sketchStrokesAtom)
    const active = sketchIds !== null && sketchIds.length > 0
    const [, setKeyword] = useSearchKeyword()
    const [viewMode, setViewMode] = useViewModeURL()
    const [ready, setReady] = useState(false)
    const [failed, setFailed] = useState(false)
    const surfaceRef = useRef<HTMLDivElement>(null)
    const drawingRef = useRef(false)
    const searchTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
    const strokesRef = useRef<SketchStroke[]>([])
    strokesRef.current = strokes
    const activeRef = useRef(active)
    activeRef.current = active

    // The engine and index load on the first opening, then stay cached.
    useEffect(() => {
        if (!open || ready || failed) return
        let cancelled = false
        loadSketchIndex()
            .then(() => {
                if (!cancelled) setReady(true)
            })
            .catch(() => {
                if (!cancelled) setFailed(true)
            })
        return () => {
            cancelled = true
        }
    }, [open, ready, failed])

    useEffect(
        () => () => {
            if (searchTimer.current) clearTimeout(searchTimer.current)
        },
        []
    )

    const runSearch = (next: SketchStroke[]) => {
        if (searchTimer.current) clearTimeout(searchTimer.current)
        searchTimer.current = setTimeout(() => {
            void searchByStrokes(next, RESULT_LIMIT)
                .then(matches => {
                    const wasActive = activeRef.current
                    setSketchIds(matches.map(match => match.id))
                    if (!wasActive && matches.length) {
                        // Entering drawing mode replaces the text query and
                        // keeps the ranked order the flat view preserves.
                        setKeyword('')
                        if (viewMode === 'grouped') setViewMode('flat')
                    }
                })
                .catch(() => setSketchIds(null))
        }, 120)
    }

    const toPoint = (event: React.PointerEvent): Point => {
        const rect = surfaceRef.current?.getBoundingClientRect()
        if (!rect) return [0, 0]
        const clamp = (value: number) => Math.min(100, Math.max(0, value))
        return [
            clamp(((event.clientX - rect.left) / rect.width) * 100),
            clamp(((event.clientY - rect.top) / rect.height) * 100),
        ]
    }

    const onPointerDown = (event: React.PointerEvent) => {
        if (!ready || event.button > 0) return
        event.currentTarget.setPointerCapture(event.pointerId)
        drawingRef.current = true
        const next = [...strokesRef.current, [toPoint(event)]]
        setStrokes(next)
    }

    const onPointerMove = (event: React.PointerEvent) => {
        if (!drawingRef.current) return
        const point = toPoint(event)
        const current = strokesRef.current[strokesRef.current.length - 1]
        const last = current?.[current.length - 1]
        if (last && Math.hypot(point[0] - last[0], point[1] - last[1]) < MIN_POINT_GAP) return
        const next = [...strokesRef.current.slice(0, -1), [...(current ?? []), point]]
        setStrokes(next)
        runSearch(next)
    }

    const endStroke = () => {
        drawingRef.current = false
        runSearch(strokesRef.current)
    }

    const reset = (next: SketchStroke[]) => {
        setStrokes(next)
        if (next.length) runSearch(next)
        else setSketchIds(null)
    }

    return {
        copy,
        detailClose: iconsCopy.detail.close,
        strokes,
        ready,
        failed,
        surfaceRef: surfaceRef as RefObject<HTMLDivElement | null>,
        onPointerDown,
        onPointerMove,
        endStroke,
        undo: () => reset(strokesRef.current.slice(0, -1)),
        clear: () => reset([]),
        close: () => setOpen(false),
        retry: () => setFailed(false),
    }
}

/**
 * The square surface, with its controls in a row under it.
 *
 * Controls stay outside the surface on purpose: an overlay chip captures the
 * pointer and silently blocks every stroke starting under it.
 */
const SketchCanvas: React.FC<{ className?: string }> = ({ className }) => {
    const surface = useSketchSurface()
    const { copy } = surface
    return (
        <>
            <div
                ref={surface.surfaceRef}
                role="img"
                aria-label={copy.hint}
                onPointerDown={surface.onPointerDown}
                onPointerMove={surface.onPointerMove}
                onPointerUp={surface.endStroke}
                onPointerCancel={surface.endStroke}
                className={cn(
                    `
                  relative aspect-square touch-none overflow-hidden rounded-xl
                  bg-foreground/[0.04] select-none dark:bg-foreground/[0.05]
                `,
                    !surface.ready && 'pointer-events-none opacity-60',
                    className
                )}>
                <svg
                    viewBox="0 0 100 100"
                    className="absolute inset-0 size-full"
                    aria-hidden="true">
                    {surface.strokes.map((stroke, index) => (
                        <polyline
                            key={index}
                            points={stroke.map(([x, y]) => `${x},${y}`).join(' ')}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={3}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            vectorEffect="non-scaling-stroke"
                        />
                    ))}
                </svg>
                {!surface.strokes.length && (
                    <p className="pointer-events-none absolute inset-0 flex items-center justify-center px-4 text-center text-xs text-muted-foreground">
                        {surface.failed ? copy.error : surface.ready ? copy.hint : copy.loading}
                    </p>
                )}
            </div>
            <div className="flex items-center gap-1 pt-1.5">
                {surface.failed && (
                    <IconButtonWithTooltip
                        label={copy.retry}
                        onClick={surface.retry}
                        className={cn(CHIP, 'mr-auto')}>
                        <RestartIcon className="size-3.5" isolated aria-hidden="true" />
                    </IconButtonWithTooltip>
                )}
                <IconButtonWithTooltip
                    label={copy.undo}
                    disabled={!surface.strokes.length}
                    onClick={surface.undo}
                    className={CHIP}>
                    <UndoLeftIcon className="size-3.5" isolated aria-hidden="true" />
                </IconButtonWithTooltip>
                <IconButtonWithTooltip
                    label={copy.clear}
                    disabled={!surface.strokes.length}
                    onClick={surface.clear}
                    className={CHIP}>
                    <EraserIcon className="size-3.5" isolated aria-hidden="true" />
                </IconButtonWithTooltip>
                <IconButtonWithTooltip
                    label={surface.detailClose}
                    onClick={surface.close}
                    className={CHIP}>
                    <CloseIcon className="size-3.5" isolated aria-hidden="true" />
                </IconButtonWithTooltip>
            </div>
        </>
    )
}

/**
 * Desktop drawing zone, at the top of the category sidebar.
 *
 * Opening it pushes only the category list down inside its own scroll area:
 * the grid keeps its width and height, so no icon moves. Closed, it takes no
 * space at all.
 */
export const SketchZone: React.FC = () => {
    const open = useAtomValue(sketchPanelOpenAtom)
    if (!open) return null
    return (
        <div data-slot="sketch-zone" className="hidden shrink-0 p-2.5 md:block">
            <SketchCanvas className="w-full" />
        </div>
    )
}

/**
 * Mobile drawing strip, in the page flow above the grid.
 *
 * The sidebar is hidden below `md`, so the square sits bare in the flow:
 * opening it takes height from the grid without covering any result, and
 * closing it gives the height back while keeping the results applied.
 */
export const SketchStrip: React.FC = () => {
    const open = useAtomValue(sketchPanelOpenAtom)
    const setOpen = useSetAtom(sketchPanelOpenAtom)
    const [selected] = useSelectedIconName()
    const desktop = useMediaQuery('(min-width: 48rem)')
    const previous = useRef(selected)
    useEffect(() => {
        const changed = previous.current !== selected
        previous.current = selected
        // On mobile the detail sheet opens below the grid: strip and sheet
        // together leave almost no room for icons. A new selection closes the
        // strip (results stay applied; reopening continues the same strokes).
        // Opening the strip while a detail is already shown does not close it.
        if (open && changed && selected && !desktop) setOpen(false)
    }, [open, selected, desktop, setOpen])
    if (!open) return null
    return (
        <div data-slot="sketch-panel" className="w-44 md:hidden">
            <SketchCanvas className="w-full" />
        </div>
    )
}
