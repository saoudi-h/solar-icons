import { useRouterState } from '@tanstack/react-router'

import { localeFromPath } from './i18n'

export function useSiteLocale() {
    return useRouterState({ select: state => localeFromPath(state.location.pathname) })
}
