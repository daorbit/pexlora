import type { Metadata } from "next";
import { getUtilityTool } from "@/config/utility-tools";
import { UtilityWorkspace } from "@/components/utility/UtilityWorkspace";

export const metadata: Metadata = { title: getUtilityTool("svg-preview").name };

export default function SvgPreviewDashboardPage() {
  return <UtilityWorkspace slug="svg-preview" />;
}
