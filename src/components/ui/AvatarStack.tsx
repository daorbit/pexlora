import Image from "next/image";
import { cn } from "@/lib/utils/cn";

type AvatarStackProps = { srcs: string[]; phoneMax?: number; className?: string };

export function AvatarStack({ srcs, phoneMax = 4, className }: AvatarStackProps) {
  return (
    <span aria-hidden className={cn("flex shrink-0 items-center", className)}>
      {srcs.map((src, index) => (
        <Image
          key={src}
          src={src}
          alt=""
          width={32}
          height={32}
          unoptimized
          loading="eager"
          className={cn(
            "size-7 shrink-0 rounded-full ring-2 ring-background not-first:-ml-2 sm:size-8",
            index >= phoneMax && "max-sm:hidden",
          )}
        />
      ))}
    </span>
  );
}
