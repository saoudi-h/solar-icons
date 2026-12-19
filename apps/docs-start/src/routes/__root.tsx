import { HeadContent, Link, Scripts, createRootRoute, useRouterState } from '@tanstack/react-router'
import { RootProvider } from 'fumadocs-ui/provider/tanstack'
import { Provider as JotaiProvider } from 'jotai'
import { ReactLenis } from 'lenis/react'
import type { ReactNode } from 'react'

import { FrameworkLink } from '~/components/framework-link'
import { Toaster } from '~/components/ui/sonner'
import { TooltipProvider } from '~/components/ui/tooltip'
import { fumadocsTranslations } from '~/lib/fumadocs-fr'
import { LOCALE_COOKIE, languages, localeDirection, localeFromPath, localizePath } from '~/lib/i18n'
import { preloadSiteCopy, useSiteCopy } from '~/lib/site-copy'
import { useSiteLocale } from '~/lib/use-site-locale'
import { site } from '~/utils/site'
import { umamiEnabled, umamiId, umamiUrl } from '~/utils/umami'

import appCss from '~/styles/app.css?url'

export const Route = createRootRoute({
    // The header, the footer, the docs layout and the 404 read the chrome of
    // the current locale with `use()`. Settling its chunk here, before any
    // route commits, covers every branch — the documentation routes sit
    // outside `_site`, so its `beforeLoad` never reaches them. The promise is
    // cached per locale, so repeat navigations only await a settled import.
    beforeLoad: async ({ location }) => {
        await preloadSiteCopy(localeFromPath(location.pathname))
    },
    head: () => {
        return {
            meta: [
                { charSet: 'utf-8' },
                { name: 'viewport', content: 'width=device-width, initial-scale=1' },
                { title: site.title },
                { name: 'description', content: site.description },
            ],
            links: [
                { rel: 'stylesheet', href: appCss },
                // The latin subsets are fetched with the page, so the text is not
                // laid out again when the fonts replace the fallbacks.
                ...['host-grotesk-latin', 'aleo-latin', 'jetbrains-mono-latin'].map(font => ({
                    rel: 'preload',
                    href: `/fonts/${font}.woff2`,
                    as: 'font',
                    type: 'font/woff2',
                    crossOrigin: 'anonymous' as const,
                })),
                { rel: 'icon', href: '/favicon.ico' },
                { rel: 'manifest', href: '/manifest.json' },
                { rel: 'alternate', type: 'text/plain', href: '/llms.txt', title: 'LLMs Context' },
            ],
        }
    },
    shellComponent: RootDocument,
    notFoundComponent: NotFound,
})

function RootDocument({ children }: { children: ReactNode }) {
    // Every locale-specific rule (`:lang()`, hyphenation, fonts) hangs off this.
    const pathname = useRouterState({ select: state => state.location.pathname })
    const lang = localeFromPath(pathname)

    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'WebSite',
                '@id': `${site.url}/#website`,
                url: site.url,
                name: site.name,
                description: site.description,
                inLanguage: lang,
            },
            {
                '@type': 'SoftwareApplication',
                '@id': `${site.url}/#software`,
                name: site.name,
                description: site.description,
                applicationCategory: 'DeveloperApplication',
                operatingSystem: 'All',
                url: site.url,
                license: 'https://github.com/saoudi-h/solar-icons/blob/main/LICENSE',
                sameAs: 'https://github.com/saoudi-h/solar-icons',
                author: {
                    '@type': 'Person',
                    name: 'Saoudi Hakim',
                    url: 'https://hakimsaoudi.dev',
                },
                offers: {
                    '@type': 'Offer',
                    price: '0',
                    priceCurrency: 'USD',
                },
            },
        ],
    }

    // The unprefixed root is the English page, prerendered like every other
    // page: no Worker runs to negotiate the visitor's language, and a
    // client-side redirect after hydration would flash English first. This
    // blocking script runs before the first paint instead, so a visitor
    // whose remembered choice or browser language is not English is sent to
    // that prefix before anything is drawn. It mirrors `negotiateLocale`.
    const rootLocaleScript = `try{var L=${JSON.stringify(languages)};var m=document.cookie.match(new RegExp('(?:^|; )${LOCALE_COOKIE}=([^;]*)'));var c=m?decodeURIComponent(m[1]):null;var t=c&&L.indexOf(c)>=0?c:null;if(!t){var ls=navigator.languages||[navigator.language];for(var i=0;i<ls.length;i++){var n=String(ls[i]).toLowerCase().replace('_','-');var f=null;for(var j=0;j<L.length;j++){if(L[j]===n){f=L[j];break}}if(!f&&/^zh-(hant|hk|mo)(-|$)/.test(n))f='zh-tw';if(!f&&n.split('-')[0]==='pt')f='pt-br';if(!f){var p=n.split('-')[0];if(L.indexOf(p)>=0)f=p}if(f){t=f;break}}}if(t&&t!=='en'){location.replace('/'+t+location.search+location.hash)}}catch(e){}`

    return (
        <html lang={lang} dir={localeDirection(lang)} suppressHydrationWarning>
            <head>
                <HeadContent />
                {pathname === '/' ? (
                    <script dangerouslySetInnerHTML={{ __html: rootLocaleScript }} />
                ) : null}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
                    }}
                />
            </head>
            <body className="flex min-h-screen flex-col font-body">
                <JotaiProvider>
                    <RootProvider
                        components={{ Link: FrameworkLink }}
                        i18n={{
                            locale: lang,
                            translations: fumadocsTranslations[lang],
                        }}
                        search={{
                            options: {
                                // The index is prerendered and read by the browser, so no
                                // server is involved. In production it is split per
                                // locale, so a reader downloads only the language they
                                // read; the dev server keeps the aggregated export.
                                type: 'static',
                                // The dev server serves the route at its own
                                // path; the build prerenders it to the split files.
                                api: import.meta.env.DEV
                                    ? '/api-search'
                                    : `/search-index/${lang}.json`,
                            },
                        }}>
                        <TooltipProvider>
                            <ReactLenis
                                root
                                options={{
                                    allowNestedScroll: true,
                                    autoRaf: true,
                                }}>
                                {children}
                            </ReactLenis>
                        </TooltipProvider>
                    </RootProvider>
                    <Toaster />
                </JotaiProvider>
                {umamiEnabled ? (
                    <>
                        <script
                            defer
                            src="/p.js"
                            data-website-id={umamiId}
                            data-host-url={umamiUrl}
                            data-performance="true"
                            data-errors="true"
                        />
                        <script
                            defer
                            src="/r.js"
                            data-website-id={umamiId}
                            data-host-url={umamiUrl}
                            data-sample-rate="0.15"
                            data-mask-level="moderate"
                            data-max-duration="300000"
                        />
                    </>
                ) : null}
                <Scripts />
            </body>
        </html>
    )
}

export function NotFound() {
    const locale = useSiteLocale()
    const copy = useSiteCopy(locale).notFound
    return (
        <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-4 px-6">
            <h1 className="text-3xl font-semibold">404</h1>
            <p className="text-muted-foreground">
                {copy.body}{' '}
                <Link to={localizePath('/', locale)} className="underline underline-offset-4">
                    {copy.back}
                </Link>
                .
            </p>
        </main>
    )
}
