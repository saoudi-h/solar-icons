import { createFileRoute } from '@tanstack/react-router'

import { BlogPost, blogPostHead, loadBlogPost } from '../../blog/$'

export const Route = createFileRoute('/_site/fr/blog/$')({
    loader: ({ params }) => loadBlogPost(params._splat ?? '', 'fr'),
    head: ({ loaderData }) => blogPostHead(loaderData?.slug, 'fr'),
    component: BlogPost,
})
