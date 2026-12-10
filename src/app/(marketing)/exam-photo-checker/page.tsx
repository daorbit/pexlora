import { UtilityToolPage } from "@/components/utility/UtilityToolPage";
import { utilityToolMetadata } from "@/lib/seo/tool-metadata";

export const metadata = utilityToolMetadata("exam-photo-checker");

export default function ExamPhotoCheckerPage() {
  return <UtilityToolPage slug="exam-photo-checker" />;
}
