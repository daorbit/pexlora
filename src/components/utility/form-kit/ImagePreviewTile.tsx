"use client";

import Image from "next/image";
import { ImageOff } from "lucide-react";
import { useImagePreviewStatus } from "@/hooks/useImagePreview";
import { cn } from "@/lib/utils/cn";
import { Skeleton } from "@/components/ui/Skeleton";

export function ImagePreviewTile({ blob, alt, className }: { blob?: Blob | null; alt: string; className?: string }) {
  const { preview, failed } = useImagePreviewStatus(blob);

  return (
    <div className={cn("relative flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-fill", className)}>
      {preview ? (
        <Image src={preview.url} alt={alt} fill unoptimized sizes="240px" className="object-contain" />
      ) : failed ? (
        <ImageOff className="size-6 text-tertiary" aria-label={alt} />
      ) : (
        <Skeleton className="size-full" />
      )}
    </div>
  );
}
