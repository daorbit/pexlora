"use client";

import { PDF_COMPRESS_TARGET_PAGES_KB } from "@/config/compress-targets";
import { optionsCopy } from "@/content/workspace";
import { COMPRESSION_LEVELS, getCompressError, type PdfCompressOptions } from "@/lib/image/options";
import { CompressModeGroup } from "@/components/workspace/options/CompressModeGroup";
import { CompressTargetOptions } from "@/components/workspace/options/CompressTargetOptions";
import { OptionGroup, OptionHint, OptionsBar } from "@/components/workspace/options/OptionsBar";
import { OptionTiles } from "@/components/workspace/options/OptionTiles";
import type { OptionsBarProps } from "@/components/workspace/options/types";

const levelOptions = COMPRESSION_LEVELS.map((level) => ({ value: level, ...optionsCopy.pdfLevels[level] }));

export function PdfCompressOptionsBar({ options, onChange, disabled }: OptionsBarProps<PdfCompressOptions>) {
  const error = getCompressError(options);
  const set = (patch: Partial<PdfCompressOptions>) => onChange({ ...options, ...patch });
  const byLevel = options.mode !== "target";

  return (
    <OptionsBar
      footer={
        <OptionHint tone={error ? "danger" : undefined}>
          {error ?? (byLevel ? optionsCopy.pdfCompressHint : optionsCopy.pdfTargetHint)}
        </OptionHint>
      }
    >
      <CompressModeGroup
        value={byLevel ? "level" : "target"}
        hints={optionsCopy.pdfCompressModeHints}
        onChange={(mode) => set({ mode })}
        disabled={disabled}
      />

      {byLevel ? (
        <OptionGroup label={optionsCopy.level}>
          <OptionTiles
            label={optionsCopy.levelLabel}
            value={options.level}
            options={levelOptions}
            onChange={(level) => set({ level })}
            disabled={disabled}
            columns={1}
          />
        </OptionGroup>
      ) : (
        <CompressTargetOptions
          targetKb={options.targetKb}
          presets={PDF_COMPRESS_TARGET_PAGES_KB}
          onChange={(targetKb) => set({ targetKb })}
          disabled={disabled}
        />
      )}
    </OptionsBar>
  );
}
