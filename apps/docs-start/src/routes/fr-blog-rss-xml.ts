import { createFileRoute } from '@tanstack/react-router'

import { blogFeed } from './blog-rss-xml'

export const Route = createFileRoute('/fr-blog-rss-xml')({
    server: { handlers: { GET: () => blogFeed('fr') } },
})
