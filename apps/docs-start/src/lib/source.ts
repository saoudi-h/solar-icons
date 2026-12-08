import { loader } from 'fumadocs-core/source'
import { pageSchema } from 'fumadocs-core/source/schema'
import { defineCollections, defineDocs } from 'fumadocs-mdx/macro'
import { z } from 'zod'

import { i18n } from './i18n'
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
        /**
         * The translation fields of a page. `translatedFrom` is the English
         * commit the translation was made from, so freshness is a git question
         * rather than a guess; `reviewed` stays false until a native speaker
         * has read the page, and the page says so until then.
         *
         * Declared here because the default page schema strips what it does not
         * know, which silently dropped all three.
         */
        schema: pageSchema.extend({
            translatedFrom: z.string().optional(),
            translatedAt: z.coerce.date().optional(),
            reviewed: z.boolean().optional(),
        }),
        postprocess: {
            includeProcessedMarkdown: true,
            extractLinkReferences: true,
            valueToExport: ['elementIds'],
        },
    },
})

const blog = defineCollections({
    type: 'doc',
    dir: './content/blog',
    async: true,
    schema: pageSchema.extend({
        author: z.string(),
        date: z.coerce.date(),
        tags: z.array(z.string()).optional(),
        image: z.string().optional(),
        imageWidth: z.number().int().positive().optional(),
        imageHeight: z.number().int().positive().optional(),
        featured: z.boolean().default(false),
        status: z.enum(['draft', 'published']).default('published'),
    }),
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
