'use client'
import { ArrowRightIcon } from '@solar-icons/react/linear/arrow-right'
import { motion } from 'motion/react'
import React from 'react'

import { SectionMotion } from '~/components/ui-blocks/animations/SectionMotion'
import { Button } from '~/components/ui/button'
import { Heading } from '~/components/ui/heading'
import { Link } from '~/components/ui/link'
import { localizePath } from '~/lib/i18n'
import { projectLinks } from '~/lib/project-links'
import { useSiteLocale } from '~/lib/use-site-locale'
import { cn } from '~/lib/utils'

import { useHomeCopy } from '../../copy'
import { DocsShowcase } from './DocsShowcase'
import { DxShowcase } from './DxShowcase'
import { ExplorerShowcase } from './ExplorerShowcase'
import { FigmaLibraryShowcase } from './FigmaLibraryShowcase'
import { FigmaMark } from './FigmaMark'
import { FramerMark } from './FramerMark'
import { FrameworksShowcase } from './FrameworksShowcase'
import { PluginShowcase } from './PluginShowcase'
import { StylesShowcase } from './StylesShowcase'

export const FeaturesSection = () => {
    const locale = useSiteLocale()
    const copy = useHomeCopy(locale).features

    // Stagger animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.08,
                delayChildren: 0.1,
            },
        },
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: 'spring' as const,
                stiffness: 100,
                damping: 18,
            },
        },
    }

    return (
        <SectionMotion
            variants={containerVariants}
            className="
              relative flex w-full max-w-384 flex-col items-center gap-12 self-center px-4 py-20
              md:px-0
            ">
            {/* Title Block */}
            <motion.div
                variants={itemVariants}
                className="flex flex-col items-center gap-4 text-center">
                <Heading size="h1" className="text-3xl font-light md:text-5xl">
                    {copy.heading.lead}{' '}
                    <span className="font-body text-muted-foreground">{copy.heading.accent}</span>
                </Heading>
                <p className="max-w-145 text-sm/relaxed text-muted-foreground md:text-base">
                    {copy.intro}
                </p>
            </motion.div>

            {/* Bento Grid Layout */}
            <div className="mt-4 grid w-full grid-cols-1 gap-2 md:grid-cols-12">
                {/* Card 1: Explore & Search (md:col-span-7) */}
                <motion.div variants={itemVariants} className="flex md:col-span-7">
                    <BentoCard>
                        <BentoHeader
                            title={copy.cards.explorer.title}
                            description={copy.cards.explorer.description}
                            href={localizePath('/icons', locale)}
                            buttonText={copy.cards.explorer.action}
                        />
                        <ExplorerShowcase />
                    </BentoCard>
                </motion.div>

                {/* Card 2: Native Frameworks (md:col-span-5) */}
                <motion.div variants={itemVariants} className="flex md:col-span-5">
                    <BentoCard fade={false}>
                        <BentoHeader
                            title={copy.cards.packages.title}
                            description={copy.cards.packages.description}
                            href="#available-packages"
                            buttonText={copy.cards.packages.action}
                        />
                        <FrameworksShowcase />
                    </BentoCard>
                </motion.div>

                {/* Card 3: Six Visual Styles (md:col-span-4) */}
                <motion.div variants={itemVariants} className="flex md:col-span-4">
                    <BentoCard fade={false}>
                        <BentoHeader
                            title={copy.cards.styles.title}
                            description={copy.cards.styles.description}
                        />
                        <StylesShowcase />
                    </BentoCard>
                </motion.div>

                {/* Card 4: AI-Ready Documentation (md:col-span-4) */}
                <motion.div variants={itemVariants} className="flex md:col-span-4">
                    <BentoCard>
                        <BentoHeader
                            title={copy.cards.aiDocs.title}
                            description={copy.cards.aiDocs.description}
                            href={localizePath('/docs/v2', locale)}
                            buttonText={copy.cards.aiDocs.action}
                        />
                        <DocsShowcase />
                    </BentoCard>
                </motion.div>

                {/* Card 5: Type-Safe DX (md:col-span-4) */}
                <motion.div variants={itemVariants} className="flex md:col-span-4">
                    <BentoCard>
                        <BentoHeader
                            title={copy.cards.dx.title}
                            description={copy.cards.dx.description}
                        />
                        <DxShowcase />
                    </BentoCard>
                </motion.div>

                {/* Cards 6, 7 and 8: design libraries and plugins */}
                <motion.div variants={itemVariants} className="flex md:col-span-6 xl:col-span-4">
                    <BentoCard>
                        <BentoHeader
                            mark={<FigmaMark className="h-5" />}
                            title={copy.cards.figmaLibrary.title}
                            description={copy.cards.figmaLibrary.description}
                            href={projectLinks.figmaLibrary}
                            buttonText={copy.cards.figmaLibrary.action}
                        />
                        <FigmaLibraryShowcase />
                    </BentoCard>
                </motion.div>

                <motion.div variants={itemVariants} className="flex md:col-span-6 xl:col-span-4">
                    <BentoCard fade={false}>
                        <BentoHeader
                            mark={<FigmaMark className="h-5" />}
                            title={copy.cards.figmaPlugin.title}
                            description={copy.cards.figmaPlugin.description}
                            href={projectLinks.figmaPlugin}
                            buttonText={copy.cards.figmaPlugin.action}
                        />
                        <PluginShowcase />
                    </BentoCard>
                </motion.div>

                <motion.div variants={itemVariants} className="flex md:col-span-12 xl:col-span-4">
                    <BentoCard fade={false}>
                        <BentoHeader
                            mark={<FramerMark className="h-5" />}
                            title={copy.cards.framerPlugin.title}
                            description={copy.cards.framerPlugin.description}
                            href={projectLinks.framerPlugin}
                            buttonText={copy.cards.framerPlugin.action}
                        />
                        <PluginShowcase />
                    </BentoCard>
                </motion.div>
            </div>
        </SectionMotion>
    )
}

/* Base Bento Card Wrapper */
const BentoCard = ({
    children,
    className,
    fade = true,
}: {
    children: React.ReactNode
    className?: string
    fade?: boolean
}) => {
    return (
        <div
            className={cn(
                `
                  relative flex w-full flex-col justify-between overflow-hidden rounded-3xl
                  bg-default-200/70 p-6
                  dark:bg-default-100
                `,
                className
            )}>
            {children}
            {/* Fade cropped artwork only; interactive previews keep their controls visible. */}
            {fade && (
                <div
                    className="
                  pointer-events-none absolute inset-x-0 bottom-0 z-30 h-32 bg-linear-to-t
                  from-default-100 to-transparent
                  dark:from-default-50/70
                "
                />
            )}
        </div>
    )
}

/* Consistent Card Header Component */
const BentoHeader = ({
    mark,
    title,
    description,
    href,
    buttonText,
}: {
    mark?: React.ReactNode
    title: string
    description: string
    href?: string
    buttonText?: string
}) => (
    <div className="relative mb-6 flex flex-col gap-1.5 text-start select-none">
        <div className="flex items-start justify-between gap-4">
            <h3
                className={`
                  flex items-center gap-2.5 font-heading text-lg font-light tracking-tight
                  text-foreground
                  md:text-xl
                `}>
                {mark}
                {title}
            </h3>
            {href && buttonText && (
                <Button asChild size="sm" variant="default" colors="muted" className="rounded-full">
                    <Link href={href}>
                        {buttonText}
                        <ArrowRightIcon />
                    </Link>
                </Button>
            )}
        </div>
        <p className="text-xs/relaxed font-light text-muted-foreground md:text-sm/relaxed">
            {description}
        </p>
    </div>
)
