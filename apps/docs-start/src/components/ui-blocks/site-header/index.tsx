'use client'

import { MagnifierIcon } from '@solar-icons/react/dynamic/magnifier'
import { MoonIcon } from '@solar-icons/react/dynamic/moon'
import { SunIcon } from '@solar-icons/react/dynamic/sun'
import { useRouterState } from '@tanstack/react-router'
import { useSearchContext } from 'fumadocs-ui/contexts/search'
import { useLenis } from 'lenis/react'
import { motion, useReducedMotion } from 'motion/react'
import { useTheme } from 'next-themes'
import React, { useEffect, useState } from 'react'

import { Logo } from '~/components/ui-blocks/logo'
import { Button } from '~/components/ui/button'
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogTitle,
    DialogTrigger,
} from '~/components/ui/dialog'
import { GitHubStarCountButton } from '~/components/ui/GitHubStarCountButton'
import { Link } from '~/components/ui/link'
import { Tooltip, TooltipContent, TooltipTrigger } from '~/components/ui/tooltip'
import { localizePath } from '~/lib/i18n'
import { useSiteCopy } from '~/lib/site-copy'
import { useSiteLocale } from '~/lib/use-site-locale'
import { cn } from '~/lib/utils'

import { SITE_HEADER_HEIGHT, SITE_HEADER_OFFSET, SITE_HEADER_RESERVED_HEIGHT } from './constants'
import { LanguageMenu } from './language-menu'

const NAV_LINKS = [
    { href: '/docs/v2', navKey: 'documentation' },
    { href: '/icons', navKey: 'exploreIcons' },
    { href: '/docs/v2/figma-library', navKey: null },
    { href: '/blog', navKey: 'blog' },
] as const

function navLabel(link: (typeof NAV_LINKS)[number], nav: { documentation: string; exploreIcons: string; blog: string }) {
    return link.navKey ? nav[link.navKey] : 'Figma'
}

const MOBILE_MENU_CLOSED_CLIP_PATH = 'inset(0 0 100% 0 round 0 0 24px 24px)'
const MOTION_EASE = [0.23, 1, 0.32, 1] as const
const REVEAL_EASE = [0.77, 0, 0.175, 1] as const

function MenuToggleIcon({ open, reduceMotion }: { open: boolean; reduceMotion: boolean }) {
    const transition = reduceMotion ? { duration: 0 } : { duration: 0.24, ease: MOTION_EASE }

    return (
        <span aria-hidden className="relative block size-5">
            <motion.span
                className="absolute top-1/2 start-0 h-px w-5 origin-center rounded-full bg-current"
                initial={false}
                animate={{ rotate: open ? 45 : 0, y: open ? 0 : -4 }}
                transition={transition}
            />
            <motion.span
                className="absolute top-1/2 start-0 h-px w-5 origin-center rounded-full bg-current"
                initial={false}
                animate={{ opacity: open ? 0 : 1, scaleX: open ? 0.4 : 1 }}
                transition={transition}
            />
            <motion.span
                className="absolute top-1/2 start-0 h-px w-5 origin-center rounded-full bg-current"
                initial={false}
                animate={{ rotate: open ? -45 : 0, y: open ? 0 : 4 }}
                transition={transition}
            />
        </span>
    )
}

function isNavLinkActive(pathname: string, href: string): boolean {
    const matchingLink = NAV_LINKS.filter(
        link => pathname === link.href || pathname.startsWith(link.href + '/')
    ).sort((a, b) => b.href.length - a.href.length)[0]
    return matchingLink?.href === href
}

function SiteNavLink({
    href,
    label,
    mobile = false,
    pathname,
}: {
    href: string
    label: string
    mobile?: boolean
    pathname: string
}) {
    const locale = useSiteLocale()
    const active = isNavLinkActive(localizePath(pathname, 'en'), href)

    return (
        <Link
            href={localizePath(href, locale)}
            aria-current={active ? 'page' : undefined}
            className={cn(
                mobile
                    ? `
                      flex min-h-11 w-full items-center px-2 text-base tracking-tight
                      text-muted-foreground transition-colors duration-200
                      hover:text-foreground
                    `
                    : `
                      relative inline-flex h-11 items-center rounded-full px-4 text-sm
                      text-muted-foreground transition-colors duration-150 ease-out
                      hover:text-foreground
                    `,
                'focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                active && 'text-foreground'
            )}>
            {mobile ? (
                <span className="relative z-10 font-heading">{label}</span>
            ) : (
                <span className="relative z-10">{label}</span>
            )}
            {active && !mobile ? (
                <motion.span
                    layoutId="site-header-active-link"
                    aria-hidden
                    className="pointer-events-none absolute inset-0 z-0 rounded-full bg-accent/60"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
            ) : null}
        </Link>
    )
}

function SiteThemeToggle() {
    const label = useSiteCopy(useSiteLocale()).header.toggleTheme
    const { resolvedTheme, setTheme } = useTheme()

    // The icon follows the `dark` class of the document, which the theme
    // script sets before the first paint. Rendering both icons and
    // letting the stylesheet pick the right one avoids the flash of the
    // wrong icon on the first render.
    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <button
                    type="button"
                    data-theme-toggle
                    aria-label={label}
                    onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
                    className="
                      inline-flex size-11 shrink-0 items-center justify-center rounded-full
                      text-muted-foreground transition-colors
                      hover:bg-accent hover:text-foreground
                      focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none
                    ">
                    <SunIcon aria-hidden weight="Linear" className="hidden size-5 dark:block" />
                    <MoonIcon aria-hidden weight="Linear" className="block size-5 dark:hidden" />
                </button>
            </TooltipTrigger>
            <TooltipContent side="bottom">{label}</TooltipContent>
        </Tooltip>
    )
}

/**
 * Search button of the header. It opens the Fumadocs search dialog.
 */
function SiteSearchTrigger({ className }: { className?: string }) {
    const label = useSiteCopy(useSiteLocale()).header.search
    const { setOpenSearch } = useSearchContext()

    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <button
                    type="button"
                    data-search
                    aria-label={label === 'Search' ? 'Open search' : label}
                    onClick={() => setOpenSearch(true)}
                    className={cn(
                        `
                          inline-flex size-11 shrink-0 items-center justify-center rounded-full
                          text-muted-foreground transition-colors
                          hover:bg-accent hover:text-foreground
                          focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none
                        `,
                        className
                    )}>
                    <MagnifierIcon aria-hidden className="size-4.5" />
                </button>
            </TooltipTrigger>
            <TooltipContent side="bottom">{label}</TooltipContent>
        </Tooltip>
    )
}

function MobileNavigationTrigger({ open, reduceMotion }: { open: boolean; reduceMotion: boolean }) {
    const copy = useSiteCopy(useSiteLocale())
    return (
        <DialogTrigger asChild>
            <Button
                variant="ghost"
                size="icon"
                aria-label={open ? copy.header.closeNavigation : copy.header.openNavigation}
                aria-expanded={open}
                aria-controls="mobile-navigation-panel"
                className="
                  size-11! rounded-full border-transparent! text-muted-foreground
                  hover:bg-accent hover:text-foreground
                ">
                <MenuToggleIcon open={open} reduceMotion={reduceMotion} />
            </Button>
        </DialogTrigger>
    )
}

function MobileNavigationPanel({
    pathname,
    open,
    onOpenChange,
}: {
    pathname: string
    open: boolean
    onOpenChange: (open: boolean) => void
}) {
    const locale = useSiteLocale()
    const copy = useSiteCopy(locale)
    const lenis = useLenis()
    const shouldReduceMotion = useReducedMotion() ?? false

    useEffect(() => {
        onOpenChange(false)
    }, [onOpenChange, pathname])

    useEffect(() => {
        if (!open) return

        const body = document.body
        const previousBodyOverscrollBehavior = body.style.overscrollBehavior

        body.style.overscrollBehavior = 'none'

        const preventScroll = (event: Event) => event.preventDefault()
        const preventKeyboardScroll = (event: KeyboardEvent) => {
            if (
                ['ArrowDown', 'ArrowUp', 'End', 'Home', 'PageDown', 'PageUp', 'Space'].includes(
                    event.code
                )
            ) {
                event.preventDefault()
            }
        }

        window.addEventListener('wheel', preventScroll, { passive: false })
        window.addEventListener('touchmove', preventScroll, { passive: false })
        window.addEventListener('keydown', preventKeyboardScroll)
        lenis?.stop()

        return () => {
            lenis?.start()
            body.style.overscrollBehavior = previousBodyOverscrollBehavior
            window.removeEventListener('wheel', preventScroll)
            window.removeEventListener('touchmove', preventScroll)
            window.removeEventListener('keydown', preventKeyboardScroll)
        }
    }, [lenis, open])

    const panelVariants = {
        closed: {
            clipPath: MOBILE_MENU_CLOSED_CLIP_PATH,
            transition: shouldReduceMotion ? { duration: 0 } : { duration: 0.3, ease: MOTION_EASE },
        },
        open: {
            clipPath: 'inset(0px 0px 0px 0px round 0px)',
            transition: shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.52, ease: REVEAL_EASE },
        },
    }
    const navigationVariants = {
        closed: {
            opacity: 1,
            transition: shouldReduceMotion
                ? { duration: 0 }
                : { delayChildren: 0.02, staggerChildren: 0.04, staggerDirection: -1 },
        },
        open: {
            opacity: 1,
            transition: shouldReduceMotion
                ? { duration: 0 }
                : { delayChildren: 0.26, staggerChildren: 0.13 },
        },
    }
    const navigationItemVariants = {
        closed: {
            opacity: 0,
            transform: 'translateY(10px)',
            transition: shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.16, ease: MOTION_EASE },
        },
        open: {
            opacity: 1,
            transform: 'translateY(0px)',
            transition: shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.32, ease: MOTION_EASE },
        },
    }
    const footerVariants = {
        closed: {
            opacity: 0,
            transform: 'translateY(10px)',
            transition: shouldReduceMotion
                ? { duration: 0 }
                : { delay: 0.02, duration: 0.16, ease: MOTION_EASE },
        },
        open: {
            opacity: 1,
            transform: 'translateY(0px)',
            transition: shouldReduceMotion
                ? { duration: 0 }
                : { delay: 0.72, duration: 0.32, ease: MOTION_EASE },
        },
    }

    return (
        <DialogContent
            id="mobile-navigation-panel"
            portal={false}
            closeClassName="hidden"
            overlayClassName="z-30! bg-black/45!"
            className={cn(
                `
                  pointer-events-none! absolute! inset-0! z-0! flex! size-full! max-w-none!
                  translate-0! flex-col! gap-0! overflow-hidden! rounded-none! border-0!
                  bg-transparent! p-0! shadow-none!
                `,
                `
                  motion-safe:data-[state=closed]:duration-350!
                  motion-safe:data-[state=closed]:animate-out
                  motion-safe:data-[state=closed]:fade-out-0
                  motion-safe:data-[state=closed]:slide-out-to-left-0!
                  motion-safe:data-[state=closed]:slide-out-to-top-0!
                  motion-safe:data-[state=closed]:zoom-out-100!
                `,
                'motion-safe:data-[state=open]:animate-in',
                'motion-safe:data-[state=open]:fade-in-0',
                'motion-safe:data-[state=open]:duration-200!',
                'motion-safe:data-[state=open]:slide-in-from-left-0!',
                'motion-safe:data-[state=open]:slide-in-from-top-0!',
                'motion-safe:data-[state=open]:zoom-in-100!'
            )}>
            <motion.div
                data-mobile-navigation
                data-lenis-prevent
                variants={panelVariants}
                initial="closed"
                animate={open ? 'open' : 'closed'}
                className="
                  pointer-events-auto relative flex h-full min-h-0 flex-col overflow-y-auto px-4
                  pb-4
                ">
                <div
                    className="relative flex min-h-full flex-col"
                    style={{ paddingTop: `calc(${SITE_HEADER_HEIGHT}px + 1rem)` }}>
                    <DialogTitle className="sr-only">{copy.header.navigationMenu}</DialogTitle>
                    <motion.nav
                        aria-label={copy.header.primaryNavigation}
                        variants={navigationVariants}
                        initial="closed"
                        animate={open ? 'open' : 'closed'}
                        className="mx-auto flex w-full max-w-xs flex-col gap-1 px-8 sm:max-w-md">
                        {NAV_LINKS.map(link => (
                            <motion.div key={link.href} variants={navigationItemVariants}>
                                <DialogClose asChild>
                                    <SiteNavLink
                                        {...link}
                                        label={navLabel(link, copy.nav)}
                                        mobile
                                        pathname={pathname}
                                    />
                                </DialogClose>
                            </motion.div>
                        ))}
                    </motion.nav>
                    <motion.div
                        variants={footerVariants}
                        initial="closed"
                        animate={open ? 'open' : 'closed'}
                        className="
                          mx-1 mt-auto flex items-center justify-between rounded-2xl bg-accent/25
                          p-1
                        ">
                        <GitHubStarCountButton />
                        <SiteThemeToggle />
                    </motion.div>
                </div>
            </motion.div>
        </DialogContent>
    )
}

export function SiteHeader({ className, ...props }: React.ComponentProps<'header'>) {
    const locale = useSiteLocale()
    const copy = useSiteCopy(locale)
    const pathname = useRouterState({ select: state => state.location.pathname })
    const shouldReduceMotion = useReducedMotion() ?? false
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    useEffect(() => {
        const updateScrollState = () => setIsScrolled(window.scrollY > 0)

        updateScrollState()
        window.addEventListener('scroll', updateScrollState, { passive: true })
        return () => window.removeEventListener('scroll', updateScrollState)
    }, [])

    // z-40, below the z-50 portal layer (Fumadocs search, dialogs, drawers,
    // popovers): a modal must cover the chrome, otherwise the header paints
    // over a search dialog opened near the top of a short viewport.
    return (
        <header
            {...props}
            data-site-header
            className={cn('sticky top-0 z-40 w-full shrink-0', className)}
            style={{ height: SITE_HEADER_RESERVED_HEIGHT }}>
            <div className="absolute inset-x-0 top-4 px-0 md:px-10">
                <div className="mx-auto w-full max-w-384">
                    <Dialog
                        open={isMobileMenuOpen}
                        onOpenChange={setIsMobileMenuOpen}
                        modal={false}>
                        <motion.div
                            data-site-header-shell
                            initial={false}
                            animate={{
                                height: isMobileMenuOpen
                                    ? `calc(100dvh - ${SITE_HEADER_OFFSET * 2}px)`
                                    : SITE_HEADER_HEIGHT,
                                borderRadius: isMobileMenuOpen ? 24 : 999,
                            }}
                            transition={
                                shouldReduceMotion
                                    ? { duration: 0 }
                                    : {
                                          height: {
                                              duration: isMobileMenuOpen ? 0.52 : 0.35,
                                              ease: isMobileMenuOpen ? REVEAL_EASE : MOTION_EASE,
                                          },
                                          borderRadius: {
                                              duration: isMobileMenuOpen ? 0.42 : 0.28,
                                              ease: MOTION_EASE,
                                          },
                                      }
                            }
                            className="relative mx-4 flex flex-col overflow-hidden max-[359px]:mx-2"
                            style={{ height: SITE_HEADER_HEIGHT, borderRadius: 999 }}>
                            <div
                                data-site-header-backdrop
                                aria-hidden
                                className="pointer-events-none absolute inset-0 bg-background"
                            />
                            <motion.div
                                data-site-header-surface
                                aria-hidden
                                className="
                                  pointer-events-none absolute inset-0 overflow-hidden
                                  bg-neutral-100 shadow-xs transition-opacity duration-200 ease-out
                                  motion-reduce:transition-none
                                  dark:bg-neutral-950
                                "
                                style={{
                                    opacity: isScrolled || isMobileMenuOpen ? 1 : 0,
                                }}></motion.div>
                            <div
                                className="relative z-10 flex shrink-0 items-center px-3 max-[359px]:px-2 md:px-5"
                                style={{ height: SITE_HEADER_HEIGHT }}>
                                <Link
                                    href={localizePath('/', locale)}
                                    aria-label={copy.header.home}
                                    className="
                                      shrink-0 rounded-xl
                                      max-[379px]:[&>div]:gap-2 max-[379px]:[&>div]:px-1
                                      max-[359px]:[&>div]:gap-1
                                      max-[359px]:[&_svg]:size-7 max-[359px]:[&_span]:text-base
                                      focus-visible:ring-2 focus-visible:ring-ring
                                      focus-visible:outline-none
                                    ">
                                    <Logo />
                                </Link>
                                <nav
                                    aria-label={copy.header.primaryNavigation}
                                    className="ms-2 hidden items-center gap-1 lg:flex">
                                    {NAV_LINKS.map(link => (
                                        <SiteNavLink
                                            key={link.href}
                                            {...link}
                                            label={navLabel(link, copy.nav)}
                                            pathname={pathname}
                                        />
                                    ))}
                                </nav>
                                <div className="ms-auto flex items-center gap-0.5">
                                    <LanguageMenu />
                                    <div className="hidden items-center gap-0.5 lg:flex">
                                        <SiteSearchTrigger />
                                        <SiteThemeToggle />
                                        <GitHubStarCountButton className="-me-3" />
                                    </div>
                                    <div className="flex items-center gap-0.5 lg:hidden">
                                        <SiteSearchTrigger />
                                        <MobileNavigationTrigger
                                            open={isMobileMenuOpen}
                                            reduceMotion={shouldReduceMotion}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="lg:hidden">
                                <MobileNavigationPanel
                                    pathname={pathname}
                                    open={isMobileMenuOpen}
                                    onOpenChange={setIsMobileMenuOpen}
                                />
                            </div>
                        </motion.div>
                    </Dialog>
                </div>
            </div>
        </header>
    )
}
