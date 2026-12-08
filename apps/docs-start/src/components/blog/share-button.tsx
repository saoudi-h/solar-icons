'use client'

import { CopyIcon } from '@solar-icons/react/dynamic/copy'
import { ShareIcon } from '@solar-icons/react/dynamic/share'
import { useCopyButton } from 'fumadocs-ui/utils/use-copy-button'

import { Button } from '~/components/ui/button'
import { useSiteLocale } from '~/lib/use-site-locale'

export function ShareButton({ url }: { url: string }) {
    const fr = useSiteLocale() === 'fr'
    const [checked, onCopy] = useCopyButton(async () => {
        await navigator.clipboard.writeText(`${window.location.origin}${url}`)
    })

    return (
        <Button
            type="button"
            onClick={onCopy}
            variant="outline"
            size="sm"
            className="rounded-full"
            colors="secondary">
            {checked ? (fr ? 'Lien copié' : 'Copied') : fr ? 'Partager' : 'Share'}
            {checked ? (
                <CopyIcon size={16} weight="Linear" />
            ) : (
                <ShareIcon size={16} weight="Linear" />
            )}
        </Button>
    )
}
