import { i18n } from '~/lib/i18n'

/**
 * Warning shown on a translation nobody has read yet.
 *
 * The pages are machine translated, so saying so is the honest half of the
 * `reviewed` flag, and the link to English is the reader's way out when a
 * sentence does not land. It is written in the page's own language on purpose:
 * the reader who does not read English is exactly who needs to be told.
 *
 * A locale with no wording yet stays silent rather than showing English text
 * inside a translated page.
 */
const notices: Record<string, { text: string; link: string }> = {
    fr: {
        text: 'Cette page est une traduction automatique. Elle n’a pas encore été relue par un francophone.',
        link: 'Lire la version anglaise',
    },
}

export function TranslationNotice({
    locale,
    reviewed,
    englishUrl,
}: {
    locale: string
    reviewed: boolean
    englishUrl: string
}) {
    if (locale === i18n.defaultLanguage || reviewed) return null

    const notice = notices[locale]
    if (!notice) return null

    return (
        <aside
            lang={locale}
            className="mb-4 rounded-lg border border-fd-border bg-fd-muted/50 px-3 py-2 text-sm text-fd-muted-foreground">
            {notice.text}{' '}
            <a href={englishUrl} className="underline underline-offset-4">
                {notice.link}
            </a>
        </aside>
    )
}
