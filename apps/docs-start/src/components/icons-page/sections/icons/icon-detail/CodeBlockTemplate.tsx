import { CodeBlock, Pre } from 'fumadocs-ui/components/codeblock'
import { DynamicCodeBlock } from 'fumadocs-ui/components/dynamic-codeblock'
import type { ComponentProps } from 'react'

import { CopyButton } from '~/components/ui/CopyButton'
import { useSiteLocale } from '~/lib/use-site-locale'
import { cn } from '~/lib/utils'

import { useIconsCopy } from '../../../copy'

const pre = (props: ComponentProps<'pre'>, code: string, copyText: string) => (
    <CodeBlock
        {...props}
        className={cn('my-0', props.className)}
        keepBackground={true}
        allowCopy={false}
        Actions={({ className }) => (
            <div className={className}>
                <CopyButton
                    variant="ghost"
                    size="icon"
                    aria-label={copyText}
                    onCopy={() => navigator.clipboard.writeText(code)}
                />
            </div>
        )}>
        <Pre>{props.children}</Pre>
    </CodeBlock>
)

export const CodeBlockTemplate = ({ code, lang }: { code: string; lang: string }) => {
    const copy = useIconsCopy(useSiteLocale()).detail

    return (
        <DynamicCodeBlock
            options={{
                themes: {
                    light: 'github-light',
                    dark: 'github-dark-high-contrast',
                },
                components: {
                    pre: props => pre(props, code, copy.copyText),
                },
            }}
            lang={lang}
            code={code}
        />
    )
}
