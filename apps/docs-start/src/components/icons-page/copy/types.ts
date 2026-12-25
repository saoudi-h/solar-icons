/**
 * Reader-facing text of the icon explorer.
 *
 * Icon names, style names (`Bold`, `Linear`, …) and URLs are technical
 * identifiers: they stay as they are in every locale, so only the words around
 * them live here.
 */
export interface IconsCopy {
    /** Heading of the page, read by screen readers only. */
    heading: (icons: string, styles: number) => string
    categories: {
        label: string
        navigation: string
    }
    search: {
        label: string
        placeholder: string
        clear: string
        count: (count: number) => string
        /** Language the live result counter is written in. */
        countLocale: string
    }
    sketch: {
        button: string
        title: string
        hint: string
        loading: string
        error: string
        retry: string
        undo: string
        clear: string
        /** Accessible name of the live result count while drawing. */
        results: (count: number) => string
    }
    style: {
        group: string
    }
    view: {
        group: string
        flat: string
        grouped: string
        flatTip: string
        groupedTip: string
        showNames: string
        hideNames: string
    }
    appearance: {
        button: string
        buttonTip: string
        drawerTitle: string
        drawerButton: string
        size: string
        sizeTip: string
        stroke: string
        strokeTip: string
        primaryColor: string
        duotoneColor: string
        opacity: string
        opacityTip: string
        reset: string
        resetTip: string
        /** Accessible name of a hex field, given the colour it edits. */
        hexValue: (color: string) => string
        /** Accessible name of the button that copies a colour. */
        copyColor: (color: string) => string
    }
    origin: {
        extended: string
        extendedTip: string
        recentlyAdded: string
    }
    grid: {
        label: string
        emptyTitle: string
        emptyDescription: string
        emptyAction: string
        excludedBrandTitle: string
        excludedBrandDescription: string
        excludedBrandAction: string
        excludedFlagTitle: string
        excludedFlagDescription: string
        excludedFlagAction: string
        excludedReadMore: string
    }
    detail: {
        region: string
        copyName: string
        copyNameButton: string
        nameCopied: string
        nameCopyFailed: string
        close: string
        useWith: string
        package: string
        tags: string
        /** Accessible name of the link that opens the icon's category. */
        categoryLink: (category: string) => string
        /** Accessible name of one style of the selected icon. */
        variant: (style: string) => string
        retry: string
        copyText: string
        getStarted: string
    }
    actions: {
        copySvg: string
        copyPng: string
        downloadSvg: string
        downloadPng: string
        share: string
        svgDownloaded: string
        svgDownloadFailed: string
        svgCopied: string
        svgCopyFailed: string
        pngDownloaded: string
        pngDownloadFailed: string
        pngCopied: string
        pngCopyFailed: string
        linkCopied: string
        linkCopyFailed: string
    }
}
