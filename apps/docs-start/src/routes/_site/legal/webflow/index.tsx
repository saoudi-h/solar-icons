import { createFileRoute } from '@tanstack/react-router'

import { seo } from '~/utils/seo'

const documents = [
    {
        href: '/legal/webflow/privacy',
        title: 'Privacy policy',
        summary: 'What the extension accesses, the data it collects, and the network requests it makes.',
    },
    {
        href: '/legal/webflow/terms',
        title: 'Terms of service',
        summary: 'The licence, the attribution, the restrictions, and the limits of liability.',
    },
]

export const Route = createFileRoute('/_site/legal/webflow/')({
    head: () =>
        seo({
            title: 'Solar Icons for Webflow: legal',
            description:
                'The privacy policy and the terms of service of the Solar Icons app for the Webflow Marketplace.',
            path: '/legal/webflow',
        }),
    component: WebflowLegalPage,
})

function WebflowLegalPage() {
    return (
        <main className="mx-auto w-full max-w-3xl px-6 py-16">
            <h1 className="font-semibold text-3xl">Solar Icons for Webflow</h1>
            <p className="mt-3 text-muted-foreground leading-relaxed">
                These documents cover the Solar Icons app published in the Webflow Marketplace. They do
                not apply to the icon packages or to the rest of this site.
            </p>
            <ul className="mt-10 space-y-6">
                {documents.map(document => (
                    <li key={document.href}>
                        <a
                            className="font-semibold underline underline-offset-4"
                            href={document.href}
                        >
                            {document.title}
                        </a>
                        <p className="mt-1 text-muted-foreground text-sm leading-relaxed">
                            {document.summary}
                        </p>
                    </li>
                ))}
            </ul>
        </main>
    )
}
