import { ArrowRightUpIcon } from '@solar-icons/react/linear/arrow-right-up'
import React from 'react'

import { Link } from '~/components/ui/link'
import { NoiseSvg } from '~/components/ui/noise-svg'

import { FooterMotion } from '../animations/FooterMotion'
import { Logo } from '../logo'
import type { FooterProps } from './types'

export const Footer: React.FC<FooterProps> = ({ sections, bottomText, showSurface = true }) => {
    return (
        <FooterMotion className={`relative flex w-full flex-1 flex-col md:px-10`}>
            <div
                className={`
                  relative mx-auto mt-6 flex w-full max-w-384 flex-col items-center gap-8 py-0
                  md:mt-12 md:py-12
                `}>
                <div
                    className={`
                      relative w-full gap-2 py-12
                      ${showSurface ? 'overflow-hidden rounded-none bg-accent/30 md:rounded-3xl' : ''}
                    `}>
                    {showSurface && (
                        <div className="absolute inset-0 z-0 overflow-hidden">
                            <NoiseSvg
                                className={`
                                  pointer-events-none absolute inset-0 size-full opacity-30
                                `}
                            />
                            <div
                                className={`
                                  absolute top-0 left-1/3 size-1/2 -translate-1/2 rounded-full
                                  bg-linear-to-b from-teal-950/30 to-transparent blur-3xl
                                `}></div>
                            <div
                                className={`
                                  absolute top-0 left-2/3 size-1/3 -translate-1/2 rounded-full
                                  bg-linear-to-b from-pink-700/20 to-transparent blur-3xl
                                `}></div>
                            <div
                                className="absolute inset-0"
                                style={{
                                    background:
                                        'radial-gradient(circle at 50% -60%, transparent 0%, hsla(var(--accent)/0.5) 50%, hsla(var(--background)/0.8) 100%)',
                                }}
                            />
                        </div>
                    )}
                    <div
                        className={`
                          relative my-14 mt-16 flex flex-col gap-12 px-12
                          lg:flex-row lg:gap-2
                        `}>
                        <div className={`space-y-4 md:pe-8 lg:w-64 lg:shrink-0`}>
                            <div className="flex items-center justify-start">
                                <Logo />
                            </div>
                            <p className="text-base text-muted-foreground">{bottomText}</p>
                        </div>

                        <div
                            className={`
                              container mx-auto grid grid-cols-1 gap-8 px-4
                              sm:grid-cols-2 xl:grid-cols-4
                            `}>
                            {sections.map((section, index) => {
                                return (
                                    <div key={index}>
                                        <h3 className={`mb-4 font-heading text-base font-bold`}>
                                            {section.title}
                                        </h3>
                                        <ul className="space-y-2">
                                            {section.links.map((link, linkIndex) => (
                                                <li key={linkIndex}>
                                                    <Link
                                                        href={link.url}
                                                        className={`
                                                          flex flex-row items-center gap-3
                                                          rounded-md border-s-2 border-transparent
                                                          bg-linear-to-r from-transparent
                                                          to-transparent py-1 ps-2
                                                          text-muted-foreground transition-colors
                                                          duration-100 ease-linear
                                                          hover:border-primary hover:from-primary/30
                                                          hover:text-primary
                                                          rtl:bg-linear-to-l [&>svg]:shrink-0
                                                        `}>
                                                        {link.icon}
                                                        <span className={`min-w-0 break-words`}>
                                                            {link.label}
                                                        </span>
                                                        {link.external && (
                                                            <ArrowRightUpIcon size={16} />
                                                        )}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </FooterMotion>
    )
}
