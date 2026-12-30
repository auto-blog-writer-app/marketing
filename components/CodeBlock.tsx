import { cn } from "@/lib/utils";

/** Code, scrolling inside its own box. Used on developer pages. */
export function CodeBlock({
  children,
  label,
  className,
}: {
  children: string;
  label: string;
  className?: string;
}) {
  return (
    <pre
      tabIndex={0}
      aria-label={label}
      role="region"
      className={cn("code-block type-code overflow-x-auto rounded-xl p-5 lg:p-6", className)}
    >
      <code>{children}</code>
    </pre>
  );
}
