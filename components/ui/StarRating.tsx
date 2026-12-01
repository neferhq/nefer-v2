import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

interface StarRatingProps {
  value: number;
  size?: number;
  color?: string;
  className?: string;
}

const GAP = 2;

export function StarRating({ value, size = 18, color = "#8B5CF6", className }: StarRatingProps) {
  const v = Math.max(0, Math.min(5, value));
  const full = Math.floor(v);
  const fraction = v - full;
  const filledWidth = full * (size + GAP) + fraction * size;
  const label = `Rating ${String(Math.round(v * 10) / 10).replace(".", ",")} dari 5`;

  const row = (
    <span className="flex w-max" style={{ gap: GAP }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} width={size} height={size} fill="currentColor" stroke="none" />
      ))}
    </span>
  );

  return (
    <span role="img" aria-label={label} className={cn("relative inline-flex", className)}>
      <span aria-hidden="true" className="text-slate-300 dark:text-white/15">
        {row}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 overflow-hidden"
        style={{ width: filledWidth, color }}
      >
        {row}
      </span>
    </span>
  );
}
