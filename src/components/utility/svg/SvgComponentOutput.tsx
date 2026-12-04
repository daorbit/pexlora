"use client";

import { useMemo } from "react";
import { svgPreviewCopy } from "@/content/svg-preview";
import { componentName, svgToJsx, type JsxTarget } from "@/lib/svg/svg-jsx";
import { SvgCodeBlock } from "@/components/utility/svg/SvgCodeBlock";

type SvgComponentOutputProps = {
  text: string;
  fileName: string | null;
  target: JsxTarget;
};

export function SvgComponentOutput({ text, fileName, target }: SvgComponentOutputProps) {
  const name = componentName(fileName);
  const code = useMemo(() => svgToJsx(text, target, name), [text, target, name]);
  const native = target === "react-native";

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <p className="px-4 pt-3 text-[13px] text-secondary">{native ? svgPreviewCopy.nativeNote : svgPreviewCopy.reactNote}</p>
      <SvgCodeBlock label={svgPreviewCopy.outputs[target]} value={code} fileName={`${name}.tsx`} />
    </div>
  );
}
