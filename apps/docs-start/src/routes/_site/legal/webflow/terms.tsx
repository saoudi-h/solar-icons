import { createFileRoute } from '@tanstack/react-router'

import { type LegalSection, LegalDocument } from '~/components/legal/LegalDocument'
import { seo } from '~/utils/seo'

const updated = '23 December 2026'

const sections: LegalSection[] = [
    {
        title: 'Licence to use',
        paragraphs: [
            'The extension is free to use inside Webflow Designer. You may use the icons it inserts in personal and commercial projects, without limit and without an attribution requirement for the icons themselves, although the icon set is distributed under CC BY 4.0.',
        ],
    },
    {
        title: 'Attribution',
        paragraphs: [
            'The icon artwork is based on the Solar Icon Set by 480 Design, licensed under CC BY 4.0. Attribution is given in the Marketplace listing and in the documentation at solar-icons.dev. The Solar Icons name and logo remain the property of the publisher.',
        ],
    },
    {
        title: 'Restrictions',
        paragraphs: [
            'Do not resell, sublicense or redistribute the extension itself. Do not use the icons to build a competing icon library that is sold as is. Do not remove the attribution from the icon set files you redistribute.',
        ],
    },
    {
        title: 'No warranty',
        paragraphs: [
            'The extension is provided as is, without warranty of any kind. Icons are inserted into your project under your control, and you are responsible for reviewing them before you publish.',
        ],
    },
    {
        title: 'Limitation of liability',
        paragraphs: [
            'To the extent permitted by law, the publisher is not liable for indirect or consequential damages, loss of data, or loss of revenue arising from the use of the extension.',
        ],
    },
    {
        title: 'Changes',
        paragraphs: ['These terms may be updated. The current version is always on this page.'],
    },
    {
        title: 'Governing law',
        paragraphs: ['These terms are governed by French law.'],
    },
    {
        title: 'Contact',
        paragraphs: [
            <>
                Open an issue at{' '}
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

export const Route = createFileRoute('/_site/legal/webflow/terms')({
    head: () =>
        seo({
            title: 'Solar Icons for Webflow: terms of service',
            description:
                'The terms that apply when you use the Solar Icons Designer Extension for Webflow: licence, attribution, restrictions, and liability.',
            path: '/legal/webflow/terms',
        }),
    component: TermsPage,
})

function TermsPage() {
    return (
        <LegalDocument
            title="Terms of service"
            updated={updated}
            intro="By installing or using Solar Icons for Webflow you agree to these terms."
            sections={sections}
            footer={
                <>
                    These terms cover the Solar Icons app for the Webflow Marketplace only. What the
                    extension does with data is on the{' '}
                    <a className="underline underline-offset-4" href="/legal/webflow/privacy">
                        privacy policy
                    </a>{' '}
                    page.
                </>
            }
        />
    )
}
