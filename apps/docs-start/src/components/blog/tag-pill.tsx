import { useSiteCopy } from '~/lib/site-copy'
import { useSiteLocale } from '~/lib/use-site-locale'

/** Label of a blog tag, in the reader's language. Unknown tags stay as they are. */
export function blogTagLabel(tag: string, tags: Record<string, string>) {
    return tags[tag] ?? tag
}

export function TagPill({ label }: { label: string }) {
    const tags = useSiteCopy(useSiteLocale()).blog.tags
    return (
        <span
            className={`
              inline-flex items-center rounded-full border border-border bg-background px-2.5 py-1
              text-xs font-medium text-muted-foreground select-none
            `}>
            {blogTagLabel(label, tags)}
        </span>
    )
}
