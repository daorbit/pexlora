"use client";

import { Check, Copy } from "lucide-react";
import { aiCopy } from "@/content/ai";
import { useTimedFlag } from "@/hooks/useTimedFlag";
import { Button } from "@/components/ui/Button";

export function CopyButton({ value, label = aiCopy.copy }: { value: string; label?: string }) {
  const [copied, showCopied] = useTimedFlag();

  const copy = async () => {
    await navigator.clipboard.writeText(value);
    showCopied();
  };

  return (
    <Button type="button" variant="secondary" size="sm" onClick={copy}>
      {copied ? <Check className="size-3.5 motion-safe:animate-pop" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
      {copied ? aiCopy.copied : label}
    </Button>
  );
}
