import { createFileRoute } from '@tanstack/react-router'

import { DocsRoot } from '~/components/docs-root'
import { i18n } from '~/lib/i18n'

export const Route = createFileRoute('/docs')({
    component: DocsLayoutRoute,
})

function DocsLayoutRoute() {
    return <DocsRoot locale={i18n.defaultLanguage} />
}
