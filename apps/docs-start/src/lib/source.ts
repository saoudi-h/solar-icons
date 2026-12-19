import { loader } from 'fumadocs-core/source'
import { pageSchema } from 'fumadocs-core/source/schema'
import { defineCollections, defineDocs } from 'fumadocs-mdx/macro'
import { z } from 'zod'

import { i18n, type Locale } from './i18n'
import {
    type IconifyFrameworkIcon,
    iconifyIcons,
    renderIconify,
    renderRawIconify,
} from './resolve-icon-utils'

/**
 * The collections read the MDX files of the `content` folder, one directory per
 * locale (`content/docs/<locale>/…`). `async: true` keeps the frontmatter in the
 * client bundle and splits every page body into its own chunk, loaded on demand.
 */
const docs = defineDocs({
    dir: './content/docs',
    docs: {
        async: true,
        postprocess: {
            includeProcessedMarkdown: true,
            extractLinkReferences: true,
            valueToExport: ['elementIds'],
        },
    },
})

const blogPageSchema = pageSchema.extend({
    author: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).optional(),
    image: z.string().optional(),
    imageWidth: z.number().int().positive().optional(),
    imageHeight: z.number().int().positive().optional(),
    featured: z.boolean().default(false),
    status: z.enum(['draft', 'published']).default('published'),
})

const blog = defineCollections({
    type: 'doc',
    dir: './content/blog',
    async: true,
    schema: blogPageSchema,
    postprocess: {
        includeProcessedMarkdown: true,
        extractLinkReferences: true,
    },
})

const frenchBlog = defineCollections({
    type: 'doc',
    dir: './content/blog-fr',
    async: true,
    schema: blogPageSchema,
    postprocess: {
        includeProcessedMarkdown: true,
        extractLinkReferences: true,
    },
})

const spanishBlog = defineCollections({
    type: 'doc',
    dir: './content/blog-es',
    async: true,
    schema: blogPageSchema,
    postprocess: {
        includeProcessedMarkdown: true,
        extractLinkReferences: true,
    },
})

const portugueseBlog = defineCollections({
    type: 'doc',
    dir: './content/blog-pt-br',
    async: true,
    schema: blogPageSchema,
    postprocess: {
        includeProcessedMarkdown: true,
        extractLinkReferences: true,
    },
})

const italianBlog = defineCollections({
    type: 'doc',
    dir: './content/blog-it',
    async: true,
    schema: blogPageSchema,
    postprocess: {
        includeProcessedMarkdown: true,
        extractLinkReferences: true,
    },
})

const indonesianBlog = defineCollections({
    type: 'doc',
    dir: './content/blog-id',
    async: true,
    schema: blogPageSchema,
    postprocess: {
        includeProcessedMarkdown: true,
        extractLinkReferences: true,
    },
})

const germanBlog = defineCollections({
    type: 'doc',
    dir: './content/blog-de',
    async: true,
    schema: blogPageSchema,
    postprocess: {
        includeProcessedMarkdown: true,
        extractLinkReferences: true,
    },
})

const dutchBlog = defineCollections({
    type: 'doc',
    dir: './content/blog-nl',
    async: true,
    schema: blogPageSchema,
    postprocess: {
        includeProcessedMarkdown: true,
        extractLinkReferences: true,
    },
})

const polishBlog = defineCollections({
    type: 'doc',
    dir: './content/blog-pl',
    async: true,
    schema: blogPageSchema,
    postprocess: {
        includeProcessedMarkdown: true,
        extractLinkReferences: true,
    },
})

const japaneseBlog = defineCollections({
    type: 'doc',
    dir: './content/blog-ja',
    async: true,
    schema: blogPageSchema,
    postprocess: {
        includeProcessedMarkdown: true,
        extractLinkReferences: true,
    },
})

const chineseBlog = defineCollections({
    type: 'doc',
    dir: './content/blog-zh',
    async: true,
    schema: blogPageSchema,
    postprocess: {
        includeProcessedMarkdown: true,
        extractLinkReferences: true,
    },
})

const traditionalChineseBlog = defineCollections({
    type: 'doc',
    dir: './content/blog-zh-tw',
    async: true,
    schema: blogPageSchema,
    postprocess: {
        includeProcessedMarkdown: true,
        extractLinkReferences: true,
    },
})

const europeanPortugueseBlog = defineCollections({
    type: 'doc',
    dir: './content/blog-pt-pt',
    async: true,
    schema: blogPageSchema,
    postprocess: {
        includeProcessedMarkdown: true,
        extractLinkReferences: true,
    },
})

const arabicBlog = defineCollections({
    type: 'doc',
    dir: './content/blog-ar',
    async: true,
    schema: blogPageSchema,
    postprocess: {
        includeProcessedMarkdown: true,
        extractLinkReferences: true,
    },
})

const koreanBlog = defineCollections({
    type: 'doc',
    dir: './content/blog-ko',
    async: true,
    schema: blogPageSchema,
    postprocess: {
        includeProcessedMarkdown: true,
        extractLinkReferences: true,
    },
})

const russianBlog = defineCollections({
    type: 'doc',
    dir: './content/blog-ru',
    async: true,
    schema: blogPageSchema,
    postprocess: {
        includeProcessedMarkdown: true,
        extractLinkReferences: true,
    },
})

const hindiBlog = defineCollections({
    type: 'doc',
    dir: './content/blog-hi',
    async: true,
    schema: blogPageSchema,
    postprocess: {
        includeProcessedMarkdown: true,
        extractLinkReferences: true,
    },
})

const turkishBlog = defineCollections({
    type: 'doc',
    dir: './content/blog-tr',
    async: true,
    schema: blogPageSchema,
    postprocess: {
        includeProcessedMarkdown: true,
        extractLinkReferences: true,
    },
})

const vietnameseBlog = defineCollections({
    type: 'doc',
    dir: './content/blog-vi',
    async: true,
    schema: blogPageSchema,
    postprocess: {
        includeProcessedMarkdown: true,
        extractLinkReferences: true,
    },
})

const thaiBlog = defineCollections({
    type: 'doc',
    dir: './content/blog-th',
    async: true,
    schema: blogPageSchema,
    postprocess: {
        includeProcessedMarkdown: true,
        extractLinkReferences: true,
    },
})

const persianBlog = defineCollections({
    type: 'doc',
    dir: './content/blog-fa',
    async: true,
    schema: blogPageSchema,
    postprocess: {
        includeProcessedMarkdown: true,
        extractLinkReferences: true,
    },
})

const urduBlog = defineCollections({
    type: 'doc',
    dir: './content/blog-ur',
    async: true,
    schema: blogPageSchema,
    postprocess: {
        includeProcessedMarkdown: true,
        extractLinkReferences: true,
    },
})

export const source = loader({
    baseUrl: '/docs',
    i18n,
    source: docs.toFumadocsSource(),
    icon(icon) {
        if (icon) {
            if (iconifyIcons.includes(icon)) {
                return renderIconify(icon as IconifyFrameworkIcon)
            }

            return renderRawIconify(icon, { className: 'size-8' })
        }

        return renderRawIconify('solar:alt-arrow-right-bold-duotone', { className: 'size-8' })
    },
})

export const blogSource = loader({
    baseUrl: '/blog',
    source: blog.toFumadocsSource(),
})

const frenchBlogSource = loader({
    baseUrl: '/fr/blog',
    source: frenchBlog.toFumadocsSource(),
})

const europeanPortugueseBlogSource = loader({
    baseUrl: '/pt-pt/blog',
    source: europeanPortugueseBlog.toFumadocsSource(),
})

const spanishBlogSource = loader({
    baseUrl: '/es/blog',
    source: spanishBlog.toFumadocsSource(),
})

const portugueseBlogSource = loader({
    baseUrl: '/pt-br/blog',
    source: portugueseBlog.toFumadocsSource(),
})

const italianBlogSource = loader({
    baseUrl: '/it/blog',
    source: italianBlog.toFumadocsSource(),
})

const indonesianBlogSource = loader({
    baseUrl: '/id/blog',
    source: indonesianBlog.toFumadocsSource(),
})

const germanBlogSource = loader({
    baseUrl: '/de/blog',
    source: germanBlog.toFumadocsSource(),
})

const dutchBlogSource = loader({
    baseUrl: '/nl/blog',
    source: dutchBlog.toFumadocsSource(),
})

const polishBlogSource = loader({
    baseUrl: '/pl/blog',
    source: polishBlog.toFumadocsSource(),
})

const japaneseBlogSource = loader({
    baseUrl: '/ja/blog',
    source: japaneseBlog.toFumadocsSource(),
})

const chineseBlogSource = loader({
    baseUrl: '/zh/blog',
    source: chineseBlog.toFumadocsSource(),
})

const traditionalChineseBlogSource = loader({
    baseUrl: '/zh-tw/blog',
    source: traditionalChineseBlog.toFumadocsSource(),
})

const arabicBlogSource = loader({
    baseUrl: '/ar/blog',
    source: arabicBlog.toFumadocsSource(),
})

const koreanBlogSource = loader({
    baseUrl: '/ko/blog',
    source: koreanBlog.toFumadocsSource(),
})

const russianBlogSource = loader({
    baseUrl: '/ru/blog',
    source: russianBlog.toFumadocsSource(),
})

const hindiBlogSource = loader({
    baseUrl: '/hi/blog',
    source: hindiBlog.toFumadocsSource(),
})

const turkishBlogSource = loader({
    baseUrl: '/tr/blog',
    source: turkishBlog.toFumadocsSource(),
})

const vietnameseBlogSource = loader({
    baseUrl: '/vi/blog',
    source: vietnameseBlog.toFumadocsSource(),
})

const thaiBlogSource = loader({
    baseUrl: '/th/blog',
    source: thaiBlog.toFumadocsSource(),
})

const persianBlogSource = loader({
    baseUrl: '/fa/blog',
    source: persianBlog.toFumadocsSource(),
})

const urduBlogSource = loader({
    baseUrl: '/ur/blog',
    source: urduBlog.toFumadocsSource(),
})

/**
 * Blog source of a locale.
 *
 * A `Record`, so adding a language to `i18n.ts` without a collection for it does
 * not typecheck, rather than silently serving the English posts.
 */
const blogSources: Record<Locale, typeof blogSource> = {
    en: blogSource,
    fr: frenchBlogSource,
    es: spanishBlogSource,
    'pt-br': portugueseBlogSource,
    'pt-pt': europeanPortugueseBlogSource,
    it: italianBlogSource,
    id: indonesianBlogSource,
    de: germanBlogSource,
    nl: dutchBlogSource,
    pl: polishBlogSource,
    ja: japaneseBlogSource,
    zh: chineseBlogSource,
    'zh-tw': traditionalChineseBlogSource,
    ar: arabicBlogSource,
    ko: koreanBlogSource,
    ru: russianBlogSource,
    hi: hindiBlogSource,
    tr: turkishBlogSource,
    vi: vietnameseBlogSource,
    th: thaiBlogSource,
    fa: persianBlogSource,
    ur: urduBlogSource,
}

export function blogSourceFor(locale: Locale) {
    return blogSources[locale]
}
