"use client";

import { dropzoneCopy } from "@/content/workspace";
import { useClientCheck } from "@/hooks/useClientCheck";
import { isApplePlatform } from "@/lib/utils/platform";
import { Kbd } from "@/components/ui/Kbd";

export function PasteHint() {
  const apple = useClientCheck(isApplePlatform);

  return (
    <p className="hidden items-center gap-1.5 text-[12.5px] text-tertiary pointer-fine:flex">
      {dropzoneCopy.paste}
      <Kbd>{dropzoneCopy.pasteKeys(apple)}</Kbd>
    </p>
  );
}
