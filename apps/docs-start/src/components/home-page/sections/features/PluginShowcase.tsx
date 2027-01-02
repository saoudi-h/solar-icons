'use client'

import { AlbumIcon } from '@solar-icons/react/dynamic/album'
import { BellIcon } from '@solar-icons/react/dynamic/bell'
import { BoltIcon } from '@solar-icons/react/dynamic/bolt'
import { CameraIcon } from '@solar-icons/react/dynamic/camera'
import { CloudIcon } from '@solar-icons/react/dynamic/cloud'
import { FolderIcon } from '@solar-icons/react/dynamic/folder'
import { HeadphonesRoundIcon } from '@solar-icons/react/dynamic/headphones-round'
import { KeyIcon } from '@solar-icons/react/dynamic/key'
import { LeafIcon } from '@solar-icons/react/dynamic/leaf'
import { LightbulbIcon } from '@solar-icons/react/dynamic/lightbulb'
import { LockIcon } from '@solar-icons/react/dynamic/lock'
import { MoonIcon } from '@solar-icons/react/dynamic/moon'
import { MusicNoteIcon } from '@solar-icons/react/dynamic/music-note'
import { PaletteRoundIcon } from '@solar-icons/react/dynamic/palette-round'
import { PenIcon } from '@solar-icons/react/dynamic/pen'
import { RulerIcon } from '@solar-icons/react/dynamic/ruler'
import { SettingsIcon } from '@solar-icons/react/dynamic/settings'
import { ShieldCheckIcon } from '@solar-icons/react/dynamic/shield-check'
import { StarIcon } from '@solar-icons/react/dynamic/star'
import { SunIcon } from '@solar-icons/react/dynamic/sun'
import { MagnifierIcon } from '@solar-icons/react/linear/magnifier'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { useSiteLocale } from '~/lib/use-site-locale'
import { cn } from '~/lib/utils'

import { useHomeCopy } from '../../copy'

const searches = [
    {
        query: 'security',
        icons: [ShieldCheckIcon, LockIcon, KeyIcon, SettingsIcon, FolderIcon],
    },
    {
        query: 'weather',
        icons: [SunIcon, CloudIcon, MoonIcon, BoltIcon, LeafIcon],
    },
    {
        query: 'audio',
        icons: [HeadphonesRoundIcon, MusicNoteIcon, AlbumIcon, BellIcon, StarIcon],
    },
    {
        query: 'design',
        icons: [PaletteRoundIcon, PenIcon, RulerIcon, CameraIcon, LightbulbIcon],
    },
] as const

/** The plugin in one gesture: type a word, get the icons. Static when motion is reduced. */
export function PluginShowcase() {
    const ref = useRef<HTMLDivElement>(null)
    const inView = useInView(ref, { once: true, margin: '-80px' })
    const reduceMotion = useReducedMotion()
    const [index, setIndex] = useState(0)
    const [length, setLength] = useState<number>(searches[0].query.length)
    const animate = inView && !reduceMotion

    useEffect(() => {
        if (!animate) return
        let cancelled = false
        const timers: ReturnType<typeof setTimeout>[] = []
        const wait = (ms: number) =>
            new Promise<void>(resolve => timers.push(setTimeout(resolve, ms)))

        void (async () => {
            let current = 0
            while (!cancelled) {
                const word = searches[current]?.query ?? ''
                setIndex(current)
                for (let n = 1; n <= word.length && !cancelled; n++) {
                    setLength(n)
                    await wait(110)
                }
                await wait(2400)
                for (let n = word.length - 1; n >= 0 && !cancelled; n--) {
                    setLength(n)
                    await wait(45)
                }
                await wait(300)
                current = (current + 1) % searches.length
            }
        })()

        return () => {
            cancelled = true
            timers.forEach(clearTimeout)
        }
    }, [animate])

    const copy = useHomeCopy(useSiteLocale()).features
    const { query, icons } = searches[index] ?? searches[0]
    const typed = query.slice(0, length)

    return (
        <div
            ref={ref}
            role="img"
            aria-label={copy.pluginPreview}
            className="mt-auto flex min-h-56 w-full flex-1 flex-col items-center justify-center gap-5 py-2">
            <div className="flex h-12 w-full max-w-md items-center gap-3 rounded-2xl bg-background px-4 shadow-sm ring-1 ring-foreground/8">
                <MagnifierIcon aria-hidden size={18} className="shrink-0 text-muted-foreground" />
                <span aria-hidden className="text-base text-foreground">
                    {typed || <span className="text-muted-foreground">{copy.pluginSearch}</span>}
                    {typed && (
                        <span className="ms-px inline-block h-4 w-px translate-y-0.5 bg-primary motion-safe:animate-pulse" />
                    )}
                </span>
            </div>
            <div aria-hidden className="flex h-16 items-center justify-center gap-2.5 sm:gap-3">
                <AnimatePresence mode="popLayout">
                    {length >= 3 &&
                        icons.map((Icon, position) => {
                            const isCenter = position === 2
                            const isEdge = position === 0 || position === 4
                            return (
                                <motion.span
                                    key={`${index}-${position}`}
                                    initial={{ opacity: 0, y: 8, scale: 0.9 }}
                                    animate={{
                                        opacity: isEdge ? 0.72 : 1,
                                        y: isCenter ? -2 : 0,
                                        scale: isCenter ? 1.06 : isEdge ? 0.94 : 1,
                                    }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{
                                        duration: 0.25,
                                        delay: position * 0.05,
                                        ease: [0.23, 1, 0.32, 1],
                                    }}
                                    className={cn(
                                        `
                                          flex size-13 items-center justify-center rounded-2xl
                                          bg-background shadow-sm ring-1
                                          sm:size-16
                                        `,
                                        isCenter
                                            ? 'text-primary shadow-md ring-primary/25'
                                            : 'text-foreground ring-foreground/8'
                                    )}>
                                    <Icon weight="LineDuotone" size={30} color="currentColor" />
                                </motion.span>
                            )
                        })}
                </AnimatePresence>
            </div>
        </div>
    )
}
