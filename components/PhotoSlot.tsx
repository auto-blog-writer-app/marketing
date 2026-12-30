import fs from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import Image from "next/image";

import { copy } from "@/lib/copy";
import { cn } from "@/lib/utils";

const photos = {
  plumbing: { file: "examples-plumber.webp", alt: copy("visual.alt.plumbing") },
  planning: { file: "examples-planner.webp", alt: copy("visual.alt.planning") },
  dental: { file: "examples-dental.webp", alt: copy("visual.alt.dental") },
  legal: { file: "examples-legal.webp", alt: copy("visual.alt.legal") },
  owner: { file: "about-owner.webp", alt: copy("visual.alt.owner") },
  contact: { file: "contact.webp", alt: copy("visual.alt.contact") },
};

type PhotoSlotProps = {
  id: keyof typeof photos;
  sizes: string;
  /** Shown until the photograph exists. It fills the same box, so nothing moves. */
  children: ReactNode;
  /** Text over the foot of the photograph. */
  caption?: ReactNode;
  className?: string;
  priority?: boolean;
};

/**
 * A photograph from public/photos, or a product screen while the file is not there.
 * The check runs when the page is built: add the file and build again.
 */
export function PhotoSlot({ id, sizes, children, caption, className, priority }: PhotoSlotProps) {
  const { file, alt } = photos[id];
  const exists = fs.existsSync(path.join(/* turbopackIgnore: true */ process.cwd(), "public/photos", file));

  return (
    <div className={cn("panel overflow-hidden", id === "owner" || id === "contact" ? "aspect-[3/2]" : "aspect-[4/3]", className)}>
      {exists ? (
        <Image src={`/photos/${file}`} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <div aria-hidden="true" className="absolute inset-0">
          {children}
        </div>
      )}
      {caption ? (
        <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(transparent,rgb(9_9_11/95%)_34%,#09090b)] px-5 pt-14 pb-5 md:pt-20 lg:px-7 lg:pb-7">
          {caption}
        </div>
      ) : null}
    </div>
  );
}
