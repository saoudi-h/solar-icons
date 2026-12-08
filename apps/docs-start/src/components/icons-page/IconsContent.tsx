'use client'
import { catalogStats } from '~generated/utils'

import { NoiseSvg } from '~/components/ui/noise-svg'
import { numberLocales } from '~/lib/i18n'
import { useSiteLocale } from '~/lib/use-site-locale'

import { useIconsCopy } from './copy'
import { IconShowcase } from './sections/icons'

export function IconsContent() {
    const locale = useSiteLocale()
    const copy = useIconsCopy(locale)

    return (
        // `flex-1` (in a flex-col parent — the HomeLayout) plus
        // `overflow-hidden` pins the page to exactly its parent
        // height — no page-level scroll. The two scrollable
        // frames (categories sidebar + icon grid) handle their
        // own scrolling inside this fixed box. The bottom
        // `<IconDetail>` is also rendered inside this fixed box
        // and reports its height to the grid, which subtracts
        // it from its measured height so the grid + sidebar
        // shrink by the exact amount the panel needs (see
        // DOCS-UI-02). Below the fold is empty padding only,
        // never content.
        <main
            className="
              relative flex w-full flex-1 flex-col justify-start gap-9 overflow-hidden bg-background
              p-4 text-center
              md:gap-12 md:px-6 md:py-[34px]
              lg:px-10
            ">
            <h1 className="sr-only">
                {copy.heading(
                    catalogStats.iconCount.toLocaleString(numberLocales[locale]),
                    catalogStats.styleCount
                )}
            </h1>
            <div
                className={`
                  relative flex w-full max-w-[96rem] flex-1 flex-col items-center self-center
                `}>
                <div
                    className={`
                      absolute inset-0 overflow-hidden
                      rounded-2xl bg-default-100 px-3 py-12
                      md:rounded-3xl md:px-4
                    `}>
                    <NoiseSvg
                        className={`pointer-events-none absolute inset-0 size-full opacity-30`}
                    />
                    <div
                        className={`
                          absolute top-0 left-1/3 size-1/2 -translate-1/2 rounded-full
                          bg-linear-to-b from-primary/80 to-transparent blur-3xl
                        `}></div>
                    <div
                        className={`
                          absolute top-0 left-2/3 size-1/3 -translate-1/2 rounded-full
                          bg-linear-to-b from-red-400/50 to-transparent blur-3xl
                        `}></div>
                    <div
                        className="absolute inset-0"
                        style={{
                            background:
                                'radial-gradient(circle at 50% -60%, transparent 0%, hsla(var(--accent)/0.5) 50%, hsla(var(--background)/0.8) 100%)',
                        }}
                    />
                    <div
                        className={`absolute top-0 left-1/2 size-[300%] -translate-1/2`}
                        style={{
                            background:
                                'radial-gradient(circle at 50% 0%, transparent 0%, hsl(var(--background)/0.3) 50%, hsl(var(--background)/0.3) 100%)',
                        }}
                    />
                </div>
                <IconShowcase />
            </div>
        </main>
    )
}
