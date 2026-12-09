'use client'

import { ArrowRightUpIcon } from '@solar-icons/react/dynamic/arrow-right-up'
import React from 'react'

import { Link } from '~/components/ui/link'
import { localizePath } from '~/lib/i18n'
import { Icon } from '~/lib/icons'
import { useSiteLocale } from '~/lib/use-site-locale'

import { useHomeCopy } from '../../copy'

const TOOLS = [
    {
        key: 'mcp',
        name: 'MCP',
        packageName: '@solar-icons/mcp',
        icon: 'bxl:mcp',
        href: '/docs/v2/ai-tools#mcp',
    },
    {
        key: 'skill',
        name: 'Skill',
        packageName: 'solar-icons',
        icon: 'material-symbols:code',
        href: '/docs/v2/ai-tools#skills',
    },
    {
        key: 'cli',
        name: 'CLI',
        packageName: '@solar-icons/cli',
        icon: 'grommet-icons:cli',
        href: '/docs/v2/ai-tools#cli',
    },
] as const

export const AiToolsCards = () => {
    const locale = useSiteLocale()
    const copy = useHomeCopy(locale).aiTools.cards

    return (
        <div className="flex flex-col justify-center gap-7 md:ps-6">
            {TOOLS.map(tool => (
                <Link
                    key={tool.name}
                    href={localizePath(tool.href, locale)}
                    className="group flex items-start gap-4 transition-all duration-150">
                    <div
                        className="
                          mt-0.5 flex size-11 shrink-0 items-center justify-center rounded-xl
                          bg-foreground/5 text-foreground transition-colors
                          group-hover:bg-foreground/10
                        ">
                        <Icon icon={tool.icon} className="size-5" aria-hidden="true" />
                    </div>

                    <div className="min-w-0 flex-1 text-start">
                        <div className="flex items-baseline gap-2.5">
                            <span
                                className="
                                  font-heading text-base font-bold text-foreground transition-colors
                                  group-hover:text-primary
                                ">
                                {tool.name}
                            </span>
                            <span className="font-mono text-xs text-muted-foreground">
                                {tool.packageName}
                            </span>
                        </div>
                        <p className="mt-1 text-sm/relaxed text-muted-foreground">
                            {copy[tool.key]}
                        </p>
                    </div>

                    <ArrowRightUpIcon
                        size={16}
                        weight="Linear"
                        className="
                          mt-1 shrink-0 text-muted-foreground/40 opacity-0 transition-all
                          duration-150
                          group-hover:translate-x-0.5 group-hover:-translate-y-0.5
                          group-hover:text-foreground group-hover:opacity-100
                        "
                    />
                </Link>
            ))}
        </div>
    )
}
