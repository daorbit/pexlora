"use client";

import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { History, LayoutGrid, Menu, Search } from "lucide-react";
import { historyNavItem, isNavItemActive, isToolRoute, overviewNavItem } from "@/config/dashboard";
import { tabBarCopy } from "@/content/dashboard";
import { cn } from "@/lib/utils/cn";
import { MobileNav } from "@/components/dashboard/MobileNav";
import { ToolSearchDialog } from "@/components/dashboard/ToolSearchDialog";
import { TabBarRow, TabButton, TabLink, tabBarFrameClass } from "@/components/layout/tab-bar/TabBarItems";

export function MobileTabBar({ menu }: { menu: ReactNode }) {
  const pathname = usePathname();
  const [searching, setSearching] = useState(false);

  const onHome = isNavItemActive(overviewNavItem, pathname);
  const onHistory = isNavItemActive(historyNavItem, pathname);
  const onTool = isToolRoute(pathname);
  const onOther = !onHome && !onHistory && !onTool;

  return (
    <>
      <nav aria-label={tabBarCopy.label} className={cn(tabBarFrameClass, "lg:hidden")}>
        <TabBarRow>
          <TabLink href={overviewNavItem.href} icon={LayoutGrid} label={tabBarCopy.home} active={onHome} />
          <TabButton icon={Search} label={tabBarCopy.tools} active={onTool || searching} onClick={() => setSearching(true)} />
          <TabLink href={historyNavItem.href} icon={History} label={tabBarCopy.history} active={onHistory} />
          <MobileNav
            renderTrigger={({ open, openMenu }) => (
              <TabButton
                icon={Menu}
                label={tabBarCopy.more}
                active={open || onOther}
                aria-expanded={open}
                aria-haspopup="dialog"
                onClick={openMenu}
              />
            )}
          >
            {menu}
          </MobileNav>
        </TabBarRow>
      </nav>
      {searching && <ToolSearchDialog onClose={() => setSearching(false)} />}
    </>
  );
}
