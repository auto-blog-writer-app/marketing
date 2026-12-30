import { CodeBlock } from "@/components/CodeBlock";
import { cn } from "@/lib/utils";

/** Code in the same window as the product screens. */
export function CodeWindow({ label, children, className }: { label: string; children: string; className?: string }) {
  return (
    <div className={cn("window min-w-0", className)}>
      <p className="window-bar text-text-secondary">{label}</p>
      <CodeBlock label={label} className="rounded-none border-0">
        {children}
      </CodeBlock>
    </div>
  );
}
