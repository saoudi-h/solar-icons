import { remarkSteps } from 'fumadocs-core/mdx-plugins'
import { defineConfig } from 'fumadocs-mdx/config'

import { recmaLocalizeLinks } from './src/lib/recma-localize-links'
import { rehypeNoTranslateCode } from './src/lib/rehype-no-translate-code'

/**
 * Global options shared by every collection of this app. The collections
 * themselves are declared with the macro API in `src/lib/source.ts`.
 *
 * No `lastModified` plugin: the macro only types the field for a literal
 * `true`, and its git lookup cannot follow the move into `content/docs/en/`.
 * `lib/last-modified-git` resolves the date instead, from the page path.
 */
export default defineConfig({
    mdxOptions: {
        remarkPlugins: [remarkSteps],
        // Appended after the defaults: code keeps the highlight pipeline and
        // gains the attribute that keeps translators away from it.
        rehypePlugins: plugins => [...plugins, rehypeNoTranslateCode],
        // A translated page keeps the English `/docs/…` links in its source; the
        // prefix is added only for pages that are translated as well.
        recmaPlugins: [recmaLocalizeLinks],
        remarkNpmOptions: {
            persist: {
                id: 'package-manager',
            },
        },
    },
})
