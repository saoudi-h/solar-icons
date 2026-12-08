import { buttonVariants } from 'fumadocs-ui/components/ui/button'

import type { LanguageTarget } from '~/lib/docs-page'

/**
 * Language switcher of a documentation page.
 *
 * Plain links, not a menu of buttons: every language is a prerendered page, so
 * each target is a URL the crawler follows and the reader reaches without
 * JavaScript. Each label carries its own `lang`, which is what makes a screen
 * reader pronounce `Français` in French rather than spelling it out in English.
 *
 * A locale that has not translated the page shows its documentation root, so
 * the tooltip is there to say the link leads to a different page than the one
 * being read.
 */
export function LanguageSelect({ targets, locale }: { targets: LanguageTarget[]; locale: string }) {
    if (targets.length < 2) return null

    return (
        <nav aria-label="Language" className="flex flex-wrap items-center gap-1">
            {targets.map(target => {
                const current = target.locale === locale
                return (
                    <a
                        key={target.locale}
                        href={target.url}
                        hrefLang={target.locale}
                        lang={target.locale}
                        aria-current={current ? 'page' : undefined}
                        title={
                            target.translated
                                ? undefined
                                : 'This page is not translated yet. The link opens the documentation of that language.'
                        }
                        className={buttonVariants({
                            variant: current ? 'secondary' : 'ghost',
                            size: 'sm',
                        })}>
                        {target.name}
                    </a>
                )
            })}
        </nav>
    )
}
