"use client";

import { Search } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const sizes = {
  md: { box: "h-10 gap-2 rounded-xl px-3", icon: "size-4", input: "text-[13px]" },
  lg: { box: "h-13 gap-3 rounded-2xl px-4 shadow-thumb sm:h-14", icon: "size-5", input: "text-[16px]" },
};

type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
  label: string;
  placeholder?: string;
  size?: keyof typeof sizes;
  disabled?: boolean;
  className?: string;
};

export function SearchInput({ value, onChange, label, placeholder, size = "md", disabled, className }: SearchInputProps) {
  const style = sizes[size];

  return (
    <label
      className={cn(
        "flex min-w-0 items-center border border-separator bg-surface focus-within:outline-2 focus-within:outline-ring",
        style.box,
        disabled && "opacity-60",
        className,
      )}
    >
      <Search className={cn("shrink-0 text-tertiary", style.icon)} aria-hidden />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder ?? label}
        aria-label={label}
        disabled={disabled}
        enterKeyHint="search"
        autoComplete="off"
        spellCheck={false}
        className={cn("min-w-0 flex-1 bg-transparent outline-none placeholder:text-tertiary", style.input)}
      />
    </label>
  );
}
