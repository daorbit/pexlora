import type { Metadata } from "next";
import { getUtilityTool } from "@/config/utility-tools";
import { UtilityWorkspace } from "@/components/utility/UtilityWorkspace";

export const metadata: Metadata = { title: getUtilityTool("form-kit").name };

export default function FormKitDashboardPage() {
  return <UtilityWorkspace slug="form-kit" />;
}
