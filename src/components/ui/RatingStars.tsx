import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function RatingStars({
  rating,
  count,
  size = "sm",
  showCount = false,
  className,
}: {
  rating: number;
  count?: number;
  size?: "xs" | "sm" | "md";
  showCount?: boolean;
  className?: string;
}) {
  const starSize = size === "xs" ? "h-2.5 w-2.5" : size === "md" ? "h-4 w-4" : "h-3 w-3";
  return (
    <span className={cn("inline-flex items-center gap-1", className)} aria-label={`امتیاز ${rating} از ۵`}>
      <span className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(starSize, i < Math.round(rating) ? "fill-[var(--gold)] text-[var(--gold)]" : "fill-transparent text-[var(--line)]")}
          />
        ))}
      </span>
      <span className={cn("font-bold tabular-nums", size === "xs" ? "text-[9px]" : "text-[10px]", "text-[var(--ink-soft)]")}>
        {rating.toLocaleString("fa-IR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
      </span>
      {showCount && count ? <span className="text-[10px] text-[var(--muted)]">({count.toLocaleString("fa-IR")})</span> : null}
    </span>
  );
}
