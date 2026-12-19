import { AltArrowDownIcon } from '@solar-icons/react/linear/alt-arrow-down'
import { useRouter, useRouterState } from '@tanstack/react-router'
import { useLenis } from 'lenis/react'
import { useEffect, useRef, useState, type MouseEvent } from 'react'

import { preloadHomeCopy } from '~/components/home-page/copy'
import { preloadIconsCopy } from '~/components/icons-page/copy'
import { Popover, PopoverContent, PopoverTrigger } from '~/components/ui/popover'
import { languageNames, languages, localizePath, rememberLocale, type Locale } from '~/lib/i18n'
import { Icon } from '~/lib/icons'
import { preloadSiteCopy, useSiteCopy } from '~/lib/site-copy'
import { useSiteLocale } from '~/lib/use-site-locale'
import { cn } from '~/lib/utils'

const languageFlags = {
    en: 'circle-flags:gb',
    fr: 'circle-flags:fr',
    es: 'circle-flags:es',
    'pt-br': 'circle-flags:br',
    'pt-pt': 'circle-flags:pt',
    it: 'circle-flags:it',
    id: 'circle-flags:id',
    de: 'circle-flags:de',
    nl: 'circle-flags:nl',
    pl: 'circle-flags:pl',
    ja: 'circle-flags:jp',
    zh: 'circle-flags:cn',
    'zh-tw': 'circle-flags:tw',
    ar: 'circle-flags:ae',
    ko: 'circle-flags:kr',
    ru: 'circle-flags:ru',
    hi: 'circle-flags:in',
    tr: 'circle-flags:tr',
    vi: 'circle-flags:vn',
    th: 'circle-flags:th',
    fa: 'circle-flags:ir',
    ur: 'circle-flags:pk',
} satisfies Record<Locale, string>

function LanguageFlag({ language, className }: { language: Locale; className: string }) {
    return (
        <Icon
            icon={languageFlags[language]}
            focusable="false"
            className={cn('shrink-0 rounded-full ring-1 ring-foreground/10', className)}
        />
    )
}

export function LanguageMenu({
    className,
    showLabel = false,
}: {
    className?: string
    showLabel?: boolean
}) {
    const locale = useSiteLocale()
    const href = useRouterState({ select: state => state.location.href })
    const label = useSiteCopy(locale).languageMenu.label
    const router = useRouter()
    const lenis = useLenis()
    const [open, setOpen] = useState(false)
    // Ownership token of the latest switch: a handler that is still
    // preloading stops when a newer selection, another navigation, or an
    // unmount supersedes it, instead of navigating to a stale destination.
    const switchSeq = useRef(0)
    useEffect(
        () => () => {
            switchSeq.current++
        },
        []
    )
    // The switch currently preloading, if any. Comparing only at wake time
    // is not enough: navigating away and back to the origin page would make
    // a stale switch look current again, so an intervening location
    // invalidates it as soon as it appears.
    const pendingSwitch = useRef<{ seq: number; originHref: string; target: string } | null>(null)
    useEffect(() => {
        const pending = pendingSwitch.current
        if (pending && href !== pending.originHref && href !== pending.target) {
            switchSeq.current++
            pendingSwitch.current = null
        }
    }, [href])

    // The links keep their real href for crawlers and open-in-new-tab, but a
    // plain click goes through the router like every other navigation: a
    // full document reload just to swap the path prefix made the language
    // switch feel like a page restart. The choice is also remembered, so
    // the next visit to `/` lands in the same language.
    //
    // The target locale is settled before the navigation starts, while the
    // current page stays on screen: its copy chunks and its route are
    // preloaded first, so the commit swaps the texts in place instead of
    // hiding the page behind the pending fallback. Only the language
    // changes, so the reading position is kept: `resetScroll: false` stops
    // the router from scrolling to the top, and the saved position is
    // restored once the new page has painted, because scroll restoration
    // still keys the target URL to the top. A fragment keeps the router's
    // own scroll to the anchor instead.
    const switchTo = async (event: MouseEvent, language: Locale) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)
            return
        event.preventDefault()
        rememberLocale(language)
        setOpen(false)
        const seq = ++switchSeq.current
        const originHref = href
        const target = localizePath(href, language)
        pendingSwitch.current = { seq, originHref, target }
        const unprefixed = localizePath(target, 'en').replace(/\/$/, '') || '/'
        const jobs: Promise<unknown>[] = [preloadSiteCopy(language)]
        if (unprefixed === '/') jobs.push(preloadHomeCopy(language))
        if (unprefixed === '/icons') jobs.push(preloadIconsCopy(language))
        await Promise.allSettled(jobs)
        if (switchSeq.current !== seq || router.state.location.href !== originHref) return
        await router.preloadRoute({ href: target } as never).catch(() => false)
        if (switchSeq.current !== seq || router.state.location.href !== originHref) return
        const scrollY = window.scrollY
        await router.navigate({ href: target, resetScroll: false })
        if (pendingSwitch.current?.seq === seq) pendingSwitch.current = null
        if (!target.includes('#')) {
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    // The restore belongs to this navigation only: a newer
                    // selection, an unmount, or a successor page wins.
                    if (switchSeq.current !== seq) return
                    const currentPath = router.state.location.pathname.replace(/\/$/, '') || '/'
                    const targetPath = (target.split(/[?#]/)[0] ?? '').replace(/\/$/, '') || '/'
                    if (currentPath !== targetPath) return
                    if (Math.abs(window.scrollY - scrollY) <= 2) return
                    // Lenis owns the scroll position and animates back to
                    // the top on its own, so a native jump is overridden;
                    // restore through the instance when one is mounted.
                    if (lenis) {
                        lenis.scrollTo(scrollY, { immediate: true, force: true })
                    } else {
                        window.scrollTo({ top: scrollY, behavior: 'instant' })
                    }
                })
            })
        }
    }

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger
                type="button"
                aria-label={`${label} · ${languageNames[locale]}`}
                className={cn(
                    `
                  group flex h-11 min-w-11 shrink-0 items-center justify-center gap-1.5
                  rounded-full bg-accent/50 px-2 text-foreground
                  hover:bg-accent
                  focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none
                  data-[state=open]:bg-accent
                  sm:gap-2 sm:px-3
                `,
                    className
                )}>
                <LanguageFlag language={locale} className="size-5" />
                {showLabel ? (
                    <span lang={locale} className="truncate font-medium">
                        {languageNames[locale]}
                    </span>
                ) : null}
                <AltArrowDownIcon
                    aria-hidden
                    className={cn(
                        `
                      hidden size-3.5 text-muted-foreground transition-transform duration-200
                      ease-out
                      group-data-[state=open]:rotate-180
                      motion-reduce:transition-none
                      min-[360px]:block
                    `,
                        showLabel && 'ms-auto'
                    )}
                />
            </PopoverTrigger>
            <PopoverContent
                aria-label={label}
                align="end"
                sideOffset={10}
                collisionPadding={16}
                className="
                  z-[70] w-56 rounded-2xl border-0 bg-popover p-1.5
                  shadow-[0_6px_24px_rgb(0_0_0/0.18)]
                  motion-reduce:animate-none
                ">
                {languages.map(language => (
                    <a
                        key={language}
                        href={localizePath(href, language)}
                        onClick={event => switchTo(event, language)}
                        hrefLang={language}
                        aria-current={language === locale ? 'page' : undefined}
                        className="
                          flex min-h-12 items-center gap-3 rounded-xl px-2.5 text-sm font-medium
                          text-muted-foreground
                          hover:bg-accent/70
                          focus-visible:ring-2 focus-visible:ring-ring
                          focus-visible:ring-inset focus-visible:outline-none
                          aria-[current=page]:bg-accent aria-[current=page]:font-semibold
                          aria-[current=page]:text-foreground
                        ">
                        <LanguageFlag language={language} className="size-7" />
                        <span lang={language}>{languageNames[language]}</span>
                    </a>
                ))}
            </PopoverContent>
        </Popover>
    )
}
