'use client'

import * as DialogPrimitive from '@radix-ui/react-dialog'
import { CloseIcon } from '@solar-icons/react/linear/close'
import * as React from 'react'

import { cn } from '~/lib/utils'

function Dialog(props: React.ComponentProps<typeof DialogPrimitive.Root>) {
    return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

function DialogTrigger(props: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
    return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

function DialogPortal(props: React.ComponentProps<typeof DialogPrimitive.Portal>) {
    return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
}

function DialogClose(props: React.ComponentProps<typeof DialogPrimitive.Close>) {
    return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

const DialogOverlay = React.forwardRef<
    React.ElementRef<typeof DialogPrimitive.Overlay>,
    React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
    <DialogPrimitive.Overlay
        ref={ref}
        data-slot="dialog-overlay"
        className={cn(
            `
              fixed inset-0 z-50 bg-black/80
              data-[state=closed]:animate-out data-[state=closed]:fade-out-0
              data-[state=open]:animate-in data-[state=open]:fade-in-0
            `,
            className
        )}
        {...props}
    />
))
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName

type DialogContentProps = React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> & {
    closeClassName?: string
    overlayClassName?: string
    portal?: boolean
}

const DialogContent = React.forwardRef<
    React.ElementRef<typeof DialogPrimitive.Content>,
    DialogContentProps
>(({ className, children, closeClassName, overlayClassName, portal = true, ...props }, ref) => {
    const content = (
        <DialogPrimitive.Content
            ref={ref}
            data-slot="dialog-content"
            className={cn(
                `
                  fixed top-[50%] left-[50%] z-50 grid w-full max-w-lg translate-[-50%] gap-4 border
                  bg-background p-6 shadow-lg duration-200
                  data-[state=closed]:animate-out data-[state=closed]:fade-out-0
                  data-[state=closed]:slide-out-to-left-1/2
                  data-[state=closed]:slide-out-to-top-[48%] data-[state=closed]:zoom-out-95
                  data-[state=open]:animate-in data-[state=open]:fade-in-0
                  data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]
                  data-[state=open]:zoom-in-95
                  sm:rounded-lg
                `,
                className
            )}
            {...props}>
            {children}
            <DialogPrimitive.Close
                data-slot="dialog-close"
                className={cn(
                    `
                      absolute top-4 right-4 rounded-sm opacity-70 ring-offset-background
                      transition-opacity
                      hover:opacity-100
                      focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-hidden
                      disabled:pointer-events-none
                      data-[state=open]:bg-accent data-[state=open]:text-muted-foreground
                    `,
                    closeClassName
                )}>
                <CloseIcon className="size-5" />
                <span className="sr-only">Close</span>
            </DialogPrimitive.Close>
        </DialogPrimitive.Content>
    )

    if (!portal) {
        return (
            <>
                <DialogPortal>
                    <DialogOverlay className={overlayClassName} />
                </DialogPortal>
                {content}
            </>
        )
    }

    return (
        <DialogPortal>
            <DialogOverlay className={overlayClassName} />
            {content}
        </DialogPortal>
    )
})
DialogContent.displayName = DialogPrimitive.Content.displayName

const DialogHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
    <div
        data-slot="dialog-header"
        className={cn(`flex flex-col space-y-1.5 text-center sm:text-start`, className)}
        {...props}
    />
)
DialogHeader.displayName = 'DialogHeader'

const DialogFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
    <div
        data-slot="dialog-footer"
        className={cn(`flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2`, className)}
        {...props}
    />
)
DialogFooter.displayName = 'DialogFooter'

const DialogTitle = React.forwardRef<
    React.ElementRef<typeof DialogPrimitive.Title>,
    React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
    <DialogPrimitive.Title
        ref={ref}
        data-slot="dialog-title"
        className={cn('text-lg leading-none font-semibold tracking-tight', className)}
        {...props}
    />
))
DialogTitle.displayName = DialogPrimitive.Title.displayName

const DialogDescription = React.forwardRef<
    React.ElementRef<typeof DialogPrimitive.Description>,
    React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
    <DialogPrimitive.Description
        ref={ref}
        data-slot="dialog-description"
        className={cn('text-sm text-muted-foreground', className)}
        {...props}
    />
))
DialogDescription.displayName = DialogPrimitive.Description.displayName

export {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogOverlay,
    DialogPortal,
    DialogTitle,
    DialogTrigger,
}
