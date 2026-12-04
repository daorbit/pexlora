import { UtilityToolPage } from "@/components/utility/UtilityToolPage";
import { utilityToolMetadata } from "@/lib/seo/tool-metadata";

export const metadata = utilityToolMetadata("svg-preview");

export default function SvgPreviewPage() {
  return <UtilityToolPage slug="svg-preview" />;
}
