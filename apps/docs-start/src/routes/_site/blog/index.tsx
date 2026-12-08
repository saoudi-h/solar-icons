import { ArrowRightIcon } from '@solar-icons/react/dynamic/arrow-right'
import { createFileRoute, Link, useSearch } from '@tanstack/react-router'
import { useEffect, useMemo, useState } from 'react'

import { PostCover } from '~/components/blog/post-cover'
import { TagPill, blogTagLabel } from '~/components/blog/tag-pill'
import { localeAlternates, localizePath, type Locale } from '~/lib/i18n'
import { blogIndexRoute } from '~/lib/locale-route'
import { blogSourceFor } from '~/lib/source'
import { useSiteLocale } from '~/lib/use-site-locale'
import { seo } from '~/utils/seo'

type BlogSearch = {
    tag?: string
}

type BlogPost = ReturnType<ReturnType<typeof blogSourceFor>['getPages']>[number]

function isDraft(page: BlogPost) {
    return (page.data.status as string | undefined) === 'draft'
}

function isVisible(page: BlogPost) {
    return !isDraft(page) || !import.meta.env.PROD
}

export function validateBlogSearch(search: Record<string, unknown>): BlogSearch {
    return { tag: typeof search.tag === 'string' ? search.tag : undefined }
}

export function blogIndexHead(locale: Locale) {
    return seo({
        title: 'Blog',
        description:
            locale === 'fr'
                ? 'Articles, guides et nouveautés de Solar Icons pour le web, les applications mobiles, les frameworks côté serveur, Figma et les outils de développement assisté par IA.'
                : 'Engineering notes, guides, and releases for Solar Icons across web, mobile, server frameworks, Figma, and AI coding tools.',
        path: localizePath('/blog', locale),
        image: '/og/blog/image.png',
        alternates: localeAlternates('/blog'),
    })
}

export const Route = createFileRoute('/_site/blog/')({
    validateSearch: validateBlogSearch,
    head: () => blogIndexHead('en'),
    component: BlogIndex,
})

function formatDate(value: Date | string, locale: Locale) {
    const date = value instanceof Date ? value : new Date(value)
    return date.toLocaleDateString(locale === 'fr' ? 'fr-FR' : 'en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    })
}

export function BlogIndex() {
    const locale = useSiteLocale()
    const fr = locale === 'fr'
    const blogSource = blogSourceFor(locale)
    const blogRoute = blogIndexRoute(locale)
    const tag = useSearch({
        strict: false,
        select: search => (typeof search.tag === 'string' ? search.tag : undefined),
    })
    const [hydrated, setHydrated] = useState(false)

    useEffect(() => setHydrated(true), [])

    const posts = useMemo(
        () =>
            [...blogSource.getPages()].filter(isVisible).sort((a, b) => {
                const first =
                    a.data.date instanceof Date
                        ? a.data.date.getTime()
                        : new Date(a.data.date as string).getTime()
                const second =
                    b.data.date instanceof Date
                        ? b.data.date.getTime()
                        : new Date(b.data.date as string).getTime()
                return second - first
            }),
        [blogSource]
    )

    const tags = useMemo(
        () =>
            Array.from(
                new Set(posts.flatMap(post => (post.data.tags as string[] | undefined) ?? []))
            ).sort(),
        [posts]
    )

    // The tag filter applies after hydration so the prerendered HTML never
    // depends on the query string.
    const activeTag = hydrated ? tag?.toLowerCase() : undefined
    const filteredPosts = activeTag
        ? posts.filter(post =>
              (post.data.tags as string[] | undefined)?.some(
                  postTag => postTag.toLowerCase() === activeTag
              )
          )
        : posts

    const featuredPost = filteredPosts.find(post => post.data.featured === true) ?? null
    const restPosts = featuredPost
        ? filteredPosts.filter(post => post.url !== featuredPost.url)
        : filteredPosts

    return (
        <main className="mx-auto w-full max-w-3xl px-6 py-10">
            <header>
                <h1 className="font-heading text-4xl font-light md:text-5xl">Blog</h1>
                <p className="mt-4 max-w-2xl text-base/relaxed text-muted-foreground">
                    {fr
                        ? 'Des articles sur Solar Icons, le design d’interface et le développement.'
                        : 'Articles about Solar Icons, interface design, and development.'}
                </p>
                <div className="mt-5 flex items-center gap-4 text-sm">
                    <a
                        href={localizePath('/blog/rss.xml', locale)}
                        className="font-medium hover:text-primary">
                        RSS
                    </a>
                    <Link
                        to={localizePath('/docs/v2', locale)}
                        className="font-medium hover:text-primary">
                        Documentation
                    </Link>
                </div>
            </header>

            {tags.length > 0 && (
                <nav
                    aria-label={fr ? 'Filtrer les articles' : 'Filter articles'}
                    className="mt-8 flex flex-wrap items-center gap-2 border-y border-border py-3">
                    <Link
                        {...blogRoute}
                        search={{}}
                        className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                            !activeTag
                                ? 'bg-foreground text-background'
                                : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                        }`}>
                        {fr ? 'Tous' : 'All'}
                    </Link>
                    {tags.map(postTag => (
                        <Link
                            key={postTag}
                            {...blogRoute}
                            search={{ tag: postTag }}
                            className={`
                              rounded-full px-3 py-1.5 text-sm font-medium transition-colors
                              ${
                                  activeTag === postTag.toLowerCase()
                                      ? 'bg-foreground text-background'
                                      : `
                                        text-muted-foreground
                                        hover:bg-accent hover:text-foreground
                                      `
                              }`}>
                            {blogTagLabel(postTag, locale)}
                        </Link>
                    ))}
                </nav>
            )}

            {filteredPosts.length === 0 && (
                <div className="py-12 text-center">
                    <p className="text-sm text-muted-foreground">
                        {fr ? 'Aucun article trouvé.' : 'No articles found.'}
                    </p>
                    <Link
                        {...blogRoute}
                        search={{}}
                        className="mt-3 inline-block text-sm font-medium text-primary">
                        {fr ? 'Voir tous les articles' : 'View all articles'}
                    </Link>
                </div>
            )}

            {filteredPosts.length > 0 && (
                <>
                    {featuredPost && (
                        <article className="mt-10">
                            <Link
                                to={featuredPost.url}
                                className="group grid gap-6 sm:grid-cols-2 sm:gap-10">
                                <div className="flex flex-col py-1">
                                    <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                                        <time
                                            dateTime={new Date(
                                                featuredPost.data.date as Date
                                            ).toISOString()}>
                                            {formatDate(featuredPost.data.date as Date, locale)}
                                        </time>
                                        {isDraft(featuredPost) && (
                                            <span className="rounded-full bg-warning/15 px-2.5 py-1 font-medium text-warning">
                                                {fr ? 'Brouillon' : 'Draft'}
                                            </span>
                                        )}
                                    </div>

                                    <h2 className="mt-3 font-heading text-2xl/tight font-bold transition-colors group-hover:text-primary md:text-3xl">
                                        {featuredPost.data.title}
                                    </h2>
                                    <p className="mt-3 line-clamp-3 text-sm/relaxed text-muted-foreground sm:text-base/relaxed">
                                        {featuredPost.data.description}
                                    </p>

                                    <div className="mt-4 flex flex-wrap gap-2">
                                        {(
                                            (featuredPost.data.tags as string[] | undefined) ?? []
                                        ).map(postTag => (
                                            <TagPill key={postTag} label={postTag} />
                                        ))}
                                    </div>

                                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                                        {fr ? 'Lire l’article' : 'Read article'}
                                        <ArrowRightIcon
                                            size={16}
                                            weight="Linear"
                                            className="transition-transform group-hover:translate-x-1"
                                        />
                                    </span>
                                </div>

                                <PostCover
                                    post={featuredPost}
                                    sizes="(min-width: 640px) 350px, 100vw"
                                    priority
                                    className="order-first aspect-video rounded-3xl border border-border sm:order-0 sm:aspect-auto sm:h-full"
                                />
                            </Link>
                        </article>
                    )}

                    {restPosts.length > 0 && (
                        <section className="mt-14 border-t border-border pt-10">
                            <h2 className="text-sm font-semibold">
                                {fr ? 'Derniers articles' : 'Latest articles'}
                            </h2>
                            <div className="mt-6 grid gap-x-8 gap-y-12 sm:grid-cols-2">
                                {restPosts.map(post => (
                                    <article key={post.url} className="group flex flex-col">
                                        <Link to={post.url} className="flex flex-col">
                                            <PostCover
                                                post={post}
                                                sizes="(min-width: 640px) 350px, 100vw"
                                                className="aspect-video rounded-2xl border border-border"
                                            />

                                            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                                                <time
                                                    dateTime={new Date(
                                                        post.data.date as Date
                                                    ).toISOString()}>
                                                    {formatDate(post.data.date as Date, locale)}
                                                </time>
                                                {isDraft(post) && (
                                                    <span className="rounded-full bg-warning/15 px-2.5 py-1 font-medium text-warning">
                                                        {fr ? 'Brouillon' : 'Draft'}
                                                    </span>
                                                )}
                                            </div>

                                            <h3 className="mt-2 font-heading text-xl/snug font-bold transition-colors group-hover:text-primary">
                                                {post.data.title}
                                            </h3>
                                            <p className="mt-2 line-clamp-2 text-sm/relaxed text-muted-foreground">
                                                {post.data.description}
                                            </p>
                                        </Link>

                                        <div className="mt-3 flex flex-wrap gap-2">
                                            {((post.data.tags as string[] | undefined) ?? []).map(
                                                postTag => (
                                                    <TagPill key={postTag} label={postTag} />
                                                )
                                            )}
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </section>
                    )}
                </>
            )}
        </main>
    )
}
