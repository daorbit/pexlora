"use client";

import { useMemo, type SyntheticEvent } from "react";
import { svgPreviewCopy } from "@/content/svg-preview";
import { highlightSvgLines } from "@/lib/svg/svg-highlight";
import { SvgCodeLine } from "@/components/utility/svg/SvgCodeLine";
import { cn } from "@/lib/utils/cn";
import { svgEditorText } from "@/components/utility/svg/svg-preview-styles";

export type EditorCursor = { line: number; column: number };

type SvgCodeEditorProps = {
  value: string;
  wrap: boolean;
  onChange: (value: string) => void;
  onCursor: (cursor: EditorCursor) => void;
};

function cursorOf(event: SyntheticEvent<HTMLTextAreaElement>): EditorCursor {
  const { value, selectionStart } = event.currentTarget;
  const lines = value.slice(0, selectionStart).split("\n");
  return { line: lines.length, column: lines[lines.length - 1].length + 1 };
}

export function SvgCodeEditor({ value, wrap, onChange, onCursor }: SvgCodeEditorProps) {
  const lines = useMemo(() => highlightSvgLines(value), [value]);
  const track = (event: SyntheticEvent<HTMLTextAreaElement>) => onCursor(cursorOf(event));

  return (
    <div className="relative min-h-0 flex-1 overflow-auto">
      <div className={cn("grid min-h-full grid-cols-1", wrap ? "w-full" : "w-max min-w-full")}>
        <div aria-hidden className={cn(svgEditorText(wrap), "pointer-events-none col-start-1 row-start-1 select-none")}>
          {lines.map((tokens, index) => (
            <div key={index} className="relative">
              <span className="absolute -left-11 w-8 text-right text-tertiary tabular-nums">{index + 1}</span>
              <SvgCodeLine tokens={tokens} />
            </div>
          ))}
        </div>
        <textarea
          aria-label={svgPreviewCopy.codeLabel}
          value={value}
          wrap={wrap ? "soft" : "off"}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          translate="no"
          onChange={(event) => {
            onChange(event.target.value);
            track(event);
          }}
          onSelect={track}
          className={cn(
            svgEditorText(wrap),
            "notranslate col-start-1 row-start-1 h-full w-full resize-none overflow-hidden bg-transparent text-transparent caret-foreground outline-none selection:bg-primary/40",
          )}
        />
      </div>
    </div>
  );
}
