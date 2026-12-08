import { createFileRoute } from '@tanstack/react-router'

import { BlogIndex, blogIndexHead, validateBlogSearch } from '../../blog/index'

export const Route = createFileRoute('/_site/fr/blog/')({
    validateSearch: validateBlogSearch,
    head: () => blogIndexHead('fr'),
    component: BlogIndex,
})
