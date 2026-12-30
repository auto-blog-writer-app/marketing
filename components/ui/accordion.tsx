import * as React from "react"
import { Plus } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Native disclosure rows. Closed answers stay in the server HTML, and the rows
 * open with a mouse, touch, Enter or Space before any script has loaded.
 */
function Accordion({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
    return <div className={cn("grid", className)} {...props} />
}

function AccordionItem({ className, ...props }: React.ComponentPropsWithoutRef<"details">) {
    return <details className={cn("faq-item group", className)} {...props} />
}

function AccordionTrigger({ className, children, ...props }: React.ComponentPropsWithoutRef<"summary">) {
    return (
        <summary
            className={cn(
                "flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden",
                className
            )}
            {...props}
        >
            {children}
            <Plus aria-hidden="true" strokeWidth={1.75} className="size-5 shrink-0 text-text-secondary transition-[rotate,color] duration-300 group-open:rotate-45 group-hover:text-foreground" />
        </summary>
    )
}

function AccordionContent({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
    return <div className={cn("faq-answer type-body max-w-[65ch] pr-8 pb-6 text-text-secondary", className)} {...props} />
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
