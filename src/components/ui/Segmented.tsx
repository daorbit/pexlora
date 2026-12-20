"use client";

import { cn } from "@/lib/utils/cn";
import {
  segmentedChip,
  segmentedChipsTrack,
  segmentedItem,
  segmentedTrack,
} from "@/components/ui/segmented-styles";

type SegmentedProps<T extends string> = {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
  disabled?: boolean;
  size?: "sm" | "md";
  layout?: "track" | "chips";
  stretch?: boolean;
  className?: string;
};

export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
  disabled,
  size = "md",
  layout = "track",
  stretch = false,
  className,
}: SegmentedProps<T>) {
  const chips = layout === "chips";

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn("slide-pill", chips ? segmentedChipsTrack : segmentedTrack, stretch && "flex w-full", className)}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={option.value === value}
          disabled={disabled}
          onClick={() => onChange(option.value)}
          className={cn(
            chips ? segmentedChip(option.value === value) : segmentedItem(option.value === value, size),
            stretch && "min-w-0 flex-1 px-2",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
