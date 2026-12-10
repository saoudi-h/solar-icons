/**
 * Text of the site chrome: the header, the footer, the banners and the blog
 * pages that are not written in Markdown.
 *
 * Icon names, category slugs, package names and URLs are identifiers: they stay
 * as they are in every language, so only the words around them live here.
 */
export interface SiteCopy {
    nav: {
        documentation: string
        exploreIcons: string
        blog: string
    }
    header: {
        navigationMenu: string
        primaryNavigation: string
        home: string
        openNavigation: string
        closeNavigation: string
        toggleTheme: string
        search: string
    }
    languageMenu: {
        label: string
    }
    version: {
        body: string
        cta: string
    }
    github: {
        label: (stars: number) => string
    }
    notFound: {
        body: string
        back: string
    }
    share: {
        share: string
        copied: string
    }
    rate: {
        question: string
        good: string
        bad: string
        thanks: string
        viewOnGitHub: string
        again: string
        placeholder: string
        submit: string
    }
    footer: {
        /**
         * Left out for the language the footer is written in: the English footer
         * comes from `config`, and repeating it here would let the two drift.
         */
        bottomText?: (year: number) => string
        /** Keyed by the English label, which is the one `config` carries. */
        labels: Record<string, string>
    }
    blog: {
        title: string
        description: string
        filterArticles: string
        all: string
        noArticles: string
        viewAll: string
        backToBlog: string
        moreArticles: string
        readDocs: string
        keepReading: string
        readArticle: string
        draft: string
        draftBadge: string
        latestArticles: string
        /** Keyed by the English tag, which is what the Markdown frontmatter holds. */
        tags: Record<string, string>
    }
}
