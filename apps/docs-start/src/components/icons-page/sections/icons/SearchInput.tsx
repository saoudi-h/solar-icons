'use client'
import NumberFlow from '@number-flow/react'
import { CloseIcon } from '@solar-icons/react/linear/close'
import { MinimalisticMagnifierIcon } from '@solar-icons/react/linear/minimalistic-magnifier'
import { useAtomValue, useSetAtom } from 'jotai'
import { useRef } from 'react'

import { Input } from '~/components/ui/input'
import { useSiteLocale } from '~/lib/use-site-locale'
import { cn } from '~/lib/utils'

import { useIconsCopy } from '../../copy'
import { sketchIdsAtom } from './context'
import { SketchSearch } from './SketchSearch'
import { CONTROL_FOCUS, CONTROL_SURFACE } from './surface'

interface SearchInputProps {
    disabled?: boolean
    value: string
    onChange: (value: string) => void
    count: number
    className?: string
    placeholder?: string
}

export const SearchInput: React.FC<SearchInputProps> = ({
    value,
    disabled,
    onChange,
    count,
    className,
    placeholder,
}) => {
    const copy = useIconsCopy(useSiteLocale()).search
    const inputRef = useRef<HTMLInputElement>(null)
    const setSketchIds = useSetAtom(sketchIdsAtom)
    const sketchActive = useAtomValue(sketchIdsAtom) !== null
    const showClear = Boolean(value) || sketchActive

    return (
        <div className={cn('relative flex h-10 min-w-0 items-center', className)}>
            <MinimalisticMagnifierIcon
                className="
                  pointer-events-none absolute top-1/2 left-2.5 z-10 size-4 -translate-y-1/2
                  text-muted-foreground
                "
                isolated
            />
            <Input
                ref={inputRef}
                type="search"
                disabled={disabled}
                aria-label={copy.label}
                placeholder={placeholder ?? copy.placeholder}
                value={value}
                onChange={e => onChange(e.target.value)}
                className="
                  h-10 w-full rounded-lg border-0 border-none! bg-foreground/[0.06] pe-[7rem] ps-9
                  text-sm shadow-none
                  focus-visible:ring-2 focus-visible:ring-primary/70
                  dark:bg-foreground/[0.07]
                  placeholder:text-muted-foreground
                  [&::-webkit-search-cancel-button]:appearance-none
                "
            />
            <div className="absolute top-1/2 right-2 z-10 flex -translate-y-1/2 items-center gap-1">
                {/* The second search mode lives in the field: draw instead of typing. */}
                <SketchSearch
                    disabled={disabled}
                    triggerClassName="size-7 rounded-md"
                    iconClassName="size-3.5"
                />
                {/* An active search, typed or drawn, always shows its way out:
                    drawn results leave the field empty, so a hover-only clear
                    tied to the text would trap touch users in the results. */}
                {showClear && (
                    <button
                        type="button"
                        disabled={disabled}
                        aria-label={copy.clear}
                        onClick={() => {
                            onChange('')
                            setSketchIds(null)
                            inputRef.current?.focus()
                        }}
                        className={cn(
                            `
                              flex size-7 items-center justify-center rounded-md
                              text-foreground/60 transition-colors hover:text-foreground
                            `,
                            CONTROL_SURFACE,
                            CONTROL_FOCUS
                        )}>
                        <CloseIcon className="size-3.5" isolated />
                    </button>
                )}
                <span
                    aria-label={copy.count(count)}
                    className="pointer-events-none font-mono text-xs text-foreground/60 tabular-nums">
                    <NumberFlow
                        locales={copy.countLocale}
                        value={count}
                        format={{ minimumIntegerDigits: 1 }}
                    />
                </span>
            </div>
        </div>
    )
}
