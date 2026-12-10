import { UtilityToolPage } from "@/components/utility/UtilityToolPage";
import { utilityToolMetadata } from "@/lib/seo/tool-metadata";

export const metadata = utilityToolMetadata("form-kit");

export default function FormKitPage() {
  return <UtilityToolPage slug="form-kit" />;
}
