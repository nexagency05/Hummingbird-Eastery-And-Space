import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Stars({
  value,
  size = 16,
  className,
  showValue = false,
}: {
  value: number;
  size?: number;
  className?: string;
  showValue?: boolean;
}) {
  const pct = Math.max(0, Math.min(100, (value / 5) * 100));
  const row = (fill: boolean) =>
    Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        width={size}
        height={size}
        strokeWidth={1.5}
        className={fill ? "fill-current" : "fill-none"}
      />
    ));

  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span
        className="relative inline-flex"
        role="img"
        aria-label={`${value} out of 5 stars`}
      >
        <span className="flex text-ink-200">{row(false)}</span>
        <span
          className="absolute inset-0 flex overflow-hidden text-gold-500"
          style={{ width: `${pct}%` }}
          aria-hidden="true"
        >
          {row(true)}
        </span>
      </span>
      {showValue ? <span className="font-semibold tabular-nums">{value.toFixed(1)}</span> : null}
    </span>
  );
}
