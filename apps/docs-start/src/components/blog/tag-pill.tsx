import { type Locale } from '~/lib/i18n'
import { useSiteLocale } from '~/lib/use-site-locale'

const frenchTags: Record<string, string> = {
    'Icon systems': 'Systèmes d’icônes',
    'Design systems': 'Systèmes de design',
    Licensing: 'Licences',
}

export function blogTagLabel(tag: string, locale: Locale) {
    return locale === 'fr' ? (frenchTags[tag] ?? tag) : tag
}

export function TagPill({ label }: { label: string }) {
    const locale = useSiteLocale()
    return (
        <span
            className={`
              inline-flex items-center rounded-full border border-border bg-background px-2.5 py-1
              text-xs font-medium text-muted-foreground select-none
            `}>
            {blogTagLabel(label, locale)}
        </span>
    )
}
