import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionProps = {
  children: ReactNode;
  id?: string;
  className?: string;
  wrapClassName?: string;
};

export function Section({ children, id, className, wrapClassName }: SectionProps) {
  return (
    <section id={id} className={cn("section", className)}>
      <div className={cn("wrap", wrapClassName)}>{children}</div>
    </section>
  );
}

type HeadingProps = {
  children: ReactNode;
  level: 1 | 2 | 3;
  id?: string;
  className?: string;
};

export function Heading({ children, level, id, className }: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag id={id} className={cn(`type-h${level}`, className)}>
      {children}
    </Tag>
  );
}
