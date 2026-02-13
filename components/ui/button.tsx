import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer",
    {
        variants: {
            variant: {
                default:
                    "bg-primary text-primary-foreground shadow-sm hover:bg-[var(--accent-hover)] hover:scale-[1.02] active:scale-[0.98]",
                destructive:
                    "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
                outline:
                    "border border-border-hover bg-transparent text-foreground shadow-sm hover:bg-surface-3 hover:border-[var(--border-hover)]",
                secondary:
                    "bg-surface-2 text-secondary-foreground shadow-sm hover:bg-surface-3",
                ghost:
                    "text-muted-foreground hover:bg-surface-2 hover:text-foreground",
                "ghost-dark":
                    "text-text-secondary hover:text-foreground hover:bg-[rgba(255,255,255,0.06)]",
                link: "text-primary underline-offset-4 hover:underline",
                accent:
                    "bg-primary text-primary-foreground shadow-sm shadow-[0_2px_16px_rgba(5,150,105,0.2)] hover:bg-[var(--accent-hover)] hover:shadow-[0_4px_24px_rgba(5,150,105,0.25)] hover:scale-[1.02] active:scale-[0.98]",
            },
            size: {
                default: "h-10 px-5 py-2",
                sm: "h-8 rounded-md px-3 text-xs",
                lg: "h-12 rounded-lg px-8 text-base",
                icon: "h-9 w-9",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
)

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
    asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : "button"
        return (
            <Comp
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export { Button, buttonVariants }
