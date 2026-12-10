import type { Metadata } from "next";
import { getUtilityTool } from "@/config/utility-tools";
import { UtilityWorkspace } from "@/components/utility/UtilityWorkspace";

export const metadata: Metadata = { title: getUtilityTool("exam-photo-checker").name };

export default function ExamPhotoCheckerDashboardPage() {
  return <UtilityWorkspace slug="exam-photo-checker" />;
}
