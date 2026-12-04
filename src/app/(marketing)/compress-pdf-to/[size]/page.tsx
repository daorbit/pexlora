import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPdfCompressTarget, pdfCompressTargets } from "@/config/compress-targets";
import { pdfCompressTargetMetadata } from "@/lib/seo/tool-metadata";
import { PdfCompressTargetPage } from "@/components/tools/PdfCompressTargetPage";

type PdfCompressTargetRouteProps = { params: Promise<{ size: string }> };

export const instant = false;

export function generateStaticParams() {
  return pdfCompressTargets.map((target) => ({ size: target.slug }));
}

export async function generateMetadata({ params }: PdfCompressTargetRouteProps): Promise<Metadata> {
  const target = getPdfCompressTarget((await params).size);
  return target ? pdfCompressTargetMetadata(target) : {};
}

export default async function PdfCompressTargetRoute({ params }: PdfCompressTargetRouteProps) {
  const target = getPdfCompressTarget((await params).size);
  if (!target) notFound();
  return <PdfCompressTargetPage target={target} />;
}
