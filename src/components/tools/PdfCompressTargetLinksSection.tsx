import { pdfCompressTargetIconSrc, pdfCompressTargetPath, pdfCompressTargets } from "@/config/compress-targets";
import { pdfCompressTargetCopy } from "@/content/pdf-compress-targets";
import { CompressTargetLinksSection } from "@/components/tools/CompressTargetLinksSection";

export function PdfCompressTargetLinksSection({ current }: { current?: string }) {
  return (
    <CompressTargetLinksSection
      current={current}
      targets={pdfCompressTargets}
      pathOf={pdfCompressTargetPath}
      iconSrc={pdfCompressTargetIconSrc}
      heading={pdfCompressTargetCopy.links}
      linkLabel={pdfCompressTargetCopy.link}
    />
  );
}
