import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const tabClass =
  "flex h-full flex-1 items-center justify-center rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-ring";

export const tabBarFrameClass =
  "fixed inset-x-0 bottom-0 z-40 border-t border-separator bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md";

function TabIcon({ icon: Icon, active }: { icon: LucideIcon; active: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex h-8 w-12 items-center justify-center rounded-full transition-colors",
        active ? "bg-primary text-primary-foreground" : "text-secondary",
      )}
    >
      <Icon className={cn("size-5", active && "motion-safe:animate-pop")} strokeWidth={2.1} aria-hidden />
    </span>
  );
}

type TabButtonProps = ComponentProps<"button"> & { icon: LucideIcon; label: string; active: boolean };

export function TabButton({ icon, label, active, ...props }: TabButtonProps) {
  return (
    <button type="button" aria-label={label} className={tabClass} {...props}>
      <TabIcon icon={icon} active={active} />
    </button>
  );
}

type TabLinkProps = { href: string; icon: LucideIcon; label: string; active: boolean };

export function TabLink({ href, icon, label, active }: TabLinkProps) {
  return (
    <Link href={href} aria-label={label} aria-current={active ? "page" : undefined} className={tabClass}>
      <TabIcon icon={icon} active={active} />
    </Link>
  );
}

export function TabBarRow({ children }: { children: ReactNode }) {
  return <div className="flex h-12 gap-1 px-2">{children}</div>;
}
