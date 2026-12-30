import Image from "next/image";

import { cn } from "@/lib/utils";
import shopify from "@/public/shopify-bag-icon-symbol-logo-701751695132537nenecmhs0u.png";
import wordpress from "@/public/WordPress_blue_logo.svg.png";

/** The mark of a platform posts are sent to. The name always sits next to it as text. */
export function PlatformMark({
  platform,
  className,
}: {
  platform: "wordpress" | "shopify";
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-lg bg-[#f4f4f5]",
        className,
      )}
    >
      {platform === "wordpress" ? (
        <Image src={wordpress} alt="" sizes="64px" className="size-[70%] grayscale contrast-200" />
      ) : (
        // The file has a pale checked background, so the filter pushes that to white and the crop hides the edge.
        <Image src={shopify} alt="" sizes="96px" className="size-full max-w-none scale-[1.18] [filter:grayscale(1)_brightness(.78)_contrast(3)]" />
      )}
    </span>
  );
}

/** The product's own mark: one plain green tile. */
export function ProductMark({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("block size-5.5 shrink-0 rounded-md bg-primary", className)} />;
}
