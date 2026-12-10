"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { CircleUserRound, House, LayoutGrid, Search } from "lucide-react";
import { publicSearchItems } from "@/config/search";
import { routes } from "@/config/site";
import { allToolsHref, isHubToolPath } from "@/config/tool-hub";
import { siteTabCopy } from "@/content/tool-finder";
import { cn } from "@/lib/utils/cn";
import { ToolSearchDialog } from "@/components/dashboard/ToolSearchDialog";
import { TabBarRow, TabButton, TabLink, tabBarFrameClass } from "@/components/layout/tab-bar/TabBarItems";

export function SiteTabBar({ guidePaths }: { guidePaths: string[] }) {
  const pathname = usePathname();
  const [searching, setSearching] = useState(false);
  const onToolPage = isHubToolPath(pathname) || guidePaths.includes(pathname);

  return (
    <>
      <nav aria-label={siteTabCopy.label} className={cn(tabBarFrameClass, "md:hidden")}>
        <TabBarRow>
          <TabLink href={routes.home} icon={House} label={siteTabCopy.home} active={pathname === routes.home && !searching} />
          <TabLink href={allToolsHref()} icon={LayoutGrid} label={siteTabCopy.tools} active={onToolPage && !searching} />
          <TabButton
            icon={Search}
            label={siteTabCopy.search}
            active={searching}
            aria-haspopup="dialog"
            onClick={() => setSearching(true)}
          />
          <TabLink href={routes.dashboard} icon={CircleUserRound} label={siteTabCopy.account} active={false} />
        </TabBarRow>
      </nav>
      {searching && <ToolSearchDialog onClose={() => setSearching(false)} items={publicSearchItems} />}
    </>
  );
}
