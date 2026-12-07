import { remarkSteps } from 'fumadocs-core/mdx-plugins'
import { defineConfig } from 'fumadocs-mdx/config'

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
        remarkNpmOptions: {
            persist: {
                id: 'package-manager',
            },
        },
    },
})
