import type { ReactNode } from "react";
import type { FormKitCheck } from "@/lib/form-kit/checks";
import { FormKitChecks } from "@/components/utility/form-kit/FormKitChecks";
import { ImagePreviewTile } from "@/components/utility/form-kit/ImagePreviewTile";

type PhotoCheckerColumnProps = {
  title: string;
  blob: Blob;
  meta?: string;
  checks: FormKitCheck[] | null;
  children?: ReactNode;
};

export function PhotoCheckerColumn({ title, blob, meta, checks, children }: PhotoCheckerColumnProps) {
  return (
    <div className="flex min-w-0 flex-col gap-3 motion-safe:animate-fade-up">
      <span className="text-xs font-semibold tracking-[0.08em] text-tertiary uppercase">{title}</span>
      <ImagePreviewTile blob={blob} alt={title} className="max-h-60" />
      {meta && <p className="-mt-1 font-mono text-xs text-secondary tabular-nums">{meta}</p>}
      {checks && <FormKitChecks checks={checks} />}
      {children}
    </div>
  );
}
