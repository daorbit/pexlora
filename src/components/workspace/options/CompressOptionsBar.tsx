"use client";

import { COMPRESS_TARGET_PRESETS_KB } from "@/config/compress-targets";
import { optionsCopy } from "@/content/workspace";
import { COMPRESSION_LEVELS, getCompressError, type CompressOptions } from "@/lib/image/options";
import { CheckboxOption } from "@/components/workspace/options/CheckboxOption";
import { CompressModeGroup } from "@/components/workspace/options/CompressModeGroup";
import { CompressTargetOptions } from "@/components/workspace/options/CompressTargetOptions";
import { OptionGroup, OptionHint, OptionsBar } from "@/components/workspace/options/OptionsBar";
import { OptionTiles } from "@/components/workspace/options/OptionTiles";
import type { OptionsBarProps } from "@/components/workspace/options/types";

const levelOptions = COMPRESSION_LEVELS.map((level) => ({
  value: level,
  label: optionsCopy.levels[level].label,
  hint: optionsCopy.levels[level].hint,
}));

export function CompressOptionsBar({ options, onChange, disabled }: OptionsBarProps<CompressOptions>) {
  const error = getCompressError(options);
  const set = (patch: Partial<CompressOptions>) => onChange({ ...options, ...patch });
  const byLevel = options.mode === "level";

  return (
    <OptionsBar
      footer={
        error ? <OptionHint tone="danger">{error}</OptionHint> : !byLevel && <OptionHint>{optionsCopy.targetHint}</OptionHint>
      }
    >
      <CompressModeGroup value={options.mode} hints={optionsCopy.compressModeHints} onChange={(mode) => set({ mode })} disabled={disabled} />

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
        <>
          <CompressTargetOptions
            targetKb={options.targetKb}
            presets={COMPRESS_TARGET_PRESETS_KB}
            onChange={(targetKb) => set({ targetKb })}
            disabled={disabled}
          />
          <CheckboxOption
            label={optionsCopy.allowFormatChange}
            checked={options.allowFormatChange}
            disabled={disabled}
            onChange={(allowFormatChange) => set({ allowFormatChange })}
          />
        </>
      )}
    </OptionsBar>
  );
}
