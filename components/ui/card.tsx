import * as React from "react"

import { cn } from "@/lib/utils"

const Card = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
    <div
        ref={ref}
        className={cn(
            "panel p-5 text-card-foreground lg:p-7",
            className
        )}
        {...props}
    />
))
Card.displayName = "Card"

export { Card }
