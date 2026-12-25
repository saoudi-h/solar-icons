import type { ReactNode } from 'react'

export interface LegalSection {
    title: string
    paragraphs: ReactNode[]
}

interface LegalDocumentProps {
    title: string
    updated: string
    intro: ReactNode
    sections: LegalSection[]
    footer?: ReactNode
}

/**
 * Shared shell for the legal pages the marketplace review asks for: a plain
 * document, no navigation of its own, inside the site layout so the header and
 * the footer stay reachable.
 */
export function LegalDocument({ title, updated, intro, sections, footer }: LegalDocumentProps) {
    return (
        <main className="mx-auto w-full max-w-3xl px-6 py-16">
            <h1 className="font-semibold text-3xl">{title}</h1>
            <p className="mt-2 text-muted-foreground text-sm">Last updated: {updated}</p>
            <p className="mt-8 text-muted-foreground leading-relaxed">{intro}</p>
            {sections.map(section => (
                <section key={section.title} className="mt-10">
                    <h2 className="font-semibold text-lg uppercase tracking-wide">{section.title}</h2>
                    {section.paragraphs.map((paragraph, index) => (
                        <p key={index} className="mt-3 text-muted-foreground leading-relaxed">
                            {paragraph}
                        </p>
                    ))}
                </section>
            ))}
            {footer ? <div className="mt-12 text-muted-foreground text-sm">{footer}</div> : null}
        </main>
    )
}
