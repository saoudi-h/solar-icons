import { createFileRoute } from '@tanstack/react-router'

import { type LegalSection, LegalDocument } from '~/components/legal/LegalDocument'
import { seo } from '~/utils/seo'

const updated = '23 December 2026'

const sections: LegalSection[] = [
    {
        title: 'What the extension accesses',
        paragraphs: [
            'The extension runs inside Webflow Designer and only reads and writes the page you are editing, to insert the icons you choose. It has no access to your Webflow account credentials, your billing details, or any other site of your workspace.',
        ],
    },
    {
        title: 'Data we collect',
        paragraphs: [
            'None. The extension has no account system, no analytics, no tracking pixels and no advertising identifiers, and it sets no cookies of its own. Your icon choices, search terms and project details are never sent to us and never stored on a server we operate.',
        ],
    },
    {
        title: 'Network requests',
        paragraphs: [
            'The icon catalogue is loaded from jsDelivr, a public content delivery network. Those requests go to cdn.jsdelivr.net and data.jsdelivr.com, which receive your IP address and user agent as any web request does. jsDelivr processes that data under its own privacy policy.',
        ],
    },
    {
        title: 'Local storage',
        paragraphs: [
            'The extension keeps its state in memory for the current Designer session only. It writes nothing to persistent storage.',
        ],
    },
    {
        title: 'Third parties',
        paragraphs: [
            'The icon artwork is based on the Solar Icon Set by 480 Design, licensed CC BY 4.0. No other third party receives data from the extension.',
        ],
    },
    {
        title: 'Children',
        paragraphs: [
            'The extension is a design tool, not directed at children, and it collects no data from anyone.',
        ],
    },
    {
        title: 'Changes',
        paragraphs: [
            'If this policy changes, the new version is published on this page with a new date.',
        ],
    },
    {
        title: 'Contact',
        paragraphs: [
            <>
                Questions about this policy: open an issue at{' '}
                <a
                    className="underline underline-offset-4"
                    href="https://github.com/saoudi-h/solar-icons/issues"
                >
                    github.com/saoudi-h/solar-icons/issues
                </a>
                .
            </>,
        ],
    },
]

export const Route = createFileRoute('/_site/legal/webflow/privacy')({
    head: () =>
        seo({
            title: 'Solar Icons for Webflow: privacy policy',
            description:
                'What the Solar Icons Designer Extension for Webflow accesses, the data it collects, and the network requests it makes.',
            path: '/legal/webflow/privacy',
        }),
    component: PrivacyPage,
})

function PrivacyPage() {
    return (
        <LegalDocument
            title="Privacy policy"
            updated={updated}
            intro="Solar Icons for Webflow is a Designer Extension that inserts SVG icons into your Webflow project. It is published by Hakim SAOUDI. This page explains what the extension does with data."
            sections={sections}
            footer={
                <>
                    This policy covers the Solar Icons app for the Webflow Marketplace only. The terms
                    that apply to it are on the{' '}
                    <a className="underline underline-offset-4" href="/legal/webflow/terms">
                        terms of service
                    </a>{' '}
                    page.
                </>
            }
        />
    )
}
