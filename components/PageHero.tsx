import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type PageHeroProps = {
  title: string;
  lead?: string;
  children?: ReactNode;
  visual?: ReactNode;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
};

/** Keeps hyphenated words such as "small-business" on one line where they fit. */
function whole(title: string): ReactNode[] {
  return title.split(/(\S*-\S*)/).map((part, index) =>
    index % 2 ? (
      <span key={index} className="inline-block">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

/** The opening of every inner page. With a visual it splits in two on wide screens. */
export function PageHero({
  title,
  lead,
  children,
  visual,
  align = "left",
  className,
  titleClassName,
}: PageHeroProps) {
  const centered = align === "center";

  return (
    <section className={cn("page-hero", className)}>
      <div className={cn("wrap", visual ? "grid items-start gap-12 lg:grid-cols-2 lg:gap-16" : null)}>
        <div className={cn("min-w-0", centered && "flex flex-col items-center text-center")}>
          <h1 className={cn("type-h1", visual ? "lg:text-[3.5rem]" : "max-w-[16ch]", titleClassName)}>{whole(title)}</h1>
          {lead ? <p className={cn("type-lead mt-5 lg:mt-7", centered ? "max-w-[40ch]" : "max-w-[34rem]")}>{lead}</p> : null}
          {children}
        </div>
        {visual ? <div className="min-w-0">{visual}</div> : null}
      </div>
    </section>
  );
}
