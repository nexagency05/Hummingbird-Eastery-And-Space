import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Brand lockup: the official circular hummingbird badge (cropped from the real
 * logo) paired with the wordmark rebuilt in the brand serif so it stays crisp
 * and works on both light and dark backgrounds.
 */
export function BrandMark({
  light = false,
  className,
  badgeSize = 46,
}: {
  light?: boolean;
  className?: string;
  badgeSize?: number;
}) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <Image
        src="/brand/badge.png"
        alt=""
        width={badgeSize}
        height={badgeSize}
        priority
        className={cn(
          "shrink-0 rounded-full",
          light && "ring-1 ring-white/15"
        )}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.02rem] sm:text-[1.1rem] font-semibold tracking-[0.06em]",
            light ? "text-cream" : "text-ink"
          )}
        >
          HUMMINGBIRD
        </span>
        <span
          className={cn(
            "mt-1 font-sans text-[0.56rem] font-semibold uppercase tracking-[0.34em]",
            light ? "text-gold-400" : "text-gold-700"
          )}
        >
          Eatery &amp; Space
        </span>
      </span>
    </span>
  );
}
