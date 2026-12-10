import type { SiteCopy } from './types'

const copy: SiteCopy = {
    nav: {
        documentation: 'Documentation',
        exploreIcons: 'Explore Icons',
        blog: 'Blog',
    },
    header: {
        navigationMenu: 'Navigation menu',
        primaryNavigation: 'Primary navigation',
        home: 'Solar Icons home',
        openNavigation: 'Open navigation',
        closeNavigation: 'Close navigation',
        toggleTheme: 'Toggle theme',
        search: 'Search',
    },
    languageMenu: {
        label: 'Change language',
    },
    version: {
        body: 'You are viewing the v1 documentation. Solar Icons v2 is now stable and brings CSS variables, built-in duotone, and one package per framework.',
        cta: 'Explore v2',
    },
    github: {
        label: stars => `Solar Icons on GitHub, ${stars} stars`,
    },
    notFound: {
        body: 'This page does not exist.',
        back: 'Back to the home page',
    },
    share: {
        share: 'Share',
        copied: 'Copied',
    },
    rate: {
        question: 'How is this guide?',
        good: 'Good',
        bad: 'Bad',
        thanks: 'Thank you for your feedback!',
        viewOnGitHub: 'View on GitHub',
        again: 'Submit Again',
        placeholder: 'Leave your feedback...',
        submit: 'Submit',
    },
    footer: {
        labels: {},
    },
    blog: {
        title: 'Blog',
        description: 'Articles about Solar Icons, interface design, and development.',
        filterArticles: 'Filter articles',
        all: 'All',
        noArticles: 'No articles found.',
        viewAll: 'View all articles',
        backToBlog: 'Back to blog',
        moreArticles: 'More articles',
        readDocs: 'Read the docs',
        keepReading: 'Keep reading',
        readArticle: 'Read article',
        draft: 'Draft visible in development.',
        draftBadge: 'Draft',
        latestArticles: 'Latest articles',
        tags: {},
    },
}

export default copy
