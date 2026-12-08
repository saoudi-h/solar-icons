'use client'

import { DislikeIcon } from '@solar-icons/react/linear/dislike'
import { LikeIcon } from '@solar-icons/react/linear/like'
import { useRouterState } from '@tanstack/react-router'
import { cva } from 'class-variance-authority'
import { buttonVariants } from 'fumadocs-ui/components/ui/button'
import { Collapsible, CollapsibleContent } from 'fumadocs-ui/components/ui/collapsible'
import { type SyntheticEvent, useEffect, useState, useTransition } from 'react'

import { useSiteLocale } from '~/lib/use-site-locale'
import { cn } from '~/lib/utils'

const rateButtonVariants = cva(
    `
      inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-medium
      disabled:cursor-not-allowed
      [&_svg]:size-4
    `,
    {
        variants: {
            active: {
                true: `bg-fd-accent text-fd-accent-foreground [&_svg]:fill-current`,
                false: 'text-fd-muted-foreground',
            },
        },
    }
)

export interface Feedback {
    opinion: 'good' | 'bad'
    url?: string
    message: string
}

export interface ActionResponse {
    githubUrl: string
}

interface Result extends Feedback {
    response?: ActionResponse
}

export function Rate({
    onRateAction,
}: {
    onRateAction: (url: string, feedback: Feedback) => Promise<ActionResponse>
}) {
    const fr = useSiteLocale() === 'fr'
    const url = useRouterState({ select: state => state.location.pathname })
    const [previous, setPrevious] = useState<Result | null>(null)
    const [opinion, setOpinion] = useState<'good' | 'bad' | null>(null)
    const [message, setMessage] = useState('')
    const [isPending, startTransition] = useTransition()

    useEffect(() => {
        const item = localStorage.getItem(`docs-feedback-${url}`)

        if (item === null) return
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setPrevious(JSON.parse(item) as Result)
    }, [url])

    useEffect(() => {
        const key = `docs-feedback-${url}`

        if (previous) localStorage.setItem(key, JSON.stringify(previous))
        else localStorage.removeItem(key)
    }, [previous, url])

    function submit(e?: SyntheticEvent) {
        if (opinion == null) return

        startTransition(async () => {
            const feedback: Feedback = {
                opinion,
                message,
            }

            void onRateAction(url, feedback).then(response => {
                setPrevious({
                    response,
                    ...feedback,
                })
                setMessage('')
                setOpinion(null)
            })
        })

        e?.preventDefault()
    }

    const activeOpinion = previous?.opinion ?? opinion

    return (
        <Collapsible
            open={opinion !== null || previous !== null}
            onOpenChange={v => {
                if (!v) setOpinion(null)
            }}
            className="border-y py-3">
            <div className="flex flex-row items-center gap-2">
                <p className="pe-2 text-sm font-medium">
                    {fr ? 'Ce guide vous a-t-il aidé ?' : 'How is this guide?'}
                </p>
                <button
                    disabled={previous !== null}
                    className={cn(
                        rateButtonVariants({
                            active: activeOpinion === 'good',
                        })
                    )}
                    onClick={() => {
                        setOpinion('good')
                    }}>
                    <LikeIcon />
                    {fr ? 'Oui' : 'Good'}
                </button>
                <button
                    disabled={previous !== null}
                    className={cn(
                        rateButtonVariants({
                            active: activeOpinion === 'bad',
                        })
                    )}
                    onClick={() => {
                        setOpinion('bad')
                    }}>
                    <DislikeIcon />
                    {fr ? 'Non' : 'Bad'}
                </button>
            </div>
            <CollapsibleContent className="mt-3">
                {previous ? (
                    <div
                        className={`
                          flex flex-col items-center gap-3 rounded-xl bg-fd-card px-3 py-6
                          text-center text-sm text-fd-muted-foreground
                        `}>
                        <p>{fr ? 'Merci pour votre retour !' : 'Thank you for your feedback!'}</p>
                        <div className="flex flex-row items-center gap-2">
                            <a
                                href={previous.response?.githubUrl}
                                rel="noreferrer noopener"
                                target="_blank"
                                className={cn(
                                    buttonVariants({
                                        color: 'primary',
                                    }),
                                    'text-xs'
                                )}>
                                {fr ? 'Voir sur GitHub' : 'View on GitHub'}
                            </a>

                            <button
                                className={cn(
                                    buttonVariants({
                                        color: 'secondary',
                                    }),
                                    'text-xs'
                                )}
                                onClick={() => {
                                    setOpinion(previous.opinion)
                                    setPrevious(null)
                                }}>
                                {fr ? 'Envoyer un autre avis' : 'Submit Again'}
                            </button>
                        </div>
                    </div>
                ) : (
                    <form className="flex flex-col gap-3" onSubmit={submit}>
                        <textarea
                            autoFocus
                            required
                            value={message}
                            onChange={e => setMessage(e.target.value)}
                            className={`
                              resize-none rounded-lg border bg-fd-secondary p-3
                              text-fd-secondary-foreground
                              placeholder:text-fd-muted-foreground
                              focus-visible:outline-none
                            `}
                            placeholder={fr ? 'Laissez votre avis…' : 'Leave your feedback...'}
                            onKeyDown={e => {
                                if (!e.shiftKey && e.key === 'Enter') {
                                    submit(e)
                                }
                            }}
                        />
                        <button
                            type="submit"
                            className={cn(buttonVariants({ color: 'outline' }), `w-fit px-3`)}
                            disabled={isPending}>
                            {fr ? 'Envoyer' : 'Submit'}
                        </button>
                    </form>
                )}
            </CollapsibleContent>
        </Collapsible>
    )
}
