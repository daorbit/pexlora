"use client";

import { Button } from "@/components/ui/Button";

type ChipButtonsProps = {
  label: string;
  options: { value: string; label: string }[];
  value?: string | null;
  onPick: (value: string) => void;
  disabled?: boolean;
};

export function ChipButtons({ label, options, value, onPick, disabled }: ChipButtonsProps) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-1.5">
      {options.map((option) => {
        const active = option.value === value;
        return (
          <Button
            key={option.value}
            variant={active ? "primary" : "secondary"}
            size="sm"
            aria-pressed={value === undefined ? undefined : active}
            disabled={disabled}
            onClick={() => onPick(option.value)}
          >
            {option.label}
          </Button>
        );
      })}
    </div>
  );
}
